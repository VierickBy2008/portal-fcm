import { NextRequest, NextResponse } from "next/server";
import {
  checkDistributedRateLimit,
  getTrustedClientIp,
  isSameOriginRequest,
} from "@/app/utils/serverSecurity";
import { ejecutarCicloAutoOrgullo } from "@/app/utils/orgulloAutoEngine";

export const maxDuration = 60;

// Cooldown global de 6 horas en Supabase para que el portal siempre esté actualizado
// automáticamente incluso sin depender de configurar CRON_SECRET manualmente.
const AUTO_SYNC_COOLDOWN_MS = 6 * 60 * 60 * 1000;
const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

export async function POST(req: NextRequest) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json(
      { ok: false, error: "Origen no permitido." },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }

  const ip = getTrustedClientIp(req);
  const rl = await checkDistributedRateLimit(`orgullo_sync:${ip}`, 6, 60);
  if (!rl.allowed) {
    return NextResponse.json({ ok: true, skipped: true }, { status: 200, headers: NO_STORE_HEADERS });
  }

  const result = await ejecutarCicloAutoOrgullo({
    maxPublish: 4,
    minCooldownMs: AUTO_SYNC_COOLDOWN_MS,
    upgradeLegacyImages: true,
  });

  if (result.body.skipped) {
    return NextResponse.json({ ok: true, skipped: true }, { headers: NO_STORE_HEADERS });
  }

  const updated =
    Boolean(result.body.resumen?.nuevosPublicados) ||
    Boolean(result.body.resumen?.imagenesActualizadas);

  return NextResponse.json(
    {
      ok: result.body.ok,
      skipped: false,
      updated,
      orgullo_data: updated ? result.body.orgullo_data : undefined,
      resumen: result.body.resumen,
    },
    { status: result.status, headers: NO_STORE_HEADERS }
  );
}
