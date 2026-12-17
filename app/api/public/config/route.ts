import { NextResponse } from "next/server";
import { getSupabaseAdminClient } from "@/app/utils/serverSecurity";

/**
 * GET /api/public/config
 * Devuelve ÚNICAMENTE la configuración institucional pública y contenido YA APROBADO.
 * BLINDAJE PII (OWASP API3): Nunca expone tickets_data, solicitudes de tutorías
 * (correos/códigos universitarios), metadatos internos __fcm_* ni aportes pendientes.
 */
export async function GET() {
  try {
    const supabaseAdmin = getSupabaseAdminClient();
    if (!supabaseAdmin) {
      return NextResponse.json({ ok: true, data: null });
    }

    const { data, error } = await supabaseAdmin
      .from("portal_config")
      .select("*")
      .eq("id", 1)
      .maybeSingle();

    if (error || !data) {
      return NextResponse.json({ ok: true, data: null });
    }

    // 1. Filtrar storage_data eliminando registros internos __fcm_* (especialmente tickets y tutorías)
    const rawStorage = Array.isArray(data.storage_data) ? data.storage_data : [];
    const publicStorage = rawStorage.filter(
      (item: { id?: string }) =>
        item && typeof item.id === "string" && !item.id.startsWith("__fcm_")
    );

    // Extraer posibles configuraciones públicas legítimas almacenadas en fallback de storage_data
    const metaOrgullo = rawStorage.find(
      (x: { id?: string; orgullo_items?: unknown }) => x?.id === "__fcm_orgullo_config__"
    )?.orgullo_items;
    const metaTransparencia = rawStorage.find(
      (x: { id?: string; transparencia_items?: unknown }) =>
        x?.id === "__fcm_transparencia_config__"
    )?.transparencia_items;
    const metaCalendario = rawStorage.find(
      (x: { id?: string; calendario_config?: unknown }) =>
        x?.id === "__fcm_calendario_config__"
    )?.calendario_config;
    const metaAsistente = rawStorage.find(
      (x: { id?: string; asistente_ia_config?: unknown }) =>
        x?.id === "__fcm_asistente_ia_config__"
    )?.asistente_ia_config;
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
        // Devolver disponibilidades/config pública pero NUNCA las solicitudes privadas de alumnos
        sanitizedAcc.tutorias_ia_config = {
          ...rawTut,
          solicitudes: [],
        };
      }
    }

    // 3. Filtrar reseñas y materiales para entregar SOLO elementos aprobados al público general
    const resenasPublicas = Array.isArray(data.resenas_docentes)
      ? data.resenas_docentes.filter(
          (r: { estado?: string }) => !r?.estado || r.estado === "aprobado"
        )
      : [];

    const materialesPublicos = Array.isArray(data.materiales_data)
      ? data.materiales_data.filter(
          (m: { id?: string; estado?: string }) =>
            m &&
            m.id !== "mat-pend-1" &&
            m.id !== "mat-pend-2" &&
            (!m.estado || m.estado === "aprobado")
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
      // tickets_data OMITIDO INTENCIONALMENTE (PII privado)
    };

    return NextResponse.json(
      { ok: true, data: publicPayload },
      {
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Error cargando configuración pública." },
      { status: 500 }
    );
  }
}
