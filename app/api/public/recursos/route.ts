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

function sanitizePostgrestOrTerm(raw: string): string {
  return raw
    .replace(/[%_\\,()*".:{}]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function sanitizeSqlLikeValue(raw: string): string {
  return raw
    .replace(/[%_*\\"]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

let cachedRecFacets: {
  expiresAt: number;
  totalCatalogo: number;
  instituciones: string[];
} | null = null;
let inFlightRecMeta: Promise<{ totalCatalogo: number; instituciones: string[] } | null> | null = null;

async function computeRecursosMeta(
  supabaseAdmin: NonNullable<ReturnType<typeof getSupabaseAdminClient>>
): Promise<{ totalCatalogo: number; instituciones: string[] } | null> {
  const { count, error: countErr } = await supabaseAdmin
    .from("fcm_otros_recursos")
    .select("id", { count: "exact", head: true })
    .eq("estado", "aprobado");
  if (countErr) return null;

  const totalCatalogo = count || 0;
  const instCounts = new Map<string, number>();
  const maxScan = Math.min(totalCatalogo, 12000);
  const offsets: number[] = [];
  for (let offset = 0; offset < maxScan; offset += 1000) offsets.push(offset);
  for (let i = 0; i < offsets.length; i += 4) {
    const chunk = offsets.slice(i, i + 4);
    const res = await Promise.all(
      chunk.map((offset) =>
        supabaseAdmin
          .from("fcm_otros_recursos")
          .select("institucion")
          .eq("estado", "aprobado")
          .range(offset, offset + 999)
      )
    );
    for (const { data, error } of res) {
      if (error || !Array.isArray(data)) continue;
      for (const row of data as Array<{ institucion?: string }>) {
        if (row.institucion) {
          instCounts.set(row.institucion, (instCounts.get(row.institucion) || 0) + 1);
        }
      }
    }
  }

  const instituciones = Array.from(instCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 100)
    .map(([inst]) => inst);

  cachedRecFacets = { totalCatalogo, instituciones, expiresAt: Date.now() + 120_000 };
  return { totalCatalogo, instituciones };
}

async function getRecursosMeta(
  supabaseAdmin: NonNullable<ReturnType<typeof getSupabaseAdminClient>>
): Promise<{ totalCatalogo: number; instituciones: string[] } | null> {
  if (cachedRecFacets && Date.now() < cachedRecFacets.expiresAt) {
    return {
      totalCatalogo: cachedRecFacets.totalCatalogo,
      instituciones: cachedRecFacets.instituciones,
    };
  }
  if (!inFlightRecMeta) {
    inFlightRecMeta = computeRecursosMeta(supabaseAdmin).finally(() => {
      inFlightRecMeta = null;
    });
  }
  return inFlightRecMeta;
}

/**
 * GET /api/public/recursos
 */
export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  try {
    const rawQ = (sp.get("q") || "").trim().slice(0, 200);
    const categoria = (sp.get("categoria") || "").trim().slice(0, 60);
    const institucion = (sp.get("institucion") || "").trim().slice(0, 140);
    const tema = (sp.get("tema") || "").trim().slice(0, 80);
    const page = Math.max(1, Math.min(500, Math.floor(Number(sp.get("page") || "1") || 1)));
    const pageSize = Math.min(40, Math.max(6, Math.floor(Number(sp.get("pageSize") || "18") || 18)));

    const supabaseAdmin = getSupabaseAdminClient();
    if (supabaseAdmin) {
      const meta = await getRecursosMeta(supabaseAdmin);
      if (meta) {
        let q = supabaseAdmin
          .from("fcm_otros_recursos")
          .select("*", { count: "exact" })
          .eq("estado", "aprobado");

        if (categoria) q = q.eq("categoria", categoria);
        if (institucion) {
          const safeInst = sanitizeSqlLikeValue(institucion);
          if (safeInst) q = q.ilike("institucion", `%${safeInst}%`);
        }
        if (tema) {
          q = q.contains("temas", [tema]);
        }
        if (rawQ) {
          const terms = rawQ
            .split(/\s+/)
            .map(sanitizePostgrestOrTerm)
            .filter((t) => t.length >= 2)
            .slice(0, 5);
          for (const term of terms) {
            q = q.or(
              `titulo.ilike.%${term}%,institucion.ilike.%${term}%,descripcion.ilike.%${term}%`
            );
          }
        }

        const from = (page - 1) * pageSize;
        const to = from + pageSize - 1;
        const { data, count, error } = await q
          .order("anio", { ascending: false })
          .order("created_at", { ascending: false })
          .range(from, to);

        if (!error && Array.isArray(data)) {
          const totalResultados = count ?? data.length;
          const totalPages = Math.max(1, Math.ceil(totalResultados / pageSize));
          return NextResponse.json(
            {
              ok: true,
              sourceMode: "supabase",
              totalCatalogo: meta.totalCatalogo,
              totalResultados,
              page,
              pageSize,
              totalPages,
              facets: { instituciones: meta.instituciones },
              items: data as OtroRecursoItem[],
            },
            { headers: { "Cache-Control": "no-store" } }
          );
        }
      }
    }

    // Fallback memoria
    const todosAprobados = getMemoryRecursos().filter((r) => r.estado === "aprobado");
    const instituciones = Array.from(
      new Set(todosAprobados.map((r) => r.institucion).filter(Boolean))
    ).sort();

    const normQ = normalizeStr(rawQ);
    const normCat = normalizeStr(categoria);
    const normInst = normalizeStr(institucion);
    const normTema = normalizeStr(tema);

    const filtrados = todosAprobados.filter((r) => {
      if (normCat && normalizeStr(r.categoria) !== normCat) return false;
      if (normInst && !normalizeStr(r.institucion).includes(normInst)) return false;
      if (normTema && !(r.temas || []).some((t) => normalizeStr(t).includes(normTema))) return false;
      if (normQ) {
        const hay = normalizeStr(
          [r.titulo, r.institucion, r.descripcion, ...(r.autores || []), ...(r.temas || [])].join(" ")
        );
        if (!hay.includes(normQ)) return false;
      }
      return true;
    });

    const totalResultados = filtrados.length;
    const totalPages = Math.max(1, Math.ceil(totalResultados / pageSize));
    const paged = filtrados.slice((page - 1) * pageSize, page * pageSize);

    return NextResponse.json(
      {
        ok: true,
        sourceMode: "memory",
        totalCatalogo: todosAprobados.length,
        totalResultados,
        page,
        pageSize,
        totalPages,
        facets: { instituciones },
        items: paged,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[PublicRecursos GET Err]:", err);
    return NextResponse.json(
      { ok: false, error: "Error consultando otros recursos académicos." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
