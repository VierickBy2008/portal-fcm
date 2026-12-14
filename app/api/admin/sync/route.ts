import { NextRequest, NextResponse } from "next/server";
import { verifyAdminToken, ADMIN_COOKIE_NAME } from "../auth/route";
import { portalConfigSyncSchema } from "@/app/utils/portalValidationSchema";
import {
  getSupabaseAdminClient,
  isSameOriginRequest,
} from "@/app/utils/serverSecurity";

// Lista blanca estricta de columnas permitidas en portal_config
const ALLOWED_COLUMNS = [
  "logo_url",
  "hero_bg_url",
  "hero_blur",
  "hero_overlay_opacity",
  "hero_overlay_color",
  "carreras_data",
  "noticias_data",
  "docentes_data",
  "resenas_docentes",
  "resenas_data",
  "malla_data",
  "materiales_data",
  "tickets_data",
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
] as const;

export async function POST(req: NextRequest) {
  try {
    // 0. Defensa CSRF estricta
    if (!isSameOriginRequest(req)) {
      return NextResponse.json(
        { ok: false, error: "Solicitud rechazada por política anti-CSRF." },
        { status: 403 }
      );
    }

    // 1. Verificar sesión administrativa mediante cookie HttpOnly firmada con HMAC
    const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
    if (!verifyAdminToken(token)) {
      return NextResponse.json(
        { ok: false, error: "No autorizado. Inicia sesión como Administrador." },
        { status: 401 }
      );
    }

    const supabaseAdmin = getSupabaseAdminClient();
    if (!supabaseAdmin) {
      return NextResponse.json(
        { ok: false, error: "Servicio de base de datos no configurado en el servidor." },
        { status: 503 }
      );
    }

    const rawCambios = await req.json();
    if (!rawCambios || typeof rawCambios !== "object") {
      return NextResponse.json(
        { ok: false, error: "Payload inválido." },
        { status: 400 }
      );
    }

    // 2. Validación estricta de esquemas en tiempo de ejecución con Zod
    const validacion = portalConfigSyncSchema.safeParse(rawCambios);
    if (!validacion.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Datos de configuración inválidos.",
          detalles: validacion.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // 3. Construir payload ÚNICAMENTE desde validacion.data (nunca desde rawCambios sin sanitizar)
    const datosValidados = validacion.data as Record<string, unknown>;
    const payloadLimpio: Record<string, unknown> = {
      id: 1,
      updated_at: new Date().toISOString(),
    };

    for (const col of ALLOWED_COLUMNS) {
      if (col in datosValidados && datosValidados[col] !== undefined) {
        payloadLimpio[col] = datosValidados[col];
      }
    }

    // 4. Upsert en Supabase desde el servidor
    const { error } = await supabaseAdmin
      .from("portal_config")
      .upsert(payloadLimpio, { onConflict: "id" });

    if (error) {
      // Primer intento de fallback: si solo faltan las columnas de tipografía/diseño en SQL
      const {
        tipografia_activa: _tip,
        diseno_portada_activo: _dis,
        hero_config_bento: _hb,
        hero_config_harvard: _hh,
        hero_config_academico: _ha,
        ...sinColumnasApariencia
      } = payloadLimpio;
      void _tip;
      void _dis;
      void _hb;
      void _hh;
      void _ha;

      if (Object.keys(sinColumnasApariencia).length > 2) {
        const { error: firstRetryErr } = await supabaseAdmin
          .from("portal_config")
          .upsert(sinColumnasApariencia, { onConflict: "id" });

        if (!firstRetryErr) {
          return NextResponse.json({ ok: true, mode: "fallback_appearance_in_jsonb" });
        }
      }

      const {
        hero_blur,
        hero_overlay_opacity,
        hero_overlay_color,
        orgullo_data,
        transparencia_data,
        calendario_data,
        asistente_ia_data,
        accesibilidad_data,
        tickets_data,
        tipografia_activa,
        diseno_portada_activo,
        hero_config_bento,
        hero_config_harvard,
        hero_config_academico,
        ...restoSeguro
      } = payloadLimpio;
      void hero_blur;
      void hero_overlay_opacity;
      void hero_overlay_color;
      void orgullo_data;
      void transparencia_data;
      void calendario_data;
      void asistente_ia_data;
      void tipografia_activa;
      void diseno_portada_activo;
      void hero_config_bento;
      void hero_config_harvard;
      void hero_config_academico;

      if (tickets_data || accesibilidad_data) {
        const { data: currentData } = await supabaseAdmin
          .from("portal_config")
          .select("storage_data")
          .eq("id", 1)
          .maybeSingle();

        const listaStorage = Array.isArray(currentData?.storage_data)
          ? [...currentData.storage_data]
          : [];
        if (tickets_data) {
          const idx = listaStorage.findIndex(
            (x: { id?: string }) => x && x.id === "__fcm_tickets_config__"
          );
          const item = { id: "__fcm_tickets_config__", tickets: tickets_data };
          if (idx >= 0) listaStorage[idx] = item;
          else listaStorage.push(item);
        }
        if (accesibilidad_data) {
          const idx = listaStorage.findIndex(
            (x: { id?: string }) => x && x.id === "__fcm_accesibilidad_config__"
          );
          const item = {
            id: "__fcm_accesibilidad_config__",
            accesibilidad_config: accesibilidad_data,
          };
          if (idx >= 0) listaStorage[idx] = item;
          else listaStorage.push(item);
        }
        (restoSeguro as Record<string, unknown>).storage_data = listaStorage;
      }

      if (Object.keys(restoSeguro).length > 2) {
        const { error: retryErr } = await supabaseAdmin
          .from("portal_config")
          .upsert(restoSeguro, { onConflict: "id" });

        if (!retryErr) {
          return NextResponse.json({ ok: true, mode: "fallback_columns" });
        }
      }

      console.error("[AdminSync Error]:", error.message);
      return NextResponse.json(
        { ok: false, error: "Error al sincronizar la configuración en base de datos." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, mode: "full_sync" });
  } catch (err) {
    console.error("[AdminSync Exception]:", err);
    return NextResponse.json(
      { ok: false, error: "Error interno del servidor." },
      { status: 500 }
    );
  }
}
