import { NextResponse } from "next/server";
import { getSupabaseAdminClient } from "@/app/utils/serverSecurity";

const NO_STORE_HEADERS = { "Cache-Control": "no-store, max-age=0" };

/**
 * Endpoint público mínimo de salud y disponibilidad.
 * No expone secretos, rutas internas ni mensajes crudos de base de datos.
 */
export async function GET() {
  const startedAt = Date.now();
  let dbOk = false;

  const supabaseAdmin = getSupabaseAdminClient();
  if (supabaseAdmin) {
    try {
      const { error } = await supabaseAdmin
        .from("portal_config")
        .select("id")
        .eq("id", 1)
        .maybeSingle();
      dbOk = !error || error.code === "PGRST116";
    } catch {
      dbOk = false;
    }
  }

  const redisConfigured = Boolean(
    process.env.UPSTASH_REDIS_REST_URL?.trim() &&
      process.env.UPSTASH_REDIS_REST_TOKEN?.trim()
  );
  const aiConfigured = Boolean(process.env.GEMINI_API_KEY?.trim());
  const latencyMs = Date.now() - startedAt;

  return NextResponse.json(
    {
      ok: dbOk,
      status: dbOk ? "healthy" : "degraded",
      timestamp: new Date().toISOString(),
      latencyMs,
      checks: {
        database: dbOk ? "ok" : "unavailable",
        distributedRateLimit: redisConfigured ? "redis" : "memory_fallback",
        aiEngine: aiConfigured ? "configured" : "disabled",
      },
    },
    { status: dbOk ? 200 : 503, headers: NO_STORE_HEADERS }
  );
}
