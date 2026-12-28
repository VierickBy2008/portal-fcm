import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { verifyAdminTokenAsync, ADMIN_COOKIE_NAME } from "../auth/route";
import {
  isSameOriginRequest,
  hasJsonContentType,
  readJsonWithSizeLimit,
  getTrustedClientIp,
  getSupabaseAdminClient,
} from "@/app/utils/serverSecurity";
import {
  getWafStats,
  getWafEvents,
  getWafModeAsync,
  setWafModeAsync,
  clearWafEvents,
  recordBlockedEvent,
  WafMode,
} from "@/app/utils/wafEngine";
import {
  HONEYTOKEN_CATALOG,
  getHoneytokenAlerts,
  clearHoneytokenAlerts,
  triggerHoneytokenAlertAsync,
} from "@/app/utils/honeytokenService";

const NO_STORE_HEADERS = { "Cache-Control": "no-store, private" };

const firewallActionSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("set_mode"),
    mode: z.enum(["normal", "strict", "under_attack"]),
  }),
  z.object({ action: z.literal("clear_events") }),
  z.object({ action: z.literal("simulate_test") }),
  z.object({ action: z.literal("test_honeytoken") }),
]);

async function recordAdminAuditLog(action: string, ip: string, details: Record<string, unknown>) {
  const entry = {
    action,
    ip,
    details,
    timestamp: new Date().toISOString(),
  };
  console.log("[ADMIN_AUDIT]", JSON.stringify(entry));
  const supabaseAdmin = getSupabaseAdminClient();
  if (!supabaseAdmin) return;
  try {
    await supabaseAdmin.from("fcm_admin_audit_log").insert({
      action,
      actor_ip: ip.slice(0, 64),
      details,
    });
  } catch {
    // Tabla opcional aún no migrada (supabase/security_hardening_v2.sql)
  }
}

export async function GET(req: NextRequest) {
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!(await verifyAdminTokenAsync(token))) {
    return NextResponse.json(
      { ok: false, error: "No autorizado. Inicia sesión como administrador." },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  await getWafModeAsync();

  let honeytokenAlerts = getHoneytokenAlerts();
  const supabaseAdmin = getSupabaseAdminClient();
  if (supabaseAdmin) {
    try {
      const { data: dbAlerts, error } = await supabaseAdmin
        .from("fcm_honeytoken_alerts")
        .select("*")
        .order("triggered_at", { ascending: false })
        .limit(50);

      if (!error && Array.isArray(dbAlerts) && dbAlerts.length > 0) {
        const seen = new Set(honeytokenAlerts.map((a) => a.id));
        const mapped = dbAlerts
          .filter((row: { id?: string }) => row?.id && !seen.has(row.id))
          .map((row: Record<string, string>) => ({
            id: row.id,
            tokenId: row.token_id,
            tokenName: row.token_name,
            type: row.token_type as (typeof honeytokenAlerts)[number]["type"],
            severity: (row.severity === "HIGH" ? "HIGH" : "CRITICAL") as "CRITICAL" | "HIGH",
            ip: row.ip,
            path: row.path,
            method: row.method,
            userAgent: row.user_agent,
            details: row.details,
            timestamp: row.triggered_at,
          }));
        honeytokenAlerts = [...honeytokenAlerts, ...mapped].slice(0, 50);
      }
    } catch {
      // Tabla opcional aún no migrada
    }
  }

  const stats = getWafStats();
  stats.honeytokensTriggered = Math.max(stats.honeytokensTriggered, honeytokenAlerts.length);

  return NextResponse.json(
    {
      ok: true,
      stats,
      events: getWafEvents(),
      honeytokens: {
        catalog: HONEYTOKEN_CATALOG,
        alerts: honeytokenAlerts,
      },
    },
    { headers: NO_STORE_HEADERS }
  );
}

export async function POST(req: NextRequest) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json(
      { ok: false, error: "Solicitud rechazada por política anti-CSRF." },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }

  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!(await verifyAdminTokenAsync(token))) {
    return NextResponse.json(
      { ok: false, error: "No autorizado. Inicia sesión como administrador." },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  if (!hasJsonContentType(req)) {
    return NextResponse.json(
      { ok: false, error: "Content-Type debe ser application/json." },
      { status: 415, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const bodyRes = await readJsonWithSizeLimit(req, 8 * 1024);
    if (!bodyRes.ok) {
      return NextResponse.json(
        { ok: false, error: bodyRes.error },
        { status: bodyRes.status, headers: NO_STORE_HEADERS }
      );
    }
    const parsed = firewallActionSchema.safeParse(bodyRes.data);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Acción o parámetros de firewall inválidos." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
    const ip = getTrustedClientIp(req);
    const body = parsed.data;
    const action = body.action;

    if (action === "set_mode") {
      const mode = body.mode as WafMode;
      const { persisted } = await setWafModeAsync(mode);
      await recordAdminAuditLog("firewall.set_mode", ip, { mode, persisted });
      return NextResponse.json(
        {
          ok: true,
          persistedInRedis: persisted,
          mensaje: persisted
            ? `Modo del cortafuegos sincronizado globalmente a: ${mode.toUpperCase()}`
            : `Modo del cortafuegos cambiado localmente a: ${mode.toUpperCase()} (configura Upstash Redis para propagación multi-instancia).`,
          stats: getWafStats(),
        },
        { headers: NO_STORE_HEADERS }
      );
    }

    if (action === "clear_events") {
      const prevWafCount = getWafEvents().length;
      const prevAlertCount = getHoneytokenAlerts().length;
      clearWafEvents();
      clearHoneytokenAlerts();

      // Borrar también alertas persistentes en Supabase para que no reaparezcan en el siguiente GET
      const supabaseAdmin = getSupabaseAdminClient();
      let dbCleared = false;
      if (supabaseAdmin) {
        try {
          const { error } = await supabaseAdmin
            .from("fcm_honeytoken_alerts")
            .delete()
            .neq("id", "");
          if (!error) dbCleared = true;
        } catch {
          // Tabla opcional
        }
      }
      await recordAdminAuditLog("firewall.clear_events", ip, {
        prevWafCount,
        prevAlertCount,
        dbCleared,
      });

      return NextResponse.json(
        {
          ok: true,
          dbCleared,
          mensaje: "Historial de eventos de seguridad y alertas vaciados.",
          stats: getWafStats(),
          events: getWafEvents(),
          honeytokens: {
            catalog: HONEYTOKEN_CATALOG,
            alerts: getHoneytokenAlerts(),
          },
        },
        { headers: NO_STORE_HEADERS }
      );
    }

    if (action === "simulate_test") {
      const simulated = recordBlockedEvent({
        ip: "127.0.0.1 (Prueba Admin)",
        threatType: "SimulacionTest",
        reason: "Simulación de auditoría de penetración ejecutada por el Administrador MATHUB",
        path: "/repositorio",
        userAgent: "MATHUB-Admin-Security-Auditor/2.2",
        action: "blocked",
      });
      return NextResponse.json(
        {
          ok: true,
          mensaje: "Prueba de intercepción ejecutada exitosamente.",
          simulated,
          stats: getWafStats(),
          events: getWafEvents(),
          honeytokens: {
            catalog: HONEYTOKEN_CATALOG,
            alerts: getHoneytokenAlerts(),
          },
        },
        { headers: NO_STORE_HEADERS }
      );
    }

    if (action === "test_honeytoken") {
      const alert = await triggerHoneytokenAlertAsync({
        tokenId: "HT-ROUTE-BACKUP-01",
        ip: "127.0.0.1 (Prueba Admin)",
        path: "/api/internal/db-backup",
        method: "GET",
        userAgent: "MATHUB-Admin-Honeytoken-SelfTest/2.2",
        severity: "HIGH",
        details: "Prueba de alerta de Honeytoken ejecutada por el Administrador desde /admin.",
      });
      return NextResponse.json(
        {
          ok: true,
          mensaje: "Prueba de trampa Honeytoken disparada correctamente.",
          alert,
          stats: getWafStats(),
          events: getWafEvents(),
          honeytokens: {
            catalog: HONEYTOKEN_CATALOG,
            alerts: getHoneytokenAlerts(),
          },
        },
        { headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      { ok: false, error: "Acción no reconocida" },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Error interno procesando la acción de seguridad." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
