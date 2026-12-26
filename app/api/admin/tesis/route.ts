import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { verifyAdminTokenAsync, ADMIN_COOKIE_NAME } from "@/app/api/admin/auth/route";
import {
  getSupabaseAdminClient,
  isSameOriginRequest,
} from "@/app/utils/serverSecurity";
import {
  getMemoryTesis,
  getMemoryRecursos,
} from "@/app/utils/tesisAgentEngine";
import type { TesisItem, OtroRecursoItem } from "@/app/types/portal";

const NO_STORE_HEADERS = { "Cache-Control": "no-store, private" };

const adminActionSchema = z.object({
  target: z.enum(["tesis", "recurso"]),
  action: z.enum(["approve", "reject", "delete"]),
  id: z
    .string()
    .trim()
    .min(1)
    .max(120)
    .regex(/^[A-Za-z0-9._:-]+$/, "ID inválido"),
});

/**
 * GET /api/admin/tesis
 */
export async function GET(req: NextRequest) {
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!(await verifyAdminTokenAsync(token))) {
    return NextResponse.json(
      { ok: false, error: "No autorizado. Inicia sesión como Administrador." },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const supabaseAdmin = getSupabaseAdminClient();
    if (!supabaseAdmin) {
      return NextResponse.json(
        { ok: false, error: "Base de datos administrativa no configurada." },
        { status: 503, headers: NO_STORE_HEADERS }
      );
    }

    const [
      { count: tCount, error: tCountErr },
      { data: tPend, error: tPendErr },
      { data: tRec, error: tRecErr },
      { count: rCount, error: rCountErr },
      { data: rPend, error: rPendErr },
      { data: rRec, error: rRecErr },
    ] = await Promise.all([
      supabaseAdmin.from("fcm_tesis").select("id", { count: "exact", head: true }),
      supabaseAdmin
        .from("fcm_tesis")
        .select("*")
        .eq("estado", "pendiente")
        .order("created_at", { ascending: false })
        .limit(200),
      supabaseAdmin
        .from("fcm_tesis")
        .select("*")
        .neq("estado", "pendiente")
        .order("created_at", { ascending: false })
        .limit(120),
      supabaseAdmin.from("fcm_otros_recursos").select("id", { count: "exact", head: true }),
      supabaseAdmin
        .from("fcm_otros_recursos")
        .select("*")
        .eq("estado", "pendiente")
        .order("created_at", { ascending: false })
        .limit(200),
      supabaseAdmin
        .from("fcm_otros_recursos")
        .select("*")
        .neq("estado", "pendiente")
        .order("created_at", { ascending: false })
        .limit(120),
    ]);

    const tesisOk = !tPendErr && !tRecErr;
    const recursosOk = !rPendErr && !rRecErr;

    const tesis: TesisItem[] = tesisOk
      ? [...((tPend || []) as TesisItem[]), ...((tRec || []) as TesisItem[])]
      : getMemoryTesis();

    const recursos: OtroRecursoItem[] = recursosOk
      ? [...((rPend || []) as OtroRecursoItem[]), ...((rRec || []) as OtroRecursoItem[])]
      : getMemoryRecursos();

    const persistenceMode: "supabase" | "partial" | "memory" =
      tesisOk && recursosOk ? "supabase" : tesisOk || recursosOk ? "partial" : "memory";

    return NextResponse.json(
      {
        ok: true,
        persistenceMode,
        tesisPersistence: tesisOk ? "supabase" : "memory",
        recursosPersistence: recursosOk ? "supabase" : "memory",
        totalTesis: !tCountErr && typeof tCount === "number" ? tCount : tesis.length,
        totalRecursos: !rCountErr && typeof rCount === "number" ? rCount : recursos.length,
        tesis,
        recursos,
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    console.error("[AdminTesis GET Err]:", err);
    return NextResponse.json(
      { ok: false, error: "Error cargando administración de tesis y recursos." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

/**
 * POST /api/admin/tesis
 * Fail-closed: nunca reporta HTTP 200 { ok: true } si la mutación en Supabase falló o no afectó filas.
 */
export async function POST(req: NextRequest) {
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
    const parsed = adminActionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Acción o identificador inválido." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const supabaseAdmin = getSupabaseAdminClient();
    if (!supabaseAdmin) {
      return NextResponse.json(
        { ok: false, error: "Servicio de base de datos no disponible. Operación cancelada." },
        { status: 503, headers: NO_STORE_HEADERS }
      );
    }

    const { target, action, id } = parsed.data;
    const table = target === "tesis" ? "fcm_tesis" : "fcm_otros_recursos";

    if (action === "delete") {
      const { data: deletedRows, error } = await supabaseAdmin
        .from(table)
        .delete()
        .eq("id", id)
        .select("id");

      if (error) {
        console.error(`[AdminTesis DELETE ${table} Err]:`, error.message);
        return NextResponse.json(
          { ok: false, error: "No se pudo eliminar el registro en Supabase." },
          { status: 503, headers: NO_STORE_HEADERS }
        );
      }
      if (!deletedRows || deletedRows.length === 0) {
        return NextResponse.json(
          { ok: false, error: "Registro no encontrado en base de datos." },
          { status: 404, headers: NO_STORE_HEADERS }
        );
      }
      return NextResponse.json(
        { ok: true, mensaje: "Registro eliminado permanentemente." },
        { headers: NO_STORE_HEADERS }
      );
    }

    const nuevoEstado = action === "approve" ? "aprobado" : "rechazado";
    const { data: updatedRows, error } = await supabaseAdmin
      .from(table)
      .update({ estado: nuevoEstado })
      .eq("id", id)
      .select("id");

    if (error) {
      console.error(`[AdminTesis UPDATE ${table} Err]:`, error.message);
      return NextResponse.json(
        { ok: false, error: "No se pudo actualizar el estado en Supabase." },
        { status: 503, headers: NO_STORE_HEADERS }
      );
    }
    if (!updatedRows || updatedRows.length === 0) {
      return NextResponse.json(
        { ok: false, error: "Registro no encontrado en base de datos." },
        { status: 404, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        mensaje:
          nuevoEstado === "aprobado"
            ? "Registro aprobado y publicado."
            : "Registro marcado como rechazado.",
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    console.error("[AdminTesis POST Err]:", err);
    return NextResponse.json(
      { ok: false, error: "Error ejecutando acción de moderación." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
