import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { verifyAdminToken, ADMIN_COOKIE_NAME } from "@/app/api/admin/auth/route";
import {
  getSupabaseAdminClient,
  isSameOriginRequest,
} from "@/app/utils/serverSecurity";
import {
  getMemoryTesis,
  upsertMemoryTesis,
  deleteMemoryTesis,
  getMemoryRecursos,
  upsertMemoryRecurso,
  deleteMemoryRecurso,
} from "@/app/utils/tesisAgentEngine";
import type { TesisItem, OtroRecursoItem } from "@/app/types/portal";

const adminActionSchema = z.object({
  target: z.enum(["tesis", "recurso"]),
  action: z.enum(["approve", "reject", "delete"]),
  id: z.string().min(1).max(120),
});

/**
 * GET /api/admin/tesis
 * Devuelve el catálogo completo (aprobados + pendientes + rechazados) de Tesis
 * y Otros Recursos exclusivamente para administradores autenticados.
 */
export async function GET(req: NextRequest) {
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!verifyAdminToken(token)) {
    return NextResponse.json(
      { ok: false, error: "No autorizado. Inicia sesión como Administrador." },
      { status: 401 }
    );
  }

  try {
    const supabaseAdmin = getSupabaseAdminClient();
    let tesis: TesisItem[] = getMemoryTesis();
    let recursos: OtroRecursoItem[] = getMemoryRecursos();
    let totalTesis = tesis.length;
    let totalRecursos = recursos.length;
    let persistenceMode: "supabase" | "memory" = "memory";

    if (supabaseAdmin) {
      const [
        { count: tCount },
        { data: tPend, error: tPendErr },
        { data: tRec, error: tRecErr },
        { count: rCount },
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

      if (!tPendErr && !tRecErr) {
        tesis = [
          ...((tPend || []) as TesisItem[]),
          ...((tRec || []) as TesisItem[]),
        ];
        totalTesis = tCount ?? tesis.length;
        persistenceMode = "supabase";
      }

      if (!rPendErr && !rRecErr) {
        recursos = [
          ...((rPend || []) as OtroRecursoItem[]),
          ...((rRec || []) as OtroRecursoItem[]),
        ];
        totalRecursos = rCount ?? recursos.length;
      }
    }

    return NextResponse.json(
      {
        ok: true,
        persistenceMode,
        totalTesis,
        totalRecursos,
        tesis,
        recursos,
      },
      { headers: { "Cache-Control": "no-store, private" } }
    );
  } catch (err) {
    console.error("[AdminTesis GET Err]:", err);
    return NextResponse.json(
      { ok: false, error: "Error cargando administración de tesis y recursos." },
      { status: 500 }
    );
  }
}

/**
 * POST /api/admin/tesis
 * Modera (aprobar / rechazar / eliminar) registros en fcm_tesis o fcm_otros_recursos.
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
      { ok: false, error: "No autorizado." },
      { status: 401 }
    );
  }

  try {
    const body = await req.json().catch(() => null);
    const parsed = adminActionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: "Acción inválida." }, { status: 400 });
    }

    const { target, action, id } = parsed.data;
    const table = target === "tesis" ? "fcm_tesis" : "fcm_otros_recursos";
    const supabaseAdmin = getSupabaseAdminClient();

    if (action === "delete") {
      if (supabaseAdmin) {
        const { error } = await supabaseAdmin.from(table).delete().eq("id", id);
        if (error) {
          if (target === "tesis") deleteMemoryTesis(id);
          else deleteMemoryRecurso(id);
        }
      } else {
        if (target === "tesis") deleteMemoryTesis(id);
        else deleteMemoryRecurso(id);
      }
      return NextResponse.json({ ok: true, mensaje: "Registro eliminado." });
    }

    const nuevoEstado = action === "approve" ? "aprobado" : "rechazado";
    if (supabaseAdmin) {
      const { error } = await supabaseAdmin
        .from(table)
        .update({ estado: nuevoEstado })
        .eq("id", id);
      if (error) {
        if (target === "tesis") {
          const item = getMemoryTesis().find((t) => t.id === id);
          if (item) upsertMemoryTesis({ ...item, estado: nuevoEstado });
        } else {
          const item = getMemoryRecursos().find((r) => r.id === id);
          if (item) upsertMemoryRecurso({ ...item, estado: nuevoEstado });
        }
      }
    } else {
      if (target === "tesis") {
        const item = getMemoryTesis().find((t) => t.id === id);
        if (item) upsertMemoryTesis({ ...item, estado: nuevoEstado });
      } else {
        const item = getMemoryRecursos().find((r) => r.id === id);
        if (item) upsertMemoryRecurso({ ...item, estado: nuevoEstado });
      }
    }

    return NextResponse.json({
      ok: true,
      mensaje:
        nuevoEstado === "aprobado"
          ? "Registro aprobado y publicado."
          : "Registro marcado como rechazado.",
    });
  } catch (err) {
    console.error("[AdminTesis POST Err]:", err);
    return NextResponse.json(
      { ok: false, error: "Error ejecutando acción de moderación." },
      { status: 500 }
    );
  }
}
