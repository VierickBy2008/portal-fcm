import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { verifyAdminTokenAsync, ADMIN_COOKIE_NAME } from "../auth/route";
import { getSupabaseAdminClient, isSameOriginRequest } from "@/app/utils/serverSecurity";

const NO_STORE_HEADERS = { "Cache-Control": "no-store, private" };

const piiMutationSchema = z.object({
  entity: z.enum(["ticket", "tutoria"]),
  action: z.enum(["update_status", "delete"]),
  id: z.string().trim().min(1).max(120),
  estado: z.string().trim().min(1).max(40).optional(),
});

/**
 * GET /api/admin/config
 * Endpoint exclusivo para administradores autenticados mediante cookie HttpOnly HMAC.
 */
export async function GET(req: NextRequest) {
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!(await verifyAdminTokenAsync(token))) {
    return NextResponse.json(
      { ok: false, error: "No autorizado. Inicia sesión como administrador." },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const supabaseAdmin = getSupabaseAdminClient();
    if (!supabaseAdmin) {
      return NextResponse.json(
        { ok: false, error: "Servicio administrativo de base de datos no configurado." },
        { status: 503, headers: NO_STORE_HEADERS }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("portal_config")
      .select("*")
      .eq("id", 1)
      .maybeSingle();

    if (error) {
      console.error("[AdminConfig portal_config Err]:", error.message);
      return NextResponse.json(
        { ok: false, error: "Error consultando portal_config en Supabase." },
        { status: 503, headers: NO_STORE_HEADERS }
      );
    }

    if (!data) {
      return NextResponse.json({ ok: true, data: null }, { headers: NO_STORE_HEADERS });
    }

    const storageList = Array.isArray(data.storage_data) ? data.storage_data : [];

    // 1. Extraer tickets desde portal_config + fallback __fcm_tickets_config__ + tabla relacional
    let ticketsData = Array.isArray(data.tickets_data) ? [...data.tickets_data] : [];
    const metaTck = storageList.find(
      (x: { id?: string; tickets?: unknown[] }) => x?.id === "__fcm_tickets_config__"
    );
    if (metaTck && Array.isArray(metaTck.tickets) && metaTck.tickets.length > 0) {
      const seenTck = new Set(ticketsData.map((t: { id?: string }) => t?.id));
      for (const item of metaTck.tickets) {
        const tid = (item as { id?: string })?.id;
        if (tid && !seenTck.has(tid)) {
          ticketsData.push(item);
          seenTck.add(tid);
        }
      }
    }

    const { data: relTickets, error: relTckErr } = await supabaseAdmin
      .from("fcm_tickets_soporte")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200);
    if (relTckErr && relTckErr.code !== "42P01" && relTckErr.code !== "PGRST205") {
      console.warn("[AdminConfig fcm_tickets_soporte Err]:", relTckErr.message);
    }
    if (!relTckErr && Array.isArray(relTickets) && relTickets.length > 0) {
      const existingIds = new Set(ticketsData.map((t: { id?: string }) => t?.id));
      ticketsData = [
        ...relTickets.filter((t: { id?: string }) => !existingIds.has(t?.id)),
        ...ticketsData,
      ];
    }

    // 2. Extraer tutorías privadas desde accesibilidad_data o clave alineada __fcm_accesibilidad_config__
    const metaAcc = storageList.find(
      (x: { id?: string; accesibilidad_config?: { tutorias_ia_config?: unknown } }) =>
        x?.id === "__fcm_accesibilidad_config__"
    );
    let tutoriasConfig =
      data.accesibilidad_data?.tutorias_ia_config ??
      metaAcc?.accesibilidad_config?.tutorias_ia_config ??
      null;

    const { data: relTut, error: relTutErr } = await supabaseAdmin
      .from("fcm_solicitudes_tutoria")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200);
    if (relTutErr && relTutErr.code !== "42P01" && relTutErr.code !== "PGRST205") {
      console.warn("[AdminConfig fcm_solicitudes_tutoria Err]:", relTutErr.message);
    }
    if (!relTutErr && Array.isArray(relTut) && relTut.length > 0) {
      const prevSolicitudes = Array.isArray(tutoriasConfig?.solicitudes)
        ? tutoriasConfig.solicitudes
        : [];
      const existingIds = new Set(prevSolicitudes.map((s: { id?: string }) => s?.id));
      tutoriasConfig = {
        ...(tutoriasConfig || {}),
        solicitudes: [
          ...relTut.filter((s: { id?: string }) => !existingIds.has(s?.id)),
          ...prevSolicitudes,
        ],
      };
    }

    return NextResponse.json(
      {
        ok: true,
        data: {
          tickets_data: ticketsData,
          resenas_docentes: Array.isArray(data.resenas_docentes) ? data.resenas_docentes : [],
          materiales_data: Array.isArray(data.materiales_data) ? data.materiales_data : [],
          tutorias_ia_config: tutoriasConfig || null,
        },
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    console.error("[AdminConfig GET Exception]:", err);
    return NextResponse.json(
      { ok: false, error: "Error recuperando datos administrativos." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

/**
 * PATCH /api/admin/config
 * Ejecuta actualizaciones o eliminaciones reales sobre las tablas relacionales de PII
 * (`fcm_tickets_soporte` y `fcm_solicitudes_tutoria`) para que los registros borrados
 * o modificados en el panel admin no reaparezcan al recargar.
 */
export async function PATCH(req: NextRequest) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json(
      { ok: false, error: "Solicitud rechazada por política anti-CSRF." },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }

  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!(await verifyAdminTokenAsync(token))) {
    return NextResponse.json(
      { ok: false, error: "No autorizado." },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const body = await req.json().catch(() => null);
    const parsed = piiMutationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Parámetros de gestión PII inválidos." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const supabaseAdmin = getSupabaseAdminClient();
    if (!supabaseAdmin) {
      return NextResponse.json(
        { ok: false, error: "Base de datos administrativa no configurada." },
        { status: 503, headers: NO_STORE_HEADERS }
      );
    }

    const { entity, action, id, estado } = parsed.data;
    const table = entity === "ticket" ? "fcm_tickets_soporte" : "fcm_solicitudes_tutoria";

    if (action === "delete") {
      const { error } = await supabaseAdmin.from(table).delete().eq("id", id);
      if (error && error.code !== "42P01" && error.code !== "PGRST205") {
        console.error(`[AdminConfig DELETE ${table} Err]:`, error.message);
        return NextResponse.json(
          { ok: false, error: "No se pudo eliminar el registro en base de datos relacional." },
          { status: 500, headers: NO_STORE_HEADERS }
        );
      }
      return NextResponse.json({ ok: true, entity, action, id }, { headers: NO_STORE_HEADERS });
    }

    if (entity === "ticket") {
      if (!estado || !["pendiente", "en_proceso", "resuelto"].includes(estado)) {
        return NextResponse.json(
          { ok: false, error: "Estado de ticket inválido." },
          { status: 400, headers: NO_STORE_HEADERS }
        );
      }
      const { error } = await supabaseAdmin
        .from(table)
        .update({ estado_atencion: estado })
        .eq("id", id);
      if (error && error.code !== "42P01" && error.code !== "PGRST205") {
        console.error("[AdminConfig PATCH ticket Err]:", error.message);
        return NextResponse.json(
          { ok: false, error: "No se pudo actualizar el estado del ticket." },
          { status: 500, headers: NO_STORE_HEADERS }
        );
      }
    } else {
      if (!estado || !["pendiente", "confirmada", "completada", "reprogramada"].includes(estado)) {
        return NextResponse.json(
          { ok: false, error: "Estado de tutoría inválido." },
          { status: 400, headers: NO_STORE_HEADERS }
        );
      }
      const { error } = await supabaseAdmin.from(table).update({ estado }).eq("id", id);
      if (error && error.code !== "42P01" && error.code !== "PGRST205") {
        console.error("[AdminConfig PATCH tutoria Err]:", error.message);
        return NextResponse.json(
          { ok: false, error: "No se pudo actualizar el estado de la solicitud." },
          { status: 500, headers: NO_STORE_HEADERS }
        );
      }
    }

    return NextResponse.json({ ok: true, entity, action, id, estado }, { headers: NO_STORE_HEADERS });
  } catch (err) {
    console.error("[AdminConfig PATCH Exception]:", err);
    return NextResponse.json(
      { ok: false, error: "Error interno actualizando el registro." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
