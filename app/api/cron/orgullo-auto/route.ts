import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import type { OrgulloItem } from "@/app/types/portal";
import { ORGULLO_INICIAL } from "@/app/data/portalInitialData";
import { ADMIN_COOKIE_NAME, verifyAdminToken } from "@/app/api/admin/auth/route";
import { getSupabaseAdminClient, isSameOriginRequest } from "@/app/utils/serverSecurity";
import { cosecharYPublicarLogrosOrgullo } from "@/app/utils/orgulloAutoEngine";

export const maxDuration = 60;

const MAX_AUTO_ITEMS = 30;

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

async function ejecutarYGuardar(maxPublish: number) {
  const supabaseAdmin = getSupabaseAdminClient();
  if (!supabaseAdmin) {
    return NextResponse.json(
      { ok: false, error: "Supabase no está configurado en el servidor." },
      { status: 503 }
    );
  }

  const { data: currentRow, error: readErr } = await supabaseAdmin
    .from("portal_config")
    .select("orgullo_data, storage_data")
    .eq("id", 1)
    .maybeSingle();

  if (readErr && readErr.code !== "PGRST116") {
    return NextResponse.json(
      { ok: false, error: `Error leyendo configuración actual: ${readErr.message}` },
      { status: 500 }
    );
  }

  const rawStorage = Array.isArray(currentRow?.storage_data)
    ? (currentRow.storage_data as Array<Record<string, unknown>>)
    : [];

  const metaOrgullo = rawStorage.find(
    (x) => x && x.id === "__fcm_orgullo_config__" && Array.isArray(x.orgullo_items)
  )?.orgullo_items as OrgulloItem[] | undefined;

  const actuales: OrgulloItem[] =
    Array.isArray(currentRow?.orgullo_data) && currentRow.orgullo_data.length > 0
      ? (currentRow.orgullo_data as OrgulloItem[])
      : metaOrgullo && metaOrgullo.length > 0
      ? metaOrgullo
      : ORGULLO_INICIAL;

  const run = await cosecharYPublicarLogrosOrgullo(actuales, { maxPublish });

  // Combinar: nuevos arriba + items manuales preservados + auto-publicados limitados a MAX_AUTO_ITEMS
  const manuales = actuales.filter((x) => !x.auto_publicado);
  const autosPrevios = actuales.filter((x) => x.auto_publicado);
  const autosCombinados = [...run.nuevosPublicados, ...autosPrevios].slice(0, MAX_AUTO_ITEMS);
  const actualizados: OrgulloItem[] = [...autosCombinados, ...manuales];

  const storageSinMetas = rawStorage.filter(
    (x) => x && x.id !== "__fcm_orgullo_config__" && x.id !== "__fcm_orgullo_auto_meta__"
  );

  const nuevoStorage = [
    ...storageSinMetas,
    {
      id: "__fcm_orgullo_config__",
      orgullo_items: actualizados,
    },
    {
      id: "__fcm_orgullo_auto_meta__",
      ultimo_run: run.ejecutadoEn,
      modo_curacion: run.modoCuracion,
      nuevos_publicados: run.nuevosPublicados.length,
      total_candidatos_rss: run.totalCandidatosRss,
      total_filtrados_logro: run.totalFiltradosLogro,
      duplicados_omitidos: run.duplicadosOmitidos,
    },
  ];

  let persistenceMode: "column" | "storage_fallback" = "column";
  const { error: upsertErr } = await supabaseAdmin.from("portal_config").upsert(
    {
      id: 1,
      orgullo_data: actualizados,
      storage_data: nuevoStorage,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "id" }
  );

  if (upsertErr) {
    // Si la columna orgullo_data no existe aún en SQL, guardar en el fallback JSONB storage_data
    const { error: fallbackErr } = await supabaseAdmin.from("portal_config").upsert(
      {
        id: 1,
        storage_data: nuevoStorage,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id" }
    );
    if (fallbackErr) {
      return NextResponse.json(
        { ok: false, error: `Error guardando logros en Supabase: ${fallbackErr.message}` },
        { status: 500 }
      );
    }
    persistenceMode = "storage_fallback";
  }

  return NextResponse.json({
    ok: true,
    persistenceMode,
    resumen: {
      nuevosPublicados: run.nuevosPublicados.length,
      totalEnGaleria: actualizados.length,
      totalCandidatosRss: run.totalCandidatosRss,
      totalFiltradosLogro: run.totalFiltradosLogro,
      duplicadosOmitidos: run.duplicadosOmitidos,
      modoCuracion: run.modoCuracion,
      ejecutadoEn: run.ejecutadoEn,
    },
    advertencias: run.advertencias,
    nuevos: run.nuevosPublicados,
    orgullo_data: actualizados,
  });
}

/**
 * GET /api/cron/orgullo-auto
 * Invocado automáticamente por Vercel Cron Jobs (requiere CRON_SECRET Bearer token).
 */
export async function GET(req: NextRequest) {
  if (!verifyCronBearer(req)) {
    return NextResponse.json(
      { ok: false, error: "Cron no autorizado. Configura CRON_SECRET en Vercel." },
      { status: 401 }
    );
  }
  return ejecutarYGuardar(6);
}

/**
 * POST /api/cron/orgullo-auto
 * Permite al Administrador ejecutar la curación y auto-publicación desde /admin.
 */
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
      { ok: false, error: "No autorizado. Inicia sesión como Administrador." },
      { status: 401 }
    );
  }

  const body = (await req.json().catch(() => null)) as { maxPublish?: number } | null;
  const maxPublish =
    typeof body?.maxPublish === "number" && Number.isFinite(body.maxPublish)
      ? Math.min(Math.max(Math.round(body.maxPublish), 1), 12)
      : 6;

  return ejecutarYGuardar(maxPublish);
}
