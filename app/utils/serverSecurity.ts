import { NextRequest } from "next/server";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

/**
 * Escapa estrictamente caracteres peligrosos de HTML para prevenir XSS reflejado
 * e inyección HTML en respuestas del WAF y plantillas de correo electrónico.
 */
export function escapeHtml(value: unknown): string {
  const str = typeof value === "string" ? value : String(value ?? "");
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/\//g, "&#x2F;");
}

/**
 * Elimina saltos de línea CR/LF y caracteres de control para prevenir
 * Header Injection en correos electrónicos (Subject / Reply-To / From).
 */
export function stripHeaderCRLF(value: unknown, maxLen = 200): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n\u0000-\u001F\u007F]+/g, " ").trim().slice(0, maxLen);
}

/**
 * Normaliza y valida una IP candidata (IPv4 o IPv6, desempacando ::ffff:).
 */
function normalizeCandidateIp(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let candidate = raw.trim().slice(0, 64);
  if (!candidate) return null;
  // Eliminar corchetes IPv6 y puerto opcional si viene en forma [ip]:port
  if (candidate.startsWith("[")) {
    const close = candidate.indexOf("]");
    if (close > 1) candidate = candidate.slice(1, close);
  }
  const lower = candidate.toLowerCase();
  if (lower.startsWith("::ffff:")) {
    const v4 = lower.slice(7);
    if (/^(?:\d{1,3}\.){3}\d{1,3}$/.test(v4)) {
      return v4;
    }
  }
  // Validación estricta de caracteres IPv4/IPv6
  if (/^(?:\d{1,3}\.){3}\d{1,3}$/.test(candidate)) {
    const octets = candidate.split(".").map(Number);
    if (octets.every((n) => n >= 0 && n <= 255)) return candidate;
    return null;
  }
  if (/^[0-9a-f:]{2,45}$/i.test(candidate) && candidate.includes(":")) {
    return lower;
  }
  return null;
}

/**
 * Obtiene la IP del cliente priorizando cabeceras inyectadas por la plataforma Edge
 * (Vercel / Cloudflare) y normalizando formato IPv4/IPv6.
 */
export function getTrustedClientIp(req: NextRequest): string {
  // 1. Cabecera confiable de Vercel Edge (no falsificable en despliegues Vercel)
  if (process.env.VERCEL === "1") {
    const vercelIp = req.headers.get("x-vercel-forwarded-for");
    if (vercelIp) {
      const first = normalizeCandidateIp(vercelIp.split(",")[0]);
      if (first) return first;
    }
  }

  // 2. Cabecera confiable de Cloudflare (solo cuando se declara proxy Cloudflare explícito)
  if (process.env.TRUST_CLOUDFLARE_PROXY === "1") {
    const cfIp = normalizeCandidateIp(req.headers.get("cf-connecting-ip"));
    if (cfIp) return cfIp;
  }

  // 3. Cabecera x-real-ip (solo detrás de reverse proxy propio configurado explícitamente)
  if (process.env.TRUST_REVERSE_PROXY === "1") {
    const realIp = normalizeCandidateIp(req.headers.get("x-real-ip"));
    if (realIp) return realIp;
  }

  // 4. Fallback seguro: salto más cercano al proxy (último elemento) de x-forwarded-for
  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    const parts = xff
      .split(",")
      .map((s) => normalizeCandidateIp(s))
      .filter((s): s is string => Boolean(s));
    if (parts.length > 0) {
      return parts[parts.length - 1];
    }
  }

  return "127.0.0.1";
}

/**
 * Validación CSRF / Same-Origin estricta (Defensa en profundidad junto a SameSite=Strict):
 * Verifica esquema + host (origin completo), Sec-Fetch-Site, y evita confiar en
 * x-forwarded-host salvo en entornos Vercel verificados.
 */
export function isSameOriginRequest(req: NextRequest): boolean {
  const method = req.method.toUpperCase();
  if (method === "GET" || method === "HEAD" || method === "OPTIONS") {
    return true;
  }

  const secFetchSite = req.headers.get("sec-fetch-site");
  if (secFetchSite && secFetchSite !== "same-origin") {
    // En peticiones XHR/fetch del mismo sitio el navegador envía "same-origin".
    // Rechazar "cross-site", "same-site" (subdominios) y "none" para mutaciones API.
    if (secFetchSite !== "none" || process.env.NODE_ENV === "production") {
      return false;
    }
  }

  const isVercelEdge = process.env.VERCEL === "1";
  const hostHeader = isVercelEdge
    ? req.headers.get("x-forwarded-host") || req.headers.get("host") || req.nextUrl.host
    : req.headers.get("host") || req.nextUrl.host;
  const expectedHost = hostHeader.split(",")[0].trim().toLowerCase();

  const protoHeader = isVercelEdge
    ? req.headers.get("x-forwarded-proto") || req.nextUrl.protocol.replace(":", "")
    : req.nextUrl.protocol.replace(":", "");
  const expectedProto =
    process.env.NODE_ENV === "production"
      ? "https:"
      : protoHeader.split(",")[0].trim().toLowerCase() === "https"
      ? "https:"
      : "http:";
  const expectedOrigin = `${expectedProto}//${expectedHost}`;

  const origin = req.headers.get("origin");
  if (origin) {
    try {
      const originUrl = new URL(origin);
      if (originUrl.origin.toLowerCase() !== expectedOrigin) {
        return false;
      }
      return true;
    } catch {
      return false;
    }
  }

  const referer = req.headers.get("referer");
  if (referer) {
    try {
      const refUrl = new URL(referer);
      if (refUrl.origin.toLowerCase() !== expectedOrigin) {
        return false;
      }
      return true;
    } catch {
      return false;
    }
  }

  // En producción, exigir siempre Origin/Referer coincidente o Sec-Fetch-Site: same-origin
  if (process.env.NODE_ENV === "production") {
    return secFetchSite === "same-origin";
  }

  // Solo permitir sin Origin/Referer en desarrollo estrictamente local (localhost/127.0.0.1)
  return (
    expectedHost.startsWith("localhost") ||
    expectedHost.startsWith("127.0.0.1") ||
    expectedHost.startsWith("[::1]")
  );
}

/**
 * Valida que la petición JSON entrante tenga Content-Type: application/json
 * para impedir envíos cross-origin "simple request" vía text/plain o form-urlencoded.
 */
export function hasJsonContentType(req: NextRequest): boolean {
  const ct = (req.headers.get("content-type") || "").toLowerCase();
  return ct.includes("application/json");
}

// Singleton de cliente administrativo Supabase (fail-closed: NUNCA cae a ANON_KEY)
let cachedSupabaseAdminClient: SupabaseClient | null = null;
let cachedSupabaseKeyFingerprint = "";

/**
 * Cliente Supabase administrativo centralizado para Route Handlers en servidor.
 * Exige estrictamente SUPABASE_SERVICE_ROLE_KEY (fail-closed; jamás usa ANON_KEY).
 */
export function getSupabaseAdminClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !serviceKey) {
    if (process.env.NODE_ENV === "production") {
      console.error("[ServerSecurity] SUPABASE_SERVICE_ROLE_KEY o NEXT_PUBLIC_SUPABASE_URL ausentes.");
    }
    return null;
  }

  const fingerprint = `${url}:${serviceKey.length}:${serviceKey.slice(-6)}`;
  if (cachedSupabaseAdminClient && cachedSupabaseKeyFingerprint === fingerprint) {
    return cachedSupabaseAdminClient;
  }

  cachedSupabaseAdminClient = createClient(url, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
  cachedSupabaseKeyFingerprint = fingerprint;
  return cachedSupabaseAdminClient;
}

// ============================================================================
// RATE LIMITING DISTRIBUIDO (UPSTASH REDIS OPCIONAL + FALLBACK ACOTADO EN MEMORIA)
// ============================================================================
const MAX_LOCAL_RL_KEYS = 5000;
const localRateLimitStore = new Map<string, { count: number; resetAt: number }>();

function pruneLocalRateLimitStore(now: number): void {
  if (localRateLimitStore.size < MAX_LOCAL_RL_KEYS) return;
  for (const [k, v] of localRateLimitStore.entries()) {
    if (now > v.resetAt) {
      localRateLimitStore.delete(k);
    }
  }
  // Si aún excede el límite, expulsar las entradas más antiguas (orden de inserción Map)
  while (localRateLimitStore.size >= MAX_LOCAL_RL_KEYS) {
    const oldestKey = localRateLimitStore.keys().next().value;
    if (!oldestKey) break;
    localRateLimitStore.delete(oldestKey);
  }
}

export async function checkDistributedRateLimit(
  bucketKey: string,
  limit: number,
  windowSeconds: number
): Promise<{ allowed: boolean; remaining: number; resetSeconds: number; backend: "redis" | "memory" }> {
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  // 1. Si hay Upstash Redis configurado en Vercel, usar incremento atómico distribuido con timeout estricto
  if (upstashUrl && upstashToken) {
    try {
      const key = `fcm:rl:${bucketKey}`;
      const res = await fetch(`${upstashUrl}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${upstashToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["INCR", key],
          ["EXPIRE", key, String(windowSeconds), "NX"],
          ["TTL", key],
        ]),
        cache: "no-store",
        signal: AbortSignal.timeout(2500),
      });

      if (res.ok) {
        const data = (await res.json()) as Array<{ result?: unknown }>;
        const rawCount = data?.[0]?.result;
        const rawTtl = data?.[2]?.result;
        if (typeof rawCount === "number" && Number.isFinite(rawCount) && rawCount >= 1) {
          const ttlNum =
            typeof rawTtl === "number" && Number.isFinite(rawTtl) && rawTtl > 0
              ? rawTtl
              : windowSeconds;
          const allowed = rawCount <= limit;
          return {
            allowed,
            remaining: Math.max(0, limit - rawCount),
            resetSeconds: Math.max(1, Math.min(windowSeconds, Math.ceil(ttlNum))),
            backend: "redis",
          };
        }
        console.warn("[RateLimit] Respuesta inesperada de Upstash Redis; degradando a memoria local.");
      } else {
        console.warn("[RateLimit] Upstash Redis HTTP", res.status, "; degradando a memoria local.");
      }
    } catch (err) {
      console.warn(
        "[RateLimit] Error/timeout consultando Upstash Redis; degradando a memoria local:",
        err instanceof Error ? err.message : "unknown"
      );
    }
  }

  // 2. Fallback en memoria local con poda acotada
  const now = Date.now();
  pruneLocalRateLimitStore(now);
  const windowMs = windowSeconds * 1000;
  const existing = localRateLimitStore.get(bucketKey);

  if (!existing || now > existing.resetAt) {
    localRateLimitStore.set(bucketKey, { count: 1, resetAt: now + windowMs });
    return {
      allowed: true,
      remaining: Math.max(0, limit - 1),
      resetSeconds: windowSeconds,
      backend: "memory",
    };
  }

  const resetSeconds = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
  if (existing.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      resetSeconds,
      backend: "memory",
    };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, limit - existing.count),
    resetSeconds,
    backend: "memory",
  };
}

/**
 * Helper simple de Upstash Redis KV (GET/SET) para compartir estado de WAF o bloqueos cortos
 * entre múltiples instancias serverless. Devuelve null si Upstash no está configurado.
 */
export async function upstashKvGet(key: string): Promise<string | null> {
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!upstashUrl || !upstashToken) return null;
  try {
    const res = await fetch(`${upstashUrl}/get/${encodeURIComponent(key)}`, {
      method: "GET",
      headers: { Authorization: `Bearer ${upstashToken}` },
      cache: "no-store",
      signal: AbortSignal.timeout(2000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { result?: unknown };
    return typeof data?.result === "string" ? data.result : null;
  } catch {
    return null;
  }
}

export async function upstashKvSet(
  key: string,
  value: string,
  exSeconds?: number
): Promise<boolean> {
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!upstashUrl || !upstashToken) return false;
  try {
    const cmd = exSeconds
      ? ["SET", key, value, "EX", String(exSeconds)]
      : ["SET", key, value];
    const res = await fetch(`${upstashUrl}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${upstashToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([cmd]),
      cache: "no-store",
      signal: AbortSignal.timeout(2000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function upstashAcquireLock(
  lockKey: string,
  ttlSeconds: number
): Promise<"acquired" | "locked" | "unavailable"> {
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!upstashUrl || !upstashToken) return "unavailable";
  try {
    const res = await fetch(`${upstashUrl}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${upstashToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([["SET", lockKey, String(Date.now()), "NX", "EX", String(ttlSeconds)]]),
      cache: "no-store",
      signal: AbortSignal.timeout(2000),
    });
    if (!res.ok) return "unavailable";
    const data = (await res.json()) as Array<{ result?: unknown }>;
    return data?.[0]?.result === "OK" ? "acquired" : "locked";
  } catch {
    return "unavailable";
  }
}

/**
 * Lee y parsea JSON con tope estricto de tamaño en bytes ANTES y DESPUÉS de leer el cuerpo.
 * Previene consumo excesivo de memoria con payloads maliciosos.
 */
export async function readJsonWithSizeLimit(
  req: NextRequest,
  maxBytes = 64 * 1024
): Promise<{ ok: true; data: unknown } | { ok: false; status: 400 | 413; error: string }> {
  const cl = Number(req.headers.get("content-length") || "0");
  if (Number.isFinite(cl) && cl > maxBytes) {
    return { ok: false, status: 413, error: "El cuerpo de la solicitud excede el límite permitido." };
  }
  try {
    const rawText = await req.text();
    if (Buffer.byteLength(rawText, "utf8") > maxBytes) {
      return { ok: false, status: 413, error: "El cuerpo de la solicitud excede el límite permitido." };
    }
    if (!rawText.trim()) {
      return { ok: false, status: 400, error: "Cuerpo JSON vacío." };
    }
    return { ok: true, data: JSON.parse(rawText) as unknown };
  } catch {
    return { ok: false, status: 400, error: "JSON inválido." };
  }
}

/**
 * Circuit breaker diario global para proteger cuotas de APIs de IA (Gemini).
 * Usa Upstash Redis si está configurado, con fallback en memoria acotado por día UTC.
 */
export async function checkDailyAiBudget(
  bucket: string,
  maxDaily: number
): Promise<{ allowed: boolean; remaining: number }> {
  const dayKey = new Date().toISOString().slice(0, 10);
  const safeLimit = Math.max(1, Math.floor(maxDaily));
  const res = await checkDistributedRateLimit(`ai_daily:${bucket}:${dayKey}`, safeLimit, 90000);
  return { allowed: res.allowed, remaining: res.remaining };
}

export async function upstashReleaseLock(lockKey: string): Promise<void> {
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
      body: JSON.stringify([["DEL", lockKey]]),
      cache: "no-store",
      signal: AbortSignal.timeout(1500),
    });
  } catch {
    // El TTL expirará automáticamente
  }
}
