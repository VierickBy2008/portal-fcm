import { NextResponse } from "next/server";
import { getSupabaseAdminClient } from "@/app/utils/serverSecurity";

const NO_STORE_HEADERS = { "Cache-Control": "no-store, max-age=0" };

// Proyección explícita de columnas públicas (EXCLUYE tickets_data desde la consulta SQL)
const PUBLIC_CONFIG_COLUMNS = [
  "logo_url",
  "hero_bg_url",
  "hero_blur",
  "hero_overlay_opacity",
  "hero_overlay_color",
  "carreras_data",
  "noticias_data",
  "docentes_data",
  "resenas_docentes",
  "materiales_data",
  "malla_data",
  "storage_data",
  "orgullo_data",
  "transparencia_data",
  "calendario_data",
  "asistente_ia_data",
  "accesibilidad_data",
  "tipografia_activa",
  "diseno_portada_activo",
  "hero_config_bento",
  "hero_config_harvard",
  "hero_config_academico",
].join(",");

const MINIMAL_PUBLIC_COLUMNS = [
  "logo_url",
  "hero_bg_url",
  "carreras_data",
  "noticias_data",
  "docentes_data",
  "resenas_docentes",
  "materiales_data",
  "storage_data",
].join(",");

/**
 * GET /api/public/config
 * Devuelve ÚNICAMENTE configuración institucional pública y contenido ESTRICTAMENTE APROBADO.
 */
export async function GET() {
  try {
    const supabaseAdmin = getSupabaseAdminClient();
    if (!supabaseAdmin) {
      return NextResponse.json({ ok: true, data: null }, { headers: NO_STORE_HEADERS });
    }

    let data: Record<string, unknown> | null = null;
    const primaryRes = await supabaseAdmin
      .from("portal_config")
      .select(PUBLIC_CONFIG_COLUMNS)
      .eq("id", 1)
      .maybeSingle();

    if (primaryRes.error) {
      if (primaryRes.error.code === "42703" || primaryRes.error.code === "PGRST204") {
        const fallbackRes = await supabaseAdmin
          .from("portal_config")
          .select(MINIMAL_PUBLIC_COLUMNS)
          .eq("id", 1)
          .maybeSingle();
        if (!fallbackRes.error && fallbackRes.data) {
          data = fallbackRes.data as unknown as Record<string, unknown>;
        }
      } else {
        console.warn("[PublicConfig Query Err]:", primaryRes.error.message);
      }
    } else if (primaryRes.data) {
      data = primaryRes.data as unknown as Record<string, unknown>;
    }

    if (!data) {
      return NextResponse.json({ ok: true, data: null }, { headers: NO_STORE_HEADERS });
    }

    // 1. Filtrar storage_data eliminando registros internos __fcm_*
    const rawStorage = Array.isArray(data.storage_data) ? data.storage_data : [];
    const publicStorage = rawStorage.filter(
      (item: { id?: string }) =>
        item && typeof item.id === "string" && !item.id.startsWith("__fcm_")
    );

    const metaOrgullo = rawStorage.find(
      (x: { id?: string; orgullo_items?: unknown }) => x?.id === "__fcm_orgullo_config__"
    )?.orgullo_items;
    const metaTransparenciaObj = rawStorage.find(
      (x: { id?: string; documentos?: unknown; transparencia_items?: unknown }) =>
        x?.id === "__fcm_transparencia_config__"
    ) as { documentos?: unknown; transparencia_items?: unknown } | undefined;
    const metaTransparencia =
      metaTransparenciaObj?.documentos ?? metaTransparenciaObj?.transparencia_items;
    const metaCalendario = rawStorage.find(
      (x: { id?: string; calendario_config?: unknown }) =>
        x?.id === "__fcm_calendario_config__"
    )?.calendario_config;
    const metaAsistenteObj = rawStorage.find(
      (x: { id?: string; asistente_config?: unknown; asistente_ia_config?: unknown }) =>
        x?.id === "__fcm_asistente_ia_config__"
    ) as { asistente_config?: unknown; asistente_ia_config?: unknown } | undefined;
    const metaAsistente =
      metaAsistenteObj?.asistente_config ?? metaAsistenteObj?.asistente_ia_config;
    const metaAccesibilidad = rawStorage.find(
      (x: { id?: string; accesibilidad_config?: unknown }) =>
        x?.id === "__fcm_accesibilidad_config__"
    )?.accesibilidad_config;

    // 2. Sanitizar accesibilidad_data para REMOVER solicitudes privadas de tutorías (PII)
    const rawAcc =
      data.accesibilidad_data && typeof data.accesibilidad_data === "object"
        ? (data.accesibilidad_data as Record<string, unknown>)
        : metaAccesibilidad && typeof metaAccesibilidad === "object"
        ? (metaAccesibilidad as Record<string, unknown>)
        : null;

    let sanitizedAcc: Record<string, unknown> | null = null;
    if (rawAcc) {
      sanitizedAcc = { ...rawAcc };
      if (
        sanitizedAcc.tutorias_ia_config &&
        typeof sanitizedAcc.tutorias_ia_config === "object"
      ) {
        const rawTut = sanitizedAcc.tutorias_ia_config as Record<string, unknown>;
        sanitizedAcc.tutorias_ia_config = {
          ...rawTut,
          solicitudes: [],
        };
      }
    }

    // 3. Filtrado estricto fail-closed: SOLO entregar elementos con estado === "aprobado"
    const resenasPublicas = Array.isArray(data.resenas_docentes)
      ? data.resenas_docentes.filter(
          (r: { estado?: string } | null) => Boolean(r) && r?.estado === "aprobado"
        )
      : [];

    const materialesPublicos = Array.isArray(data.materiales_data)
      ? data.materiales_data.filter(
          (m: { id?: string; estado?: string } | null) =>
            Boolean(m) &&
            m?.id !== "mat-pend-1" &&
            m?.id !== "mat-pend-2" &&
            m?.estado === "aprobado"
        )
      : [];

    const publicPayload = {
      logo_url: data.logo_url ?? null,
      hero_bg_url: data.hero_bg_url ?? null,
      hero_blur: data.hero_blur ?? null,
      hero_overlay_opacity: data.hero_overlay_opacity ?? null,
      hero_overlay_color: data.hero_overlay_color ?? null,
      carreras_data: data.carreras_data ?? null,
      noticias_data: data.noticias_data ?? null,
      docentes_data: data.docentes_data ?? null,
      resenas_docentes: resenasPublicas,
      materiales_data: materialesPublicos,
      malla_data: data.malla_data ?? null,
      storage_data: Array.isArray(data.storage_data) ? publicStorage : null,
      orgullo_data:
        Array.isArray(data.orgullo_data) && data.orgullo_data.length > 0
          ? data.orgullo_data
          : metaOrgullo ?? null,
      transparencia_data:
        Array.isArray(data.transparencia_data) && data.transparencia_data.length > 0
          ? data.transparencia_data
          : metaTransparencia ?? null,
      calendario_data: data.calendario_data ?? metaCalendario ?? null,
      asistente_ia_data: data.asistente_ia_data ?? metaAsistente ?? null,
      accesibilidad_data: sanitizedAcc,
      tipografia_activa: data.tipografia_activa ?? null,
      diseno_portada_activo: data.diseno_portada_activo ?? null,
      hero_config_bento: data.hero_config_bento ?? null,
      hero_config_harvard: data.hero_config_harvard ?? null,
      hero_config_academico: data.hero_config_academico ?? null,
    };

    return NextResponse.json(
      { ok: true, data: publicPayload },
      { headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Error cargando configuración pública." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
