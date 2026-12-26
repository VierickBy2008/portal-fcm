import { NextRequest, NextResponse } from "next/server";
import { verifyAdminTokenAsync, ADMIN_COOKIE_NAME } from "../auth/route";
import { portalConfigSyncSchema } from "@/app/utils/portalValidationSchema";
import {
  getSupabaseAdminClient,
  isSameOriginRequest,
} from "@/app/utils/serverSecurity";

const MAX_SYNC_BODY_BYTES = 6 * 1024 * 1024; // 6 MB máximo agregado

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

function isMissingColumnError(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false;
  return (
    error.code === "42703" ||
    error.code === "PGRST204" ||
    /column .* does not exist/i.test(error.message || "") ||
    /could not find the '.*' column/i.test(error.message || "")
  );
}

export async function POST(req: NextRequest) {
  const noStoreHeaders = { "Cache-Control": "no-store, private" };
  try {
    // 0. Defensa CSRF estricta
    if (!isSameOriginRequest(req)) {
      return NextResponse.json(
        { ok: false, error: "Solicitud rechazada por política anti-CSRF." },
        { status: 403, headers: noStoreHeaders }
      );
    }

    // 1. Verificar sesión administrativa (incluye revocación persistente en Supabase/Redis)
    const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
    if (!(await verifyAdminTokenAsync(token))) {
      return NextResponse.json(
        { ok: false, error: "No autorizado. Inicia sesión como Administrador." },
        { status: 401, headers: noStoreHeaders }
      );
    }

    // 2. Proteger memoria ante payloads gigantes antes de JSON.parse
    const contentLength = Number(req.headers.get("content-length") || "0");
    if (Number.isFinite(contentLength) && contentLength > MAX_SYNC_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, error: "La carga de configuración supera el límite máximo permitido (6 MB)." },
        { status: 413, headers: noStoreHeaders }
      );
    }

    const rawText = await req.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_SYNC_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, error: "La carga de configuración supera el límite máximo permitido (6 MB)." },
        { status: 413, headers: noStoreHeaders }
      );
    }

    let rawCambios: unknown;
    try {
      rawCambios = JSON.parse(rawText);
    } catch {
      return NextResponse.json(
        { ok: false, error: "JSON de configuración inválido." },
        { status: 400, headers: noStoreHeaders }
      );
    }

    if (!rawCambios || typeof rawCambios !== "object" || Array.isArray(rawCambios)) {
      return NextResponse.json(
        { ok: false, error: "Payload inválido." },
        { status: 400, headers: noStoreHeaders }
      );
    }

    const supabaseAdmin = getSupabaseAdminClient();
    if (!supabaseAdmin) {
      return NextResponse.json(
        { ok: false, error: "Servicio de base de datos no configurado en el servidor." },
        { status: 503, headers: noStoreHeaders }
      );
    }

    // 3. Validación estricta de esquemas con Zod
    const validacion = portalConfigSyncSchema.safeParse(rawCambios);
    if (!validacion.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Datos de configuración inválidos.",
          detalles: validacion.error.flatten().fieldErrors,
        },
        { status: 400, headers: noStoreHeaders }
      );
    }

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

    // Preservar metadatos internos del servidor (__fcm_noticias_auto_meta__, __fcm_orgullo_auto_meta__,
    // __fcm_tickets_config__, __fcm_accesibilidad_config__) al actualizar storage_data desde el CMS
    if (Array.isArray(payloadLimpio.storage_data)) {
      const { data: currentRow } = await supabaseAdmin
        .from("portal_config")
        .select("storage_data")
        .eq("id", 1)
        .maybeSingle();

      const existingServerMetas = Array.isArray(currentRow?.storage_data)
        ? (currentRow.storage_data as Array<{ id?: string }>).filter(
            (x) =>
              x &&
              typeof x.id === "string" &&
              x.id.startsWith("__fcm_") &&
              !(payloadLimpio.storage_data as Array<{ id?: string }>).some((n) => n?.id === x.id)
          )
        : [];
      payloadLimpio.storage_data = [
        ...(payloadLimpio.storage_data as unknown[]),
        ...existingServerMetas,
      ];
    }

    // 4. Upsert principal en Supabase (fail-closed salvo error explícito de columna faltante)
    const { error } = await supabaseAdmin
      .from("portal_config")
      .upsert(payloadLimpio, { onConflict: "id" });

    if (error) {
      if (!isMissingColumnError(error)) {
        console.error("[AdminSync Error]:", error.message);
        return NextResponse.json(
          { ok: false, error: "Error al sincronizar la configuración en base de datos." },
          { status: 500, headers: noStoreHeaders }
        );
      }

      // Solo si faltan columnas extendidas en SQL: guardar apariencia/accesibilidad en JSONB sin perder datos ni sobrescribir storage_data entrante
      const { data: currentData } = await supabaseAdmin
        .from("portal_config")
        .select("storage_data")
        .eq("id", 1)
        .maybeSingle();

      const baseStorage = Array.isArray(payloadLimpio.storage_data)
        ? [...(payloadLimpio.storage_data as Array<{ id?: string }>)]
        : Array.isArray(currentData?.storage_data)
        ? [...(currentData.storage_data as Array<{ id?: string }>)]
        : [];

      const upsertMeta = (id: string, entry: Record<string, unknown>) => {
        const idx = baseStorage.findIndex((x) => x?.id === id);
        if (idx >= 0) baseStorage[idx] = entry;
        else baseStorage.push(entry);
      };

      const {
        hero_blur: _hb,
        hero_overlay_opacity: _ho,
        hero_overlay_color: _hc,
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
      void _hb;
      void _ho;
      void _hc;

      const embeddedCols: string[] = [];
      if (orgullo_data) {
        upsertMeta("__fcm_orgullo_config__", { id: "__fcm_orgullo_config__", orgullo_items: orgullo_data });
        embeddedCols.push("orgullo_data");
      }
      if (transparencia_data) {
        upsertMeta("__fcm_transparencia_config__", { id: "__fcm_transparencia_config__", documentos: transparencia_data });
        embeddedCols.push("transparencia_data");
      }
      if (calendario_data) {
        upsertMeta("__fcm_calendario_config__", { id: "__fcm_calendario_config__", calendario_config: calendario_data });
        embeddedCols.push("calendario_data");
      }
      if (asistente_ia_data) {
        upsertMeta("__fcm_asistente_ia_config__", { id: "__fcm_asistente_ia_config__", asistente_config: asistente_ia_data });
        embeddedCols.push("asistente_ia_data");
      }
      if (tickets_data) {
        upsertMeta("__fcm_tickets_config__", { id: "__fcm_tickets_config__", tickets: tickets_data });
        embeddedCols.push("tickets_data");
      }
      if (
        accesibilidad_data ||
        tipografia_activa ||
        diseno_portada_activo ||
        hero_config_bento ||
        hero_config_harvard ||
        hero_config_academico
      ) {
        const prevAcc =
          (baseStorage.find((x) => x?.id === "__fcm_accesibilidad_config__") as
            | { accesibilidad_config?: Record<string, unknown> }
            | undefined)?.accesibilidad_config || {};
        const mergedAcc = {
          ...prevAcc,
          ...(typeof accesibilidad_data === "object" && accesibilidad_data ? accesibilidad_data : {}),
          ...(tipografia_activa ? { tipografia_activa } : {}),
          ...(diseno_portada_activo ? { diseno_portada_activo } : {}),
          ...(hero_config_bento ? { hero_config_bento } : {}),
          ...(hero_config_harvard ? { hero_config_harvard } : {}),
          ...(hero_config_academico ? { hero_config_academico } : {}),
        };
        upsertMeta("__fcm_accesibilidad_config__", {
          id: "__fcm_accesibilidad_config__",
          accesibilidad_config: mergedAcc,
        });
        embeddedCols.push("accesibilidad_data");
      }

      if (embeddedCols.length > 0) {
        (restoSeguro as Record<string, unknown>).storage_data = baseStorage;
      }

      const { error: retryErr } = await supabaseAdmin
        .from("portal_config")
        .upsert(restoSeguro, { onConflict: "id" });

      if (!retryErr) {
        return NextResponse.json(
          {
            ok: true,
            mode: "fallback_columns_preserved",
            warning:
              "Algunas columnas extendidas aún no existen en portal_config; se conservaron en JSONB. Ejecuta supabase/rls_security_hardening.sql.",
            embeddedCols,
          },
          { headers: noStoreHeaders }
        );
      }

      console.error("[AdminSync Fallback Error]:", retryErr.message);
      return NextResponse.json(
        { ok: false, error: "Error al sincronizar la configuración en base de datos." },
        { status: 500, headers: noStoreHeaders }
      );
    }

    return NextResponse.json({ ok: true, mode: "full_sync" }, { headers: noStoreHeaders });
  } catch (err) {
    console.error("[AdminSync Exception]:", err);
    return NextResponse.json(
      { ok: false, error: "Error interno del servidor." },
      { status: 500, headers: noStoreHeaders }
    );
  }
}
