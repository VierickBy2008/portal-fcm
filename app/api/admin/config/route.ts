import { NextRequest, NextResponse } from "next/server";
import { verifyAdminToken, ADMIN_COOKIE_NAME } from "../auth/route";
import { getSupabaseAdminClient } from "@/app/utils/serverSecurity";

/**
 * GET /api/admin/config
 * Endpoint exclusivo para administradores autenticados mediante cookie HttpOnly HMAC.
 * Devuelve datos privados y colas de moderación (tickets de soporte, solicitudes de tutoría,
 * reseñas pendientes y materiales pendientes) que nunca se exponen en /api/public/config.
 */
export async function GET(req: NextRequest) {
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!verifyAdminToken(token)) {
    return NextResponse.json(
      { ok: false, error: "No autorizado. Inicia sesión como administrador." },
      { status: 401 }
    );
  }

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

    // Extraer tickets desde tabla privada (si existe) o desde portal_config / fallback
    let ticketsData = Array.isArray(data.tickets_data) ? data.tickets_data : [];
    if (ticketsData.length === 0 && Array.isArray(data.storage_data)) {
      const metaTck = data.storage_data.find(
        (x: { id?: string; tickets?: unknown[] }) => x?.id === "__fcm_tickets_config__"
      );
      if (metaTck && Array.isArray(metaTck.tickets)) {
        ticketsData = metaTck.tickets;
      }
    }

    // Intentar combinar tickets de la tabla relacional privada fcm_tickets_soporte (si ya fue migrada)
    const { data: relTickets, error: relTckErr } = await supabaseAdmin
      .from("fcm_tickets_soporte")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200);
    if (!relTckErr && Array.isArray(relTickets) && relTickets.length > 0) {
      const existingIds = new Set(ticketsData.map((t: { id?: string }) => t?.id));
      const merged = [
        ...relTickets.filter((t: { id?: string }) => !existingIds.has(t?.id)),
        ...ticketsData,
      ];
      ticketsData = merged;
    }

    // Extraer tutorías privadas (solicitudes)
    let tutoriasConfig =
      data.accesibilidad_data?.tutorias_ia_config ??
      (Array.isArray(data.storage_data)
        ? data.storage_data.find(
            (x: { id?: string; tutorias_ia_config?: unknown }) =>
              x?.id === "__fcm_tutorias_config__"
          )?.tutorias_ia_config
        : null);

    // Combinar con tabla relacional privada fcm_solicitudes_tutoria si ya fue migrada
    const { data: relTut, error: relTutErr } = await supabaseAdmin
      .from("fcm_solicitudes_tutoria")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200);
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
      {
        headers: {
          "Cache-Control": "no-store, private",
        },
      }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Error recuperando datos administrativos." },
      { status: 500 }
    );
  }
}
