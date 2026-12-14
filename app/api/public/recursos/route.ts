import { NextRequest, NextResponse } from "next/server";
import type { OtroRecursoItem } from "@/app/types/portal";
import { getSupabaseAdminClient } from "@/app/utils/serverSecurity";
import { getMemoryRecursos } from "@/app/utils/tesisAgentEngine";

function normalizeStr(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/**
 * GET /api/public/recursos
 * Devuelve recursos aprobados de "Otros Materiales" (Artículos/Papers, Libros, Datasets,
 * Software/Código, Guías) separados del Repositorio de Carreras y del Repositorio de Tesis.
 */
export async function GET(req: NextRequest) {
  // Leer searchParams fuera del try/catch para que Next.js 16 (cacheComponents)
  // detecte correctamente la ruta como dinámica sin atrapar NEXT_PRERENDER_INTERRUPTED.
  const sp = req.nextUrl.searchParams;
  try {
    const rawQ = (sp.get("q") || "").trim().slice(0, 200);
    const categoria = (sp.get("categoria") || "").trim();
    const institucion = (sp.get("institucion") || "").trim();
    const tema = (sp.get("tema") || "").trim();

    let todosAprobados: OtroRecursoItem[] = [];
    const supabaseAdmin = getSupabaseAdminClient();
    let sourceMode: "supabase" | "memory" = "memory";

    if (supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from("fcm_otros_recursos")
        .select("*")
        .eq("estado", "aprobado")
        .order("anio", { ascending: false })
        .order("created_at", { ascending: false })
        .limit(500);

      if (!error && Array.isArray(data)) {
        todosAprobados = data as OtroRecursoItem[];
        sourceMode = "supabase";
      }
    }

    if (sourceMode === "memory") {
      todosAprobados = getMemoryRecursos().filter((r) => r.estado === "aprobado");
    }

    const instituciones = Array.from(
      new Set(todosAprobados.map((r) => r.institucion).filter(Boolean))
    ).sort();
    const categorias = Array.from(
      new Set(todosAprobados.map((r) => r.categoria).filter(Boolean))
    );

    const normQ = normalizeStr(rawQ);
    const normCat = normalizeStr(categoria);
    const normInst = normalizeStr(institucion);
    const normTema = normalizeStr(tema);

    const filtrados = todosAprobados.filter((r) => {
      if (normCat && normalizeStr(r.categoria) !== normCat) return false;
      if (normInst && !normalizeStr(r.institucion).includes(normInst)) return false;
      if (normTema && !(r.temas || []).some((t) => normalizeStr(t).includes(normTema))) {
        return false;
      }
      if (normQ) {
        const hay = normalizeStr(
          [r.titulo, r.institucion, r.descripcion, ...(r.autores || []), ...(r.temas || [])].join(
            " "
          )
        );
        if (!hay.includes(normQ)) return false;
      }
      return true;
    });

    return NextResponse.json(
      {
        ok: true,
        sourceMode,
        totalCatalogo: todosAprobados.length,
        totalResultados: filtrados.length,
        facets: { instituciones, categorias },
        items: filtrados,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[PublicRecursos GET Err]:", err);
    return NextResponse.json(
      { ok: false, error: "Error consultando el catálogo de otros recursos." },
      { status: 500 }
    );
  }
}
