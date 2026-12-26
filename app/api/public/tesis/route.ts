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

// Sanitización estricta para cláusulas .or(...) de PostgREST (bloquea %, _, \, *, ", ., :, {, }, comas y paréntesis)
function sanitizePostgrestOrTerm(raw: string): string {
  return raw
    .replace(/[%_\\,()*".:{}]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Para filtros standalone .ilike(col, pattern): elimina comodines SQL/PostgREST (%, _, *, \)
function sanitizeSqlLikeValue(raw: string): string {
  return raw
    .replace(/[%_*\\"]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function parseOptionalYear(raw: string | null): number | undefined {
  if (!raw) return undefined;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 1900 || n > 2100) return undefined;
  return n;
}

interface TesisFacets {
  universidades: string[];
  areas: string[];
  temasPopulares: Array<{ nombre: string; total: number }>;
}

let cachedFacets: { expiresAt: number; totalCatalogo: number; facets: TesisFacets } | null = null;
let inFlightFacetsPromise: Promise<{ totalCatalogo: number; facets: TesisFacets } | null> | null = null;

// Caché acotada para consultas aiMode (evita gastar cuota Gemini ante búsquedas repetidas)
const aiQueryCache = new Map<string, { expiresAt: number; result: NaturalSearchInterpretation }>();
const MAX_AI_QUERY_CACHE = 120;

async function getCachedAiInterpretation(rawQ: string): Promise<NaturalSearchInterpretation> {
  const key = normalizeStr(rawQ);
  const now = Date.now();
  const hit = aiQueryCache.get(key);
  if (hit && now < hit.expiresAt) return hit.result;

  const result = await interpretNaturalSearchQuery(rawQ);
  if (aiQueryCache.size >= MAX_AI_QUERY_CACHE) {
    const oldest = aiQueryCache.keys().next().value;
    if (oldest) aiQueryCache.delete(oldest);
  }
  aiQueryCache.set(key, { expiresAt: now + 300_000, result });
  return result;
}

async function computeSupabaseFacetsAndTotal(
  supabaseAdmin: NonNullable<ReturnType<typeof getSupabaseAdminClient>>
): Promise<{ totalCatalogo: number; facets: TesisFacets } | null> {
  const { count, error: countErr } = await supabaseAdmin
    .from("fcm_tesis")
    .select("id", { count: "exact", head: true })
    .eq("estado", "aprobado");

  if (countErr) return null;
  const totalCatalogo = count || 0;

  const uniCounts = new Map<string, number>();
  const areaCounts = new Map<string, number>();
  const temaCounts = new Map<string, number>();

  const maxScan = Math.min(totalCatalogo, 80000);
  const batchSize = 1000;
  const offsets: number[] = [];
  for (let offset = 0; offset < maxScan; offset += batchSize) {
    offsets.push(offset);
  }

  for (let i = 0; i < offsets.length; i += 10) {
    const chunkOffsets = offsets.slice(i, i + 10);
    const results = await Promise.all(
      chunkOffsets.map((offset) =>
        supabaseAdmin
          .from("fcm_tesis")
          .select("universidad,area_conocimiento,temas")
          .eq("estado", "aprobado")
          .range(offset, offset + batchSize - 1)
      )
    );
    for (const { data, error } of results) {
      if (error || !Array.isArray(data)) continue;
      for (const row of data as Array<{
        universidad?: string;
        area_conocimiento?: string;
        temas?: string[];
      }>) {
        if (row.universidad) {
          uniCounts.set(row.universidad, (uniCounts.get(row.universidad) || 0) + 1);
        }
        if (row.area_conocimiento) {
          areaCounts.set(row.area_conocimiento, (areaCounts.get(row.area_conocimiento) || 0) + 1);
        }
        for (const tg of row.temas || []) {
          if (tg && tg.length >= 3) {
            temaCounts.set(tg, (temaCounts.get(tg) || 0) + 1);
          }
        }
      }
    }
  }

  const universidades = Array.from(uniCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 200)
    .map(([u]) => u);

  const areas = Array.from(areaCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([a]) => a);

  const temasPopulares = Array.from(temaCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 24)
    .map(([nombre, total]) => ({ nombre, total }));

  const result = {
    totalCatalogo,
    facets: { universidades, areas, temasPopulares },
  };
  cachedFacets = { ...result, expiresAt: Date.now() + 600_000 };
  return result;
}

async function getSupabaseFacetsAndTotal(
  supabaseAdmin: NonNullable<ReturnType<typeof getSupabaseAdminClient>>
): Promise<{ totalCatalogo: number; facets: TesisFacets } | null> {
  if (cachedFacets && Date.now() < cachedFacets.expiresAt) {
    return {
      totalCatalogo: cachedFacets.totalCatalogo,
      facets: cachedFacets.facets,
    };
  }
  // Single-flight deduplication: evita amplificación concurrente cuando expira la caché
  if (!inFlightFacetsPromise) {
    inFlightFacetsPromise = computeSupabaseFacetsAndTotal(supabaseAdmin).finally(() => {
      inFlightFacetsPromise = null;
    });
  }
  return inFlightFacetsPromise;
}

/**
 * GET /api/public/tesis
 */
export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  try {
    const rawQ = (sp.get("q") || "").trim().slice(0, 300);
    const aiMode = sp.get("aiMode") === "true";
    let universidad = (sp.get("universidad") || "").trim().slice(0, 140);
    let area = (sp.get("area") || "").trim().slice(0, 120);
    const tema = (sp.get("tema") || "").trim().slice(0, 80);
    const autor = (sp.get("autor") || "").trim().slice(0, 120);
    const asesor = (sp.get("asesor") || "").trim().slice(0, 120);
    let grado = (sp.get("grado") || "").trim().slice(0, 40);
    let anioMin = parseOptionalYear(sp.get("anioMin"));
    let anioMax = parseOptionalYear(sp.get("anioMax"));
    const page = Math.max(1, Math.min(500, Math.floor(Number(sp.get("page") || "1") || 1)));
    const pageSize = Math.min(40, Math.max(6, Math.floor(Number(sp.get("pageSize") || "20") || 20)));

    let aiInterpretation: NaturalSearchInterpretation | null = null;
    let searchTerms: string[] = [];

    if (aiMode && rawQ.length >= 3) {
      aiInterpretation = await getCachedAiInterpretation(rawQ);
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
      if (!anioMin && aiInterpretation.anioMin && Number.isInteger(aiInterpretation.anioMin)) {
        anioMin = aiInterpretation.anioMin;
      }
      if (!anioMax && aiInterpretation.anioMax && Number.isInteger(aiInterpretation.anioMax)) {
        anioMax = aiInterpretation.anioMax;
      }
    } else if (rawQ) {
      searchTerms = rawQ
        .split(/\s+/)
        .map((w) => w.trim())
        .filter((w) => w.length >= 2)
        .slice(0, 6);
    }

    const supabaseAdmin = getSupabaseAdminClient();
    if (supabaseAdmin) {
      const metaInfo = await getSupabaseFacetsAndTotal(supabaseAdmin);
      if (metaInfo) {
        const cleanTerms = searchTerms.map(sanitizePostgrestOrTerm).filter((t) => t.length >= 2);
        const buildFilteredQuery = (selectCols: string, withCount = false) => {
          let q = supabaseAdmin
            .from("fcm_tesis")
            .select(selectCols, withCount ? { count: "exact" } : undefined)
            .eq("estado", "aprobado");

          if (universidad) {
            const safeUni = sanitizeSqlLikeValue(universidad);
            if (safeUni) q = q.ilike("universidad", `%${safeUni}%`);
          }
          if (area) {
            const safeArea = sanitizeSqlLikeValue(area);
            if (safeArea) q = q.ilike("area_conocimiento", `%${safeArea}%`);
          }
          if (grado) {
            q = q.eq("grado", grado);
          }
          if (anioMin !== undefined) {
            q = q.gte("anio", anioMin);
          }
          if (anioMax !== undefined) {
            q = q.lte("anio", anioMax);
          }
          if (tema) {
            q = q.contains("temas", [tema]);
          }
          if (cleanTerms.length > 0) {
            if (aiMode) {
              const clauses = cleanTerms.flatMap((term) => [
                `titulo.ilike.%${term}%`,
                `facultad_escuela.ilike.%${term}%`,
                `area_conocimiento.ilike.%${term}%`,
                `resumen_ia.ilike.%${term}%`,
                `resumen_original.ilike.%${term}%`,
              ]);
              q = q.or(clauses.join(","));
            } else {
              for (const term of cleanTerms) {
                q = q.or(
                  [
                    `titulo.ilike.%${term}%`,
                    `universidad.ilike.%${term}%`,
                    `facultad_escuela.ilike.%${term}%`,
                    `area_conocimiento.ilike.%${term}%`,
                    `resumen_ia.ilike.%${term}%`,
                    `resumen_original.ilike.%${term}%`,
                  ].join(",")
                );
              }
            }
          }
          return q;
        };

        const from = (page - 1) * pageSize;
        const to = from + pageSize - 1;

        // Filtro por autor o asesor acotado a 15,000 filas máximo por petición para prevenir DoS
        if (autor || asesor) {
          const normAutor = normalizeStr(autor);
          const normAsesor = normalizeStr(asesor);
          const matchingIds: string[] = [];
          const batchSize = 1000;
          const MAX_AUTHOR_SCAN_ROWS = 15000;
          for (let offset = 0; offset < MAX_AUTHOR_SCAN_ROWS; offset += batchSize) {
            const { data: batch, error: bErr } = await buildFilteredQuery("id,autores,asesores")
              .order("anio", { ascending: false })
              .order("created_at", { ascending: false })
              .range(offset, offset + batchSize - 1);
            if (bErr || !Array.isArray(batch) || batch.length === 0) break;
            for (const row of batch as unknown as Array<{
              id: string;
              autores?: string[];
              asesores?: string[];
            }>) {
              if (
                normAutor &&
                !(row.autores || []).some((a) => normalizeStr(a).includes(normAutor))
              ) {
                continue;
              }
              if (
                normAsesor &&
                !(row.asesores || []).some((a) => normalizeStr(a).includes(normAsesor))
              ) {
                continue;
              }
              matchingIds.push(row.id);
            }
            if (batch.length < batchSize) break;
          }

          const totalResultados = matchingIds.length;
          const totalPages = Math.max(1, Math.ceil(totalResultados / pageSize));
          const pageIds = matchingIds.slice(from, to + 1);
          let items: TesisItem[] = [];
          if (pageIds.length > 0) {
            const { data: fullRows } = await supabaseAdmin
              .from("fcm_tesis")
              .select("*")
              .eq("estado", "aprobado")
              .in("id", pageIds);
            const rowMap = new Map(
              ((fullRows || []) as TesisItem[]).map((r) => [r.id, r])
            );
            items = pageIds
              .map((id) => rowMap.get(id))
              .filter((x): x is TesisItem => Boolean(x));
          }

          return NextResponse.json(
            {
              ok: true,
              sourceMode: "supabase",
              totalCatalogo: metaInfo.totalCatalogo,
              totalResultados,
              page,
              pageSize,
              totalPages,
              aiInterpretation,
              facets: metaInfo.facets,
              items,
            },
            { headers: { "Cache-Control": "no-store" } }
          );
        }

        const { data, count, error } = await buildFilteredQuery("*", true)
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
              totalCatalogo: metaInfo.totalCatalogo,
              totalResultados,
              page,
              pageSize,
              totalPages,
              aiInterpretation,
              facets: metaInfo.facets,
              items: data as unknown as TesisItem[],
            },
            { headers: { "Cache-Control": "no-store" } }
          );
        }
      }
    }

    // Fallback en memoria (solo si Supabase no está configurado)
    const todasAprobadas = getMemoryTesis().filter((t) => t.estado === "aprobado");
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
      if (anioMin !== undefined && t.anio < anioMin) return false;
      if (anioMax !== undefined && t.anio > anioMax) return false;
      if (normTema && !(t.temas || []).some((tg) => normalizeStr(tg).includes(normTema))) return false;
      if (normAutor && !(t.autores || []).some((a) => normalizeStr(a).includes(normAutor))) return false;
      if (normAsesor && !(t.asesores || []).some((a) => normalizeStr(a).includes(normAsesor))) return false;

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
        if (aiMode) {
          if (!normTerms.some((term) => haystack.includes(term))) return false;
        } else {
          if (!normTerms.every((term) => haystack.includes(term))) return false;
        }
      }
      return true;
    });

    const totalResultados = filtradas.length;
    const totalPages = Math.max(1, Math.ceil(totalResultados / pageSize));
    const paged = filtradas.slice((page - 1) * pageSize, page * pageSize);

    return NextResponse.json(
      {
        ok: true,
        sourceMode: "memory",
        totalCatalogo: todasAprobadas.length,
        totalResultados,
        page,
        pageSize,
        totalPages,
        aiInterpretation,
        facets: {
          universidades,
          areas,
          temasPopulares,
        },
        items: paged,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[PublicTesis GET Err]:", err);
    return NextResponse.json(
      { ok: false, error: "Error consultando el repositorio de tesis." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
