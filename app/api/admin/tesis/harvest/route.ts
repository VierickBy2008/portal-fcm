import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { verifyAdminToken, ADMIN_COOKIE_NAME } from "@/app/api/admin/auth/route";
import {
  getSupabaseAdminClient,
  isSameOriginRequest,
} from "@/app/utils/serverSecurity";
import {
  harvestCybertesisUnmsm,
  harvestAliciaConcytec,
  harvestOpenAlex,
  harvestOaiPmh,
  upsertMemoryTesis,
  upsertMemoryRecurso,
  type HarvestResult,
} from "@/app/utils/tesisAgentEngine";

export const maxDuration = 60;

const harvestRequestSchema = z.object({
  fuente: z.enum(["cybertesis_unmsm", "alicia_concytec", "openalex", "oai_pmh"]),
  query: z.string().trim().max(160).optional().default("computacion cientifica"),
  limit: z.coerce.number().int().min(1).max(20).default(8),
  onlyPeru: z.boolean().optional().default(true),
  soloTesis: z.boolean().optional().default(false),
  autoApprove: z.boolean().optional().default(true),
  oaiUrl: z.string().trim().max(400).optional(),
  setSpec: z.string().trim().max(120).optional(),
});

/**
 * POST /api/admin/tesis/harvest
 * Cosechador Automático IA (exclusivo para administradores):
 * Consulta APIs académicas reales, enriquece fichas con Gemini y persiste:
 * - Tesis puras -> fcm_tesis (/tesis)
 * - Artículos / Papers / Libros / Datasets -> fcm_otros_recursos (/recursos)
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
      { ok: false, error: "No autorizado. Inicia sesión como Administrador." },
      { status: 401 }
    );
  }

  try {
    const body = await req.json().catch(() => null);
    const parsed = harvestRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || "Parámetros de cosecha inválidos." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    let result: HarvestResult;

    if (d.fuente === "cybertesis_unmsm") {
      result = await harvestCybertesisUnmsm(d.query, d.limit, d.autoApprove);
    } else if (d.fuente === "alicia_concytec") {
      result = await harvestAliciaConcytec(d.query, d.limit, d.autoApprove);
    } else if (d.fuente === "openalex") {
      result = await harvestOpenAlex(d.query, {
        limit: d.limit,
        onlyPeru: d.onlyPeru,
        soloTesis: d.soloTesis,
        autoApprove: d.autoApprove,
      });
    } else {
      if (!d.oaiUrl) {
        return NextResponse.json(
          { ok: false, error: "Debes indicar la URL del endpoint OAI-PMH." },
          { status: 400 }
        );
      }
      result = await harvestOaiPmh(d.oaiUrl, {
        setSpec: d.setSpec,
        limit: d.limit,
        autoApprove: d.autoApprove,
      });
    }

    const supabaseAdmin = getSupabaseAdminClient();
    let tesisGuardadas = 0;
    let tesisDuplicadas = 0;
    let recursosGuardados = 0;
    let recursosDuplicados = 0;
    let persistenceMode: "supabase" | "memory" = "memory";

    if (supabaseAdmin) {
      // Persistir tesis con deduplicación por url_oficial
      let tableMissing = false;
      for (const item of result.tesisCosechadas) {
        const { error } = await supabaseAdmin
          .from("fcm_tesis")
          .upsert(item, { onConflict: "url_oficial", ignoreDuplicates: true });
        if (error) {
          if (error.code === "42P01" || error.message.includes("does not exist")) {
            tableMissing = true;
            break;
          }
          tesisDuplicadas += 1;
        } else {
          tesisGuardadas += 1;
          persistenceMode = "supabase";
        }
      }

      if (tableMissing) {
        for (const item of result.tesisCosechadas) {
          upsertMemoryTesis(item);
          tesisGuardadas += 1;
        }
      }

      // Persistir papers / recursos enrutados en fcm_otros_recursos
      let recTableMissing = false;
      for (const rec of result.recursosEnrutados) {
        const { error } = await supabaseAdmin
          .from("fcm_otros_recursos")
          .upsert(rec, { onConflict: "url_externa", ignoreDuplicates: true });
        if (error) {
          if (error.code === "42P01" || error.message.includes("does not exist")) {
            recTableMissing = true;
            break;
          }
          recursosDuplicados += 1;
        } else {
          recursosGuardados += 1;
          persistenceMode = "supabase";
        }
      }

      if (recTableMissing) {
        for (const rec of result.recursosEnrutados) {
          upsertMemoryRecurso(rec);
          recursosGuardados += 1;
        }
      }
    } else {
      for (const item of result.tesisCosechadas) {
        upsertMemoryTesis(item);
        tesisGuardadas += 1;
      }
      for (const rec of result.recursosEnrutados) {
        upsertMemoryRecurso(rec);
        recursosGuardados += 1;
      }
    }

    return NextResponse.json({
      ok: true,
      fuenteUsada: result.fuenteUsada,
      persistenceMode,
      resumen: {
        tesisEncontradas: result.tesisCosechadas.length,
        tesisGuardadas,
        tesisDuplicadas,
        recursosEnrutados: result.recursosEnrutados.length,
        recursosGuardados,
        recursosDuplicados,
      },
      advertencias: result.advertencias,
      tesisMuestra: result.tesisCosechadas.slice(0, 5),
      recursosMuestra: result.recursosEnrutados.slice(0, 5),
    });
  } catch (err) {
    console.error("[AdminTesis Harvest Err]:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? `Error al consultar la fuente académica: ${err.message}`
            : "Error ejecutando el cosechador automático.",
      },
      { status: 502 }
    );
  }
}
