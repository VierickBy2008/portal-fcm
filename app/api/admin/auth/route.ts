import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import {
  getTrustedClientIp,
  isSameOriginRequest,
  checkDistributedRateLimit,
  getSupabaseAdminClient,
} from "@/app/utils/serverSecurity";
import {
  DECOY_ADMIN_PASSWORDS,
  triggerHoneytokenAlert,
} from "@/app/utils/honeytokenService";

const ADMIN_COOKIE_NAME = "fcm_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 4; // Reducido a 4 horas para menor ventana de exposición

// ==========================================================================
// CONTROL DE FUERZA BRUTA (IP CONFIABLE + BLOQUEO PROGRESIVO)
// ==========================================================================
const MAX_INTENTOS_FALLIDOS = 5;
const TIEMPO_BLOQUEO_SEGUNDOS = 900; // 15 minutos = 900 segundos
const TIEMPO_BLOQUEO_MS = TIEMPO_BLOQUEO_SEGUNDOS * 1000;

interface EstadoIpAuth {
  intentos: number;
  bloqueadoHasta: number;
}

const intentosPorIp = new Map<string, EstadoIpAuth>();
// Lista de tokens revocados en logout (jti -> expTimestamp)
const revokedJtis = new Map<string, number>();

function cleanupRevokedTokens() {
  const now = Date.now();
  for (const [jti, exp] of revokedJtis.entries()) {
    if (now > exp) revokedJtis.delete(jti);
  }
}

function getAdminPassword(): string {
  const secret = process.env.ADMIN_MASTER_PASSWORD?.trim();
  if (secret) return secret;
  if (process.env.NODE_ENV !== "production") {
    return "fcm_admin_local_dev_2026";
  }
  return "";
}

/**
 * Exige un secreto HMAC independiente en producción (nunca reutilizar la contraseña
 * maestra como clave de firma en producción).
 */
function getSigningSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (secret && secret.length >= 32) return secret;

  if (process.env.NODE_ENV !== "production") {
    return secret || "fcm_dev_only_hmac_signing_secret_minimum_32_bytes_2026";
  }

  // En producción, si ADMIN_SESSION_SECRET existe pero es corto o falta, derivar con KDF
  // fuerte solo si se definió ADMIN_SESSION_SECRET; si falta por completo, fallar cerrado
  // excepto compatibilidad de emergencia si ADMIN_ALLOW_DERIVED_SESSION_SECRET="true"
  if (secret) {
    return crypto.createHash("sha256").update(`fcm-session-kdf:${secret}`).digest("hex");
  }
  if (process.env.ADMIN_ALLOW_DERIVED_SESSION_SECRET === "true") {
    const adminPass = getAdminPassword();
    if (adminPass) {
      return crypto
        .scryptSync(adminPass, "fcm-unmsm-session-salt-v2", 32)
        .toString("hex");
    }
  }
  return "";
}

/**
 * Comparación segura de contraseñas usando KDF lento (scrypt) + timingSafeEqual.
 * Soporta ADMIN_MASTER_PASSWORD_HASH en formato "scrypt$<salt_hex>$<hash_hex>"
 * o ADMIN_MASTER_PASSWORD en texto plano (hasheada en servidor con scrypt).
 */
function verifyMasterPassword(entered: string): boolean {
  if (!entered) return false;

  const prehashed = process.env.ADMIN_MASTER_PASSWORD_HASH?.trim();
  if (prehashed && prehashed.startsWith("scrypt$")) {
    const [, saltHex, expectedHex] = prehashed.split("$");
    if (saltHex && expectedHex) {
      try {
        const derived = crypto.scryptSync(entered, Buffer.from(saltHex, "hex"), 64);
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
  if (!expected) return false;

  const salt = `fcm-auth-scrypt-salt:${getSigningSecret().slice(0, 16) || "local"}`;
  const enteredDerived = crypto.scryptSync(entered, salt, 32);
  const expectedDerived = crypto.scryptSync(expected, salt, 32);
  return crypto.timingSafeEqual(enteredDerived, expectedDerived);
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

export function verifyAdminToken(token: string | undefined): boolean {
  if (!token) return false;
  const secret = getSigningSecret();
  if (!secret) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const segments = payload.split(":");
  if (segments.length < 2 || segments[0] !== "admin") return false;

  const exp = Number(segments[1]);
  const jti = segments[2];
  if (!exp || Number.isNaN(exp) || Date.now() > exp) return false;

  cleanupRevokedTokens();
  if (jti && revokedJtis.has(jti)) return false;

  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("hex");

  try {
    const sigBuf = Buffer.from(sig, "hex");
    const expectedBuf = Buffer.from(expectedSig, "hex");
    if (sigBuf.length !== expectedBuf.length) return false;
    return crypto.timingSafeEqual(sigBuf, expectedBuf);
  } catch {
    return false;
  }
}

export async function GET(req: NextRequest) {
  const ip = getTrustedClientIp(req);
  const ahora = Date.now();
  const infoIp = intentosPorIp.get(ip);

  if (infoIp && infoIp.bloqueadoHasta > ahora) {
    const segundosRestantes = Math.max(1, Math.ceil((infoIp.bloqueadoHasta - ahora) / 1000));
    return NextResponse.json({
      authenticated: false,
      locked: true,
      retryAfterSeconds: segundosRestantes,
    });
  }

  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const authenticated = verifyAdminToken(token);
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
  try {
    if (!isSameOriginRequest(req)) {
      return NextResponse.json(
        { ok: false, error: "Solicitud rechazada por política anti-CSRF." },
        { status: 403 }
      );
    }

    const ip = getTrustedClientIp(req);
    const userAgent = req.headers.get("user-agent") || "";
    const ahora = Date.now();
    const infoIp = intentosPorIp.get(ip) || { intentos: 0, bloqueadoHasta: 0 };

    // 1. Verificar bloqueo local + rate limit distribuido (Redis si está configurado)
    if (infoIp.bloqueadoHasta > ahora) {
      const segundosRestantes = Math.max(1, Math.ceil((infoIp.bloqueadoHasta - ahora) / 1000));
      const minutosRestantes = Math.ceil(segundosRestantes / 60);
      return NextResponse.json(
        {
          ok: false,
          locked: true,
          retryAfterSeconds: segundosRestantes,
          remainingAttempts: 0,
          error: `Demasiados intentos fallidos desde esta dirección IP. Acceso bloqueado temporalmente (${minutosRestantes} min restantes).`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(segundosRestantes) },
        }
      );
    }

    const distRl = await checkDistributedRateLimit(`auth_login:${ip}`, MAX_INTENTOS_FALLIDOS + 2, 60);
    if (!distRl.allowed) {
      return NextResponse.json(
        {
          ok: false,
          locked: true,
          retryAfterSeconds: distRl.resetSeconds,
          remainingAttempts: 0,
          error: "Límite de intentos excedido. Intenta nuevamente en unos minutos.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(distRl.resetSeconds) },
        }
      );
    }

    const body = await req.json();
    const entered = typeof body?.password === "string" ? body.password.trim() : "";

    // 2. TRAMPA HONEYTOKEN DE CREDENCIALES SEÑUELO (HT-CRED-ADMIN-01)
    if (
      entered.length > 0 &&
      (DECOY_ADMIN_PASSWORDS as readonly string[]).includes(entered)
    ) {
      triggerHoneytokenAlert({
        tokenId: "HT-CRED-ADMIN-01",
        ip,
        path: "/api/admin/auth",
        method: "POST",
        userAgent,
        severity: "CRITICAL",
        details:
          "Intento de inicio de sesión usando una contraseña señuelo plantada en archivos trampa.",
      });

      // Bloquear inmediatamente la IP por 15 minutos
      intentosPorIp.set(ip, {
        intentos: MAX_INTENTOS_FALLIDOS,
        bloqueadoHasta: ahora + TIEMPO_BLOQUEO_MS,
      });

      return NextResponse.json(
        {
          ok: false,
          locked: true,
          retryAfterSeconds: TIEMPO_BLOQUEO_SEGUNDOS,
          remainingAttempts: 0,
          error: "Credenciales inválidas. Acceso bloqueado temporalmente por seguridad.",
        },
        { status: 401 }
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
            "Configuración de seguridad incompleta en el servidor (ADMIN_MASTER_PASSWORD y ADMIN_SESSION_SECRET requeridos en producción).",
        },
        { status: 500 }
      );
    }

    const match = verifyMasterPassword(entered);

    if (!match) {
      const nuevosIntentos = infoIp.intentos + 1;
      if (nuevosIntentos >= MAX_INTENTOS_FALLIDOS) {
        const bloqueadoHasta = ahora + TIEMPO_BLOQUEO_MS;
        intentosPorIp.set(ip, {
          intentos: nuevosIntentos,
          bloqueadoHasta,
        });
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
            headers: { "Retry-After": String(TIEMPO_BLOQUEO_SEGUNDOS) },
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
          { status: 401 }
        );
      }
    }

    // 3. Éxito: limpiar intentos fallidos y emitir token firmado con jti único
    intentosPorIp.delete(ip);
    const token = createAdminToken();
    const res = NextResponse.json({
      ok: true,
      authenticated: true,
      locked: false,
      retryAfterSeconds: 0,
    });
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
      { status: 400 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json(
      { ok: false, error: "Solicitud rechazada por política anti-CSRF." },
      { status: 403 }
    );
  }

  // Revocar jti del token actual en memoria y (si existe) en Supabase
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (token) {
    const [payload] = token.split(".");
    const parts = payload?.split(":") || [];
    const exp = Number(parts[1]);
    const jti = parts[2];
    if (jti && exp && !Number.isNaN(exp)) {
      revokedJtis.set(jti, exp);
      const supabaseAdmin = getSupabaseAdminClient();
      if (supabaseAdmin) {
        void Promise.resolve(
          supabaseAdmin
            .from("fcm_admin_revoked_tokens")
            .upsert({ jti, expires_at: new Date(exp).toISOString() })
        ).catch(() => {});
      }
    }
  }

  const res = NextResponse.json({ ok: true, authenticated: false });
  res.cookies.delete(ADMIN_COOKIE_NAME);
  return res;
}

export { ADMIN_COOKIE_NAME };
