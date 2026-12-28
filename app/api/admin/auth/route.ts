import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";
import { promisify } from "node:util";
import {
  getTrustedClientIp,
  hasJsonContentType,
  isSameOriginRequest,
  checkDistributedRateLimit,
  getSupabaseAdminClient,
  upstashKvGet,
  upstashKvSet,
} from "@/app/utils/serverSecurity";
import {
  DECOY_ADMIN_PASSWORDS,
  triggerHoneytokenAlertAsync,
} from "@/app/utils/honeytokenService";

const scryptAsync = promisify(crypto.scrypt);

const ADMIN_COOKIE_NAME = "fcm_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 4; // 4 horas
const MAX_PASSWORD_LENGTH = 128;
const MAX_AUTH_BODY_BYTES = 4096;

// ==========================================================================
// CONTROL DE FUERZA BRUTA (IP CONFIABLE + BLOQUEO DISTRIBUIDO / ACOTADO)
// ==========================================================================
const MAX_INTENTOS_FALLIDOS = 5;
const TIEMPO_BLOQUEO_SEGUNDOS = 900; // 15 minutos
const TIEMPO_BLOQUEO_MS = TIEMPO_BLOQUEO_SEGUNDOS * 1000;
const MAX_LOCAL_MAP_ENTRIES = 2000;

interface EstadoIpAuth {
  intentos: number;
  bloqueadoHasta: number;
}

const intentosPorIp = new Map<string, EstadoIpAuth>();
// Lista local de tokens revocados (jti -> expTimestamp) con poda acotada
const revokedJtis = new Map<string, number>();
// Caché corta de verificación remota de jti no-revocado (para reducir latencia BD sin perder revocación)
const remoteRevokeCheckCache = new Map<string, { revoked: boolean; checkedAt: number }>();
const REMOTE_REVOKE_CACHE_TTL_MS = 10_000;

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Secreto efímero por arranque SOLO para desarrollo local (nunca un literal fijo en el repo)
const globalForAuth = globalThis as typeof globalThis & {
  __mathubDevSigningSecret?: string;
  __mathubExpectedScryptCache?: { key: string; derived: Buffer };
  __mathubWarnedEnvMismatch?: boolean;
};

function cleanupRevokedTokens() {
  const now = Date.now();
  for (const [jti, exp] of revokedJtis.entries()) {
    if (!Number.isFinite(exp) || now > exp) revokedJtis.delete(jti);
  }
  while (revokedJtis.size > MAX_LOCAL_MAP_ENTRIES) {
    const oldest = revokedJtis.keys().next().value;
    if (!oldest) break;
    revokedJtis.delete(oldest);
  }
  if (remoteRevokeCheckCache.size > MAX_LOCAL_MAP_ENTRIES) {
    for (const [k, v] of remoteRevokeCheckCache.entries()) {
      if (now - v.checkedAt > REMOTE_REVOKE_CACHE_TTL_MS) {
        remoteRevokeCheckCache.delete(k);
      }
    }
  }
}

function pruneIntentosPorIp(now: number) {
  if (intentosPorIp.size < MAX_LOCAL_MAP_ENTRIES) return;
  for (const [ip, st] of intentosPorIp.entries()) {
    if (st.bloqueadoHasta > 0 && now > st.bloqueadoHasta) {
      intentosPorIp.delete(ip);
    }
  }
  while (intentosPorIp.size >= MAX_LOCAL_MAP_ENTRIES) {
    const oldest = intentosPorIp.keys().next().value;
    if (!oldest) break;
    intentosPorIp.delete(oldest);
  }
}

function getAdminPassword(): string {
  const secret = process.env.ADMIN_MASTER_PASSWORD?.trim();
  if (secret) return secret;

  if (
    !globalForAuth.__mathubWarnedEnvMismatch &&
    process.env.ADMIN_PASSWORD?.trim() &&
    !process.env.ADMIN_MASTER_PASSWORD_HASH?.trim()
  ) {
    globalForAuth.__mathubWarnedEnvMismatch = true;
    console.warn(
      "[AdminAuth] Se detectó ADMIN_PASSWORD en el entorno, pero la aplicación requiere ADMIN_MASTER_PASSWORD o ADMIN_MASTER_PASSWORD_HASH."
    );
  }
  return "";
}

/**
 * Exige un secreto HMAC independiente de al menos 32 caracteres en producción
 * (sin envoltorio SHA-256 de secretos cortos, sin derivación desde la contraseña maestra
 * y sin constantes hardcodeadas en el repositorio).
 */
function getSigningSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (secret && secret.length >= 32) return secret;

  if (process.env.NODE_ENV === "development") {
    if (!globalForAuth.__mathubDevSigningSecret) {
      globalForAuth.__mathubDevSigningSecret = crypto.randomBytes(32).toString("hex");
      console.warn(
        "[AdminAuth] ADMIN_SESSION_SECRET (<32 chars o ausente) en desarrollo; se generó un secreto efímero en memoria para esta sesión."
      );
    }
    return globalForAuth.__mathubDevSigningSecret;
  }

  return "";
}

/**
 * Comparación segura y asíncrona de contraseñas usando scrypt + timingSafeEqual.
 * Nunca bloquea el event loop con scryptSync y acota la longitud máxima de entrada.
 */
async function verifyMasterPasswordAsync(entered: string): Promise<boolean> {
  if (!entered || entered.length > MAX_PASSWORD_LENGTH) return false;

  const prehashed = process.env.ADMIN_MASTER_PASSWORD_HASH?.trim();
  if (prehashed && prehashed.startsWith("scrypt$")) {
    const parts = prehashed.split("$");
    const saltHex = parts[1];
    const expectedHex = parts[2];
    if (parts.length === 3 && saltHex && expectedHex) {
      try {
        const derived = (await scryptAsync(
          entered,
          Buffer.from(saltHex, "hex"),
          64
        )) as Buffer;
        const expectedBuf = Buffer.from(expectedHex, "hex");
        if (derived.length === expectedBuf.length) {
          return crypto.timingSafeEqual(derived, expectedBuf);
        }
      } catch {
        return false;
      }
    }
    return false;
  }

  const expected = getAdminPassword();
  const signingSecret = getSigningSecret();
  if (!expected || !signingSecret) return false;

  const salt = `mathub-auth-scrypt-v3:${signingSecret.slice(0, 16)}`;
  const cacheKey = `${salt}:${expected.length}:${crypto
    .createHash("sha256")
    .update(expected)
    .digest("hex")
    .slice(0, 12)}`;

  let expectedDerived: Buffer;
  if (globalForAuth.__mathubExpectedScryptCache?.key === cacheKey) {
    expectedDerived = globalForAuth.__mathubExpectedScryptCache.derived;
  } else {
    expectedDerived = (await scryptAsync(expected, salt, 32)) as Buffer;
    globalForAuth.__mathubExpectedScryptCache = { key: cacheKey, derived: expectedDerived };
  }

  const enteredDerived = (await scryptAsync(entered, salt, 32)) as Buffer;
  return crypto.timingSafeEqual(enteredDerived, expectedDerived);
}

interface ParsedAdminToken {
  exp: number;
  jti: string;
}

function verifyAdminTokenSignature(token: string | undefined): ParsedAdminToken | null {
  if (!token || token.length > 512) return null;
  const secret = getSigningSecret();
  if (!secret) return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  if (!payload || !sig || !/^[0-9a-f]{64}$/i.test(sig)) return null;

  const segments = payload.split(":");
  // Exigir estrictamente 3 segmentos: admin:<exp>:<uuid-jti>
  if (segments.length !== 3 || segments[0] !== "admin") return null;

  const exp = Number(segments[1]);
  const jti = segments[2];
  const now = Date.now();
  const maxReasonableExp = now + (SESSION_TTL_SECONDS + 300) * 1000;

  if (
    !Number.isFinite(exp) ||
    !Number.isInteger(exp) ||
    exp <= now ||
    exp > maxReasonableExp ||
    !UUID_REGEX.test(jti)
  ) {
    return null;
  }

  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("hex");

  try {
    const sigBuf = Buffer.from(sig, "hex");
    const expectedBuf = Buffer.from(expectedSig, "hex");
    if (sigBuf.length !== expectedBuf.length) return null;
    if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;
    return { exp, jti };
  } catch {
    return null;
  }
}

export function createAdminToken(): string {
  const secret = getSigningSecret();
  if (!secret) return "";
  const exp = Date.now() + SESSION_TTL_SECONDS * 1000;
  const jti = crypto.randomUUID();
  const payload = `admin:${exp}:${jti}`;
  const sig = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

/**
 * Verificación síncrona rápida (firma HMAC + expiración finita + jti UUID + revocación local).
 */
export function verifyAdminToken(token: string | undefined): boolean {
  const parsed = verifyAdminTokenSignature(token);
  if (!parsed) return false;
  cleanupRevokedTokens();
  return !revokedJtis.has(parsed.jti);
}

/**
 * Verificación asíncrona autoritativa para todos los Route Handlers administrativos:
 * valida firma HMAC, expiración finita, UUID jti, caché local, Redis (si existe) y
 * consulta la tabla persistente `public.fcm_admin_revoked_tokens` en Supabase.
 */
export async function verifyAdminTokenAsync(token: string | undefined): Promise<boolean> {
  const parsed = verifyAdminTokenSignature(token);
  if (!parsed) return false;

  cleanupRevokedTokens();
  if (revokedJtis.has(parsed.jti)) return false;

  const now = Date.now();
  const cached = remoteRevokeCheckCache.get(parsed.jti);
  if (cached && now - cached.checkedAt < REMOTE_REVOKE_CACHE_TTL_MS) {
    return !cached.revoked;
  }

  // 1. Verificar revocación rápida en Upstash Redis si está configurado
  const redisRevoked = await upstashKvGet(`fcm:revoked_jti:${parsed.jti}`);
  if (redisRevoked === "1") {
    revokedJtis.set(parsed.jti, parsed.exp);
    remoteRevokeCheckCache.set(parsed.jti, { revoked: true, checkedAt: now });
    return false;
  }

  // 2. Verificar tabla persistente fcm_admin_revoked_tokens en Supabase
  const supabaseAdmin = getSupabaseAdminClient();
  if (supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from("fcm_admin_revoked_tokens")
        .select("jti")
        .eq("jti", parsed.jti)
        .maybeSingle();

      if (!error && data?.jti) {
        revokedJtis.set(parsed.jti, parsed.exp);
        remoteRevokeCheckCache.set(parsed.jti, { revoked: true, checkedAt: now });
        return false;
      }
      if (!error) {
        remoteRevokeCheckCache.set(parsed.jti, { revoked: false, checkedAt: now });
      } else if (process.env.NODE_ENV === "production") {
        console.error("[AdminAuth] Error verificando revocación en Supabase; fail-closed.");
        return false;
      }
    } catch {
      if (process.env.NODE_ENV === "production") {
        console.error("[AdminAuth] Excepción verificando revocación en Supabase; fail-closed.");
        return false;
      }
    }
  }

  return true;
}

async function incrementFailedAttemptsDistributed(ip: string, currentLocal: number): Promise<number> {
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (upstashUrl && upstashToken) {
    try {
      const key = `fcm:auth_fails:${ip}`;
      const res = await fetch(`${upstashUrl}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${upstashToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["INCR", key],
          ["EXPIRE", key, String(TIEMPO_BLOQUEO_SEGUNDOS), "NX"],
        ]),
        cache: "no-store",
        signal: AbortSignal.timeout(2000),
      });
      if (res.ok) {
        const data = (await res.json()) as Array<{ result?: unknown }>;
        const count = data?.[0]?.result;
        if (typeof count === "number" && Number.isFinite(count) && count >= 1) {
          return count;
        }
      }
    } catch {
      // Fallback al contador local
    }
  }
  return currentLocal + 1;
}

async function clearFailedAttemptsDistributed(ip: string): Promise<void> {
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!upstashUrl || !upstashToken) return;
  try {
    await fetch(`${upstashUrl}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${upstashToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([["DEL", `fcm:auth_fails:${ip}`]]),
      cache: "no-store",
      signal: AbortSignal.timeout(1500),
    });
  } catch {
    // TTL expirará automáticamente
  }
}

async function isIpLockedAsync(ip: string): Promise<{ locked: boolean; retryAfterSeconds: number }> {
  const ahora = Date.now();
  const infoIp = intentosPorIp.get(ip);
  if (infoIp && infoIp.bloqueadoHasta > ahora) {
    return {
      locked: true,
      retryAfterSeconds: Math.max(1, Math.ceil((infoIp.bloqueadoHasta - ahora) / 1000)),
    };
  }
  const redisLock = await upstashKvGet(`fcm:auth_lock:${ip}`);
  if (redisLock) {
    const until = Number(redisLock);
    if (Number.isFinite(until) && until > ahora) {
      return {
        locked: true,
        retryAfterSeconds: Math.max(1, Math.ceil((until - ahora) / 1000)),
      };
    }
  }
  return { locked: false, retryAfterSeconds: 0 };
}

export async function GET(req: NextRequest) {
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const authenticated = await verifyAdminTokenAsync(token);
  // No exponer oráculo de bloqueo por IP en GET no autenticado
  return NextResponse.json(
    {
      authenticated,
      locked: false,
      retryAfterSeconds: 0,
    },
    {
      headers: {
        "Cache-Control": "no-store, private",
      },
    }
  );
}

export async function POST(req: NextRequest) {
  const noStoreHeaders = { "Cache-Control": "no-store, private" };
  try {
    if (!isSameOriginRequest(req)) {
      return NextResponse.json(
        { ok: false, error: "Solicitud rechazada por política anti-CSRF." },
        { status: 403, headers: noStoreHeaders }
      );
    }

    if (!hasJsonContentType(req)) {
      return NextResponse.json(
        { ok: false, error: "Content-Type debe ser application/json." },
        { status: 415, headers: noStoreHeaders }
      );
    }

    const contentLength = Number(req.headers.get("content-length") || "0");
    if (Number.isFinite(contentLength) && contentLength > MAX_AUTH_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, error: "Cuerpo de solicitud excede el límite permitido." },
        { status: 413, headers: noStoreHeaders }
      );
    }

    const ip = getTrustedClientIp(req);
    const userAgent = req.headers.get("user-agent") || "";
    const ahora = Date.now();
    pruneIntentosPorIp(ahora);
    const infoIp = intentosPorIp.get(ip) || { intentos: 0, bloqueadoHasta: 0 };

    // 1. Verificar bloqueo distribuido / local + rate limit global y por IP
    const lockState = await isIpLockedAsync(ip);
    if (lockState.locked) {
      const minutosRestantes = Math.ceil(lockState.retryAfterSeconds / 60);
      return NextResponse.json(
        {
          ok: false,
          locked: true,
          retryAfterSeconds: lockState.retryAfterSeconds,
          remainingAttempts: 0,
          error: `Demasiados intentos fallidos. Acceso bloqueado temporalmente (${minutosRestantes} min restantes).`,
        },
        {
          status: 429,
          headers: { ...noStoreHeaders, "Retry-After": String(lockState.retryAfterSeconds) },
        }
      );
    }

    const [distRl, globalRl] = await Promise.all([
      checkDistributedRateLimit(`auth_login:${ip}`, MAX_INTENTOS_FALLIDOS, 60),
      checkDistributedRateLimit("auth_login:global", 30, 60),
    ]);

    if (!distRl.allowed || !globalRl.allowed) {
      const retry = !distRl.allowed ? distRl.resetSeconds : globalRl.resetSeconds;
      return NextResponse.json(
        {
          ok: false,
          locked: true,
          retryAfterSeconds: retry,
          remainingAttempts: 0,
          error: "Límite de intentos excedido. Intenta nuevamente en unos minutos.",
        },
        {
          status: 429,
          headers: { ...noStoreHeaders, "Retry-After": String(retry) },
        }
      );
    }

    const rawText = await req.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_AUTH_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, error: "Cuerpo de solicitud demasiado grande." },
        { status: 413, headers: noStoreHeaders }
      );
    }
    let body: { password?: unknown } | null = null;
    try {
      body = JSON.parse(rawText) as { password?: unknown };
    } catch {
      return NextResponse.json(
        { ok: false, error: "JSON de autenticación inválido." },
        { status: 400, headers: noStoreHeaders }
      );
    }

    const rawPass = typeof body?.password === "string" ? body.password.trim() : "";
    if (!rawPass || rawPass.length > MAX_PASSWORD_LENGTH) {
      return NextResponse.json(
        { ok: false, error: "Formato o longitud de credencial inválido." },
        { status: 400, headers: noStoreHeaders }
      );
    }

    // 2. TRAMPA HONEYTOKEN DE CREDENCIALES SEÑUELO (HT-CRED-ADMIN-01)
    if ((DECOY_ADMIN_PASSWORDS as readonly string[]).includes(rawPass)) {
      await triggerHoneytokenAlertAsync({
        tokenId: "HT-CRED-ADMIN-01",
        ip,
        path: "/api/admin/auth",
        method: "POST",
        userAgent,
        severity: "CRITICAL",
        details:
          "Intento de inicio de sesión usando una contraseña señuelo plantada en archivos trampa.",
      });

      const bloqueadoHasta = ahora + TIEMPO_BLOQUEO_MS;
      intentosPorIp.set(ip, { intentos: MAX_INTENTOS_FALLIDOS, bloqueadoHasta });
      await upstashKvSet(`fcm:auth_lock:${ip}`, String(bloqueadoHasta), TIEMPO_BLOQUEO_SEGUNDOS);

      return NextResponse.json(
        {
          ok: false,
          locked: true,
          retryAfterSeconds: TIEMPO_BLOQUEO_SEGUNDOS,
          remainingAttempts: 0,
          error: "Credenciales inválidas. Acceso bloqueado temporalmente por seguridad.",
        },
        { status: 401, headers: noStoreHeaders }
      );
    }

    const hasMasterConfigured = Boolean(
      process.env.ADMIN_MASTER_PASSWORD_HASH?.trim() || getAdminPassword()
    );
    const hasSigningSecret = Boolean(getSigningSecret());

    if (!hasMasterConfigured || !hasSigningSecret) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Configuración de seguridad incompleta en el servidor (ADMIN_MASTER_PASSWORD/HASH y ADMIN_SESSION_SECRET >= 32 caracteres requeridos).",
        },
        { status: 500, headers: noStoreHeaders }
      );
    }

    const match = await verifyMasterPasswordAsync(rawPass);

    if (!match) {
      const nuevosIntentos = await incrementFailedAttemptsDistributed(ip, infoIp.intentos);
      if (nuevosIntentos >= MAX_INTENTOS_FALLIDOS) {
        const bloqueadoHasta = ahora + TIEMPO_BLOQUEO_MS;
        intentosPorIp.set(ip, { intentos: nuevosIntentos, bloqueadoHasta });
        await upstashKvSet(`fcm:auth_lock:${ip}`, String(bloqueadoHasta), TIEMPO_BLOQUEO_SEGUNDOS);
        return NextResponse.json(
          {
            ok: false,
            locked: true,
            retryAfterSeconds: TIEMPO_BLOQUEO_SEGUNDOS,
            remainingAttempts: 0,
            error:
              "Se alcanzaron 5 intentos fallidos consecutivos. Tu dirección IP ha sido bloqueada durante 15 minutos.",
          },
          {
            status: 429,
            headers: { ...noStoreHeaders, "Retry-After": String(TIEMPO_BLOQUEO_SEGUNDOS) },
          }
        );
      } else {
        const restantes = MAX_INTENTOS_FALLIDOS - nuevosIntentos;
        intentosPorIp.set(ip, { intentos: nuevosIntentos, bloqueadoHasta: 0 });
        return NextResponse.json(
          {
            ok: false,
            locked: false,
            retryAfterSeconds: 0,
            remainingAttempts: restantes,
            error: `Contraseña maestra incorrecta. Te quedan ${restantes} ${
              restantes === 1 ? "intento" : "intentos"
            } antes del bloqueo temporal de 15 minutos.`,
          },
          { status: 401, headers: noStoreHeaders }
        );
      }
    }

    // 3. Éxito: limpiar intentos fallidos y emitir token firmado con jti único
    intentosPorIp.delete(ip);
    void clearFailedAttemptsDistributed(ip);
    const token = createAdminToken();
    const res = NextResponse.json(
      {
        ok: true,
        authenticated: true,
        locked: false,
        retryAfterSeconds: 0,
      },
      { headers: noStoreHeaders }
    );
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: SESSION_TTL_SECONDS,
    });
    return res;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Solicitud de autenticación inválida." },
      { status: 400, headers: noStoreHeaders }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const noStoreHeaders = { "Cache-Control": "no-store, private" };
  if (!isSameOriginRequest(req)) {
    return NextResponse.json(
      { ok: false, error: "Solicitud rechazada por política anti-CSRF." },
      { status: 403, headers: noStoreHeaders }
    );
  }

  // Verificar firma HMAC ANTES de insertar en revokedJtis / Redis / Supabase (evita envenenamiento)
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const parsed = verifyAdminTokenSignature(token);
  if (parsed) {
    cleanupRevokedTokens();
    revokedJtis.set(parsed.jti, parsed.exp);
    remoteRevokeCheckCache.set(parsed.jti, { revoked: true, checkedAt: Date.now() });

    const ttlRemaining = Math.max(1, Math.ceil((parsed.exp - Date.now()) / 1000));
    await upstashKvSet(`fcm:revoked_jti:${parsed.jti}`, "1", ttlRemaining);

    const supabaseAdmin = getSupabaseAdminClient();
    if (supabaseAdmin) {
      try {
        const { error } = await supabaseAdmin
          .from("fcm_admin_revoked_tokens")
          .upsert({ jti: parsed.jti, expires_at: new Date(parsed.exp).toISOString() });
        if (error) {
          console.warn("[AdminAuth] No se pudo persistir revocación en Supabase:", error.message);
        }
      } catch (err) {
        console.warn("[AdminAuth] Excepción persistiendo revocación:", err);
      }
    }
  }

  const res = NextResponse.json(
    { ok: true, authenticated: false },
    { headers: noStoreHeaders }
  );
  res.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return res;
}

export { ADMIN_COOKIE_NAME };
