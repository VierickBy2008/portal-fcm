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
 * Obtiene la IP del cliente priorizando cabeceras inyectadas por la plataforma Edge
 * (Vercel / Cloudflare) en lugar de confiar ciegamente en el primer salto falsificable
 * de X-Forwarded-For.
 */
export function getTrustedClientIp(req: NextRequest): string {
  // 1. Cabecera confiable de Vercel Edge (no falsificable por el cliente)
  const vercelIp = req.headers.get("x-vercel-forwarded-for");
  if (vercelIp) {
    const first = vercelIp.split(",")[0]?.trim();
    if (first) return first;
  }

  // 2. Cabecera confiable de Cloudflare (si se despliega detrás de CF)
  const cfIp = req.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;

  // 3. Cabecera x-real-ip inyectada por reverse proxy
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  // 4. Fallback seguro: tomar el salto más cercano al proxy (último elemento) de x-forwarded-for
  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    const parts = xff
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length > 0) {
      return parts[parts.length - 1];
    }
  }

  return "127.0.0.1";
}

/**
 * Validación CSRF robusta (Defensa en profundidad junto a SameSite=Strict):
 * Verifica Sec-Fetch-Site, Origin y Referer contra el origen real del servidor
 * para toda petición mutadora (POST, PUT, PATCH, DELETE).
 */
export function isSameOriginRequest(req: NextRequest): boolean {
  const method = req.method.toUpperCase();
  if (method === "GET" || method === "HEAD" || method === "OPTIONS") {
    return true;
  }

  const secFetchSite = req.headers.get("sec-fetch-site");
  if (secFetchSite && secFetchSite !== "same-origin" && secFetchSite !== "none") {
    return false;
  }

  const expectedHost = (
    req.headers.get("x-forwarded-host") ||
    req.headers.get("host") ||
    req.nextUrl.host
  )
    .split(",")[0]
    .trim()
    .toLowerCase();

  const origin = req.headers.get("origin");
  if (origin) {
    try {
      const originUrl = new URL(origin);
      if (originUrl.host.toLowerCase() !== expectedHost) {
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
      if (refUrl.host.toLowerCase() !== expectedHost) {
        return false;
      }
      return true;
    } catch {
      return false;
    }
  }

  // En producción, rechazar peticiones mutadoras del navegador sin Origin ni Referer
  // a menos que Sec-Fetch-Site sea explícitamente same-origin
  if (process.env.NODE_ENV === "production") {
    return secFetchSite === "same-origin";
  }

  return true;
}

/**
 * Cliente Supabase administrativo centralizado para Route Handlers en servidor.
 * Prioriza SUPABASE_SERVICE_ROLE_KEY y nunca expone secretos al navegador.
 */
export function getSupabaseAdminClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!url || !key) {
    return null;
  }

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

// ============================================================================
// RATE LIMITING DISTRIBUIDO (UPSTASH REDIS OPCIONAL + FALLBACK EN MEMORIA)
// ============================================================================
const localRateLimitStore = new Map<string, { count: number; resetAt: number }>();

export async function checkDistributedRateLimit(
  bucketKey: string,
  limit: number,
  windowSeconds: number
): Promise<{ allowed: boolean; remaining: number; resetSeconds: number; backend: "redis" | "memory" }> {
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  // 1. Si hay Upstash Redis configurado en Vercel, usar incremento atómico distribuido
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
      });

      if (res.ok) {
        const data = (await res.json()) as Array<{ result?: number }>;
        const count = Number(data?.[0]?.result ?? 1);
        const ttl = Math.max(1, Number(data?.[2]?.result ?? windowSeconds));
        const allowed = count <= limit;
        return {
          allowed,
          remaining: Math.max(0, limit - count),
          resetSeconds: ttl,
          backend: "redis",
        };
      }
    } catch {
      // Fallback limpio a memoria si Redis no responde
    }
  }

  // 2. Fallback en memoria local (con limpieza automática)
  const now = Date.now();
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
