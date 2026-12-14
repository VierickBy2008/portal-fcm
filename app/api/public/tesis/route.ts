import { NextRequest, NextResponse } from "next/server";
import type { TesisItem } from "@/app/types/portal";
import { getSupabaseAdminClient } from "@/app/utils/serverSecurity";
import {
  getMemoryTesis,
  interpretNaturalSearchQuery,
  type NaturalSearchInterpretation,
} from "@/app/utils/tesisAgentEngine";

function normalizeStr(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/**
 * GET /api/public/tesis
 * Devuelve únicamente tesis en estado "aprobado", filtrables por:
 * q, universidad, area, tema, autor, asesor, grado, anioMin, anioMax y aiMode=true.
 */
export async function GET(req: NextRequest) {
  // Leer searchParams fuera del try/catch para que Next.js 16 (cacheComponents)
  // detecte correctamente la ruta como dinámica sin atrapar NEXT_PRERENDER_INTERRUPTED.
  const sp = req.nextUrl.searchParams;
  try {
    const rawQ = (sp.get("q") || "").trim().slice(0, 300);
    const aiMode = sp.get("aiMode") === "true";
    let universidad = (sp.get("universidad") || "").trim();
    let area = (sp.get("area") || "").trim();
    const tema = (sp.get("tema") || "").trim();
    const autor = (sp.get("autor") || "").trim();
    const asesor = (sp.get("asesor") || "").trim();
    let grado = (sp.get("grado") || "").trim();
    let anioMin = sp.get("anioMin") ? Number(sp.get("anioMin")) : undefined;
    let anioMax = sp.get("anioMax") ? Number(sp.get("anioMax")) : undefined;

    let aiInterpretation: NaturalSearchInterpretation | null = null;
    let searchTerms: string[] = [];

    if (aiMode && rawQ.length >= 3) {
      aiInterpretation = await interpretNaturalSearchQuery(rawQ);
      searchTerms = aiInterpretation.queryTerms;
      if (!universidad && aiInterpretation.universidad) {
        universidad = aiInterpretation.universidad;
      }
      if (!area && aiInterpretation.area) {
        area = aiInterpretation.area;
      }
      if (!grado && aiInterpretation.grado) {
        grado = aiInterpretation.grado;
      }
      if (!anioMin && aiInterpretation.anioMin) {
        anioMin = aiInterpretation.anioMin;
      }
      if (!anioMax && aiInterpretation.anioMax) {
        anioMax = aiInterpretation.anioMax;
      }
    } else if (rawQ) {
      searchTerms = rawQ
        .split(/\s+/)
        .map((w) => w.trim())
        .filter((w) => w.length >= 2)
        .slice(0, 8);
    }

    // 1. Cargar tesis aprobadas desde Supabase (con fallback limpio a memoria si aún no se corre el SQL)
    let todasAprobadas: TesisItem[] = [];
    const supabaseAdmin = getSupabaseAdminClient();
    let sourceMode: "supabase" | "memory" = "memory";

    if (supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from("fcm_tesis")
        .select("*")
        .eq("estado", "aprobado")
        .order("anio", { ascending: false })
        .order("created_at", { ascending: false })
        .limit(500);

      if (!error && Array.isArray(data)) {
        todasAprobadas = data as TesisItem[];
        sourceMode = "supabase";
      }
    }

    if (sourceMode === "memory") {
      todasAprobadas = getMemoryTesis().filter((t) => t.estado === "aprobado");
    }

    // 2. Calcular facetas disponibles para los selectores del frontend
    const universidades = Array.from(
      new Set(todasAprobadas.map((t) => t.universidad).filter(Boolean))
    ).sort();
    const areas = Array.from(
      new Set(todasAprobadas.map((t) => t.area_conocimiento).filter(Boolean))
    ).sort();
    const temaCounts = new Map<string, number>();
    for (const t of todasAprobadas) {
      for (const tag of t.temas || []) {
        temaCounts.set(tag, (temaCounts.get(tag) || 0) + 1);
      }
    }
    const temasPopulares = Array.from(temaCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 24)
      .map(([nombre, total]) => ({ nombre, total }));

    // 3. Filtrar resultados exactos + texto / IA
    const normUni = normalizeStr(universidad);
    const normArea = normalizeStr(area);
    const normTema = normalizeStr(tema);
    const normAutor = normalizeStr(autor);
    const normAsesor = normalizeStr(asesor);
    const normGrado = normalizeStr(grado);
    const normTerms = searchTerms.map(normalizeStr);

    const filtradas = todasAprobadas.filter((t) => {
      if (normUni && !normalizeStr(t.universidad).includes(normUni)) return false;
      if (normArea && !normalizeStr(t.area_conocimiento).includes(normArea)) return false;
      if (normGrado && normalizeStr(t.grado) !== normGrado) return false;
      if (anioMin && !Number.isNaN(anioMin) && t.anio < anioMin) return false;
      if (anioMax && !Number.isNaN(anioMax) && t.anio > anioMax) return false;
      if (
        normTema &&
        !(t.temas || []).some((tg) => normalizeStr(tg).includes(normTema))
      ) {
        return false;
      }
      if (
        normAutor &&
        !(t.autores || []).some((a) => normalizeStr(a).includes(normAutor))
      ) {
        return false;
      }
      if (
        normAsesor &&
        !(t.asesores || []).some((a) => normalizeStr(a).includes(normAsesor))
      ) {
        return false;
      }

      if (normTerms.length > 0) {
        const haystack = normalizeStr(
          [
            t.titulo,
            t.universidad,
            t.facultad_escuela,
            t.area_conocimiento,
            t.resumen_ia,
            t.resumen_original,
            ...(t.autores || []),
            ...(t.asesores || []),
            ...(t.temas || []),
          ].join(" ")
        );
        // En modo IA basta que coincida al menos un término clave (o todos en búsqueda normal)
        if (aiMode) {
          if (!normTerms.some((term) => haystack.includes(term))) return false;
        } else {
          if (!normTerms.every((term) => haystack.includes(term))) return false;
        }
      }
      return true;
    });

    return NextResponse.json(
      {
        ok: true,
        sourceMode,
        totalCatalogo: todasAprobadas.length,
        totalResultados: filtradas.length,
        aiInterpretation,
        facets: {
          universidades,
          areas,
          temasPopulares,
        },
        items: filtradas,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[PublicTesis GET Err]:", err);
    return NextResponse.json(
      { ok: false, error: "Error consultando el repositorio de tesis." },
      { status: 500 }
    );
  }
}
