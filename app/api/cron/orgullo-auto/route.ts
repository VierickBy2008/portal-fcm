import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE_NAME, verifyAdminTokenAsync } from "@/app/api/admin/auth/route";
import { hasJsonContentType, isSameOriginRequest, readJsonWithSizeLimit } from "@/app/utils/serverSecurity";
import { ejecutarCicloAutoOrgullo } from "@/app/utils/orgulloAutoEngine";

export const maxDuration = 60;
const NO_STORE_HEADERS = { "Cache-Control": "no-store, private" };

function verifyCronBearer(req: NextRequest): boolean {
  const secret = (process.env.CRON_SECRET || "").trim();
  if (!secret || secret.length < 16) return false;
  const auth = req.headers.get("authorization") || "";
  const expected = `Bearer ${secret}`;
  const a = Buffer.from(auth);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

/**
 * GET /api/cron/orgullo-auto
 * Invocado automáticamente por Vercel Cron Jobs (requiere CRON_SECRET Bearer token).
 */
export async function GET(req: NextRequest) {
  if (!verifyCronBearer(req)) {
    return NextResponse.json(
      { ok: false, error: "Cron no autorizado. Configura CRON_SECRET en Vercel." },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }
  const result = await ejecutarCicloAutoOrgullo({
    maxPublish: 6,
    upgradeLegacyImages: true,
  });
  return NextResponse.json(result.body, { status: result.status, headers: NO_STORE_HEADERS });
}

/**
 * POST /api/cron/orgullo-auto
 * Permite al Administrador ejecutar la curación y auto-publicación desde /admin.
 */
export async function POST(req: NextRequest) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json(
      { ok: false, error: "Solicitud rechazada por política anti-CSRF." },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }

  if (!hasJsonContentType(req)) {
    return NextResponse.json(
      { ok: false, error: "Content-Type debe ser application/json." },
      { status: 415, headers: NO_STORE_HEADERS }
    );
  }

  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!(await verifyAdminTokenAsync(token))) {
    return NextResponse.json(
      { ok: false, error: "No autorizado. Inicia sesión como Administrador." },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  const bodyRes = await readJsonWithSizeLimit(req, 4 * 1024);
  const body = bodyRes.ok ? (bodyRes.data as { maxPublish?: number } | null) : null;
  const maxPublish =
    typeof body?.maxPublish === "number" && Number.isFinite(body.maxPublish)
      ? Math.min(Math.max(Math.round(body.maxPublish), 1), 12)
      : 6;

  const result = await ejecutarCicloAutoOrgullo({
    maxPublish,
    upgradeLegacyImages: true,
  });
  return NextResponse.json(result.body, { status: result.status, headers: NO_STORE_HEADERS });
}
