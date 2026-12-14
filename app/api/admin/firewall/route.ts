import { NextRequest, NextResponse } from "next/server";
import { verifyAdminToken, ADMIN_COOKIE_NAME } from "../auth/route";
import { isSameOriginRequest, getSupabaseAdminClient } from "@/app/utils/serverSecurity";
import {
  getWafStats,
  getWafEvents,
  setWafMode,
  clearWafEvents,
  recordBlockedEvent,
  WafMode,
} from "@/app/utils/wafEngine";
import {
  HONEYTOKEN_CATALOG,
  getHoneytokenAlerts,
  clearHoneytokenAlerts,
  triggerHoneytokenAlert,
} from "@/app/utils/honeytokenService";

export async function GET(req: NextRequest) {
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!verifyAdminToken(token)) {
    return NextResponse.json(
      { ok: false, error: "No autorizado. Inicia sesión como administrador." },
      { status: 401 }
    );
  }

  // Combinar alertas en memoria con alertas persistentes de Supabase (fcm_honeytoken_alerts) si la tabla existe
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
      // Tabla opcional aún no migrada; se usan alertas en memoria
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
    {
      headers: {
        "Cache-Control": "no-store, private",
      },
    }
  );
}

export async function POST(req: NextRequest) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json(
      { ok: false, error: "Solicitud rechazada por política anti-CSRF." },
      { status: 403 }
    );
  }

  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!verifyAdminToken(token)) {
    return NextResponse.json(
      { ok: false, error: "No autorizado. Inicia sesión como administrador." },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const action = body?.action;

    if (action === "set_mode") {
      const mode = body?.mode as WafMode;
      if (mode === "normal" || mode === "strict" || mode === "under_attack") {
        setWafMode(mode);
        return NextResponse.json({
          ok: true,
          mensaje: `Modo del cortafuegos cambiado a: ${mode.toUpperCase()}`,
          stats: getWafStats(),
        });
      }
      return NextResponse.json({ ok: false, error: "Modo no válido" }, { status: 400 });
    }

    if (action === "clear_events") {
      clearWafEvents();
      clearHoneytokenAlerts();
      return NextResponse.json({
        ok: true,
        mensaje: "Historial de eventos de seguridad y alertas vaciados a 0.",
        stats: getWafStats(),
        events: getWafEvents(),
        honeytokens: {
          catalog: HONEYTOKEN_CATALOG,
          alerts: getHoneytokenAlerts(),
        },
      });
    }

    if (action === "simulate_test") {
      const simulated = recordBlockedEvent({
        ip: "127.0.0.1 (Prueba Admin)",
        threatType: "SimulacionTest",
        reason: "Simulación de auditoría de penetración ejecutada por el Administrador FCM",
        path: "/repositorio",
        userAgent: "FCM-Admin-Security-Auditor/2.1",
        action: "blocked",
      });
      return NextResponse.json({
        ok: true,
        mensaje: "Prueba de intercepción ejecutada exitosamente en 0 ms.",
        simulated,
        stats: getWafStats(),
        events: getWafEvents(),
        honeytokens: {
          catalog: HONEYTOKEN_CATALOG,
          alerts: getHoneytokenAlerts(),
        },
      });
    }

    if (action === "test_honeytoken") {
      const alert = triggerHoneytokenAlert({
        tokenId: "HT-ROUTE-BACKUP-01",
        ip: "127.0.0.1 (Prueba Admin)",
        path: "/api/internal/db-backup",
        method: "GET",
        userAgent: "FCM-Admin-Honeytoken-SelfTest/2.1",
        severity: "HIGH",
        details: "Prueba de alerta de Honeytoken ejecutada por el Administrador desde /admin.",
      });
      return NextResponse.json({
        ok: true,
        mensaje: "Prueba de trampa Honeytoken disparada correctamente.",
        alert,
        stats: getWafStats(),
        events: getWafEvents(),
        honeytokens: {
          catalog: HONEYTOKEN_CATALOG,
          alerts: getHoneytokenAlerts(),
        },
      });
    }

    return NextResponse.json({ ok: false, error: "Acción no reconocida" }, { status: 400 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Error interno procesando la acción de seguridad." },
      { status: 500 }
    );
  }
}
