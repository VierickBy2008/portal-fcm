import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import type { TesisItem } from "@/app/types/portal";
import { getSupabaseAdminClient, isSameOriginRequest } from "@/app/utils/serverSecurity";
import {
  assertSafeAcademicUrl,
  enrichTesisMetadataWithAI,
} from "@/app/utils/tesisAgentEngine";

function cleanText(str: string, maxLen = 500): string {
  return str.replace(/<[^>]*>?/gm, "").trim().slice(0, maxLen);
}

const submitTesisSchema = z.object({
  titulo: z.string().trim().min(5, "El título debe tener al menos 5 caracteres.").max(300),
  autores: z.array(z.string().trim().min(2).max(120)).min(1, "Ingresa al menos un autor.").max(8),
  asesores: z.array(z.string().trim().max(120)).max(5).optional().default([]),
  universidad: z.string().trim().min(2, "Indica la universidad.").max(140),
  facultad_escuela: z.string().trim().max(140).optional().default(""),
  grado: z
    .enum(["Bachiller", "Título Profesional", "Maestría", "Doctorado", "Otro"])
    .default("Título Profesional"),
  anio: z.coerce.number().int().min(1950).max(2035),
  area_conocimiento: z.string().trim().max(80).optional().default(""),
  temas: z.array(z.string().trim().min(2).max(45)).max(8).optional().default([]),
  resumen_original: z.string().trim().max(2000).optional().default(""),
  resumen_ia: z.string().trim().max(450).optional().default(""),
  url_oficial: z.string().trim().url("URL oficial inválida.").max(600),
  doi_o_handle: z.string().trim().max(140).optional().default(""),
  aportado_por: z.string().trim().max(80).optional().default("Comunidad Universitaria"),
  bot_trap: z.string().optional(),
});

/**
 * POST /api/public/tesis/submit
 * Fail-closed: nunca simula éxito en memoria si Supabase no está disponible o falla.
 */
export async function POST(req: NextRequest) {
  try {
    if (!isSameOriginRequest(req)) {
      return NextResponse.json(
        { ok: false, error: "Solicitud rechazada por política same-origin." },
        { status: 403 }
      );
    }

    const supabaseAdmin = getSupabaseAdminClient();
    if (!supabaseAdmin) {
      return NextResponse.json(
        { ok: false, error: "Servicio de repositorio temporalmente no disponible." },
        { status: 503 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ ok: false, error: "Payload inválido." }, { status: 400 });
    }

    if (body.bot_trap && String(body.bot_trap).trim() !== "") {
      return NextResponse.json({ ok: true, simulated: true });
    }

    const parsed = submitTesisSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || "Datos de tesis inválidos." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const titulo = cleanText(d.titulo, 300);
    const universidad = cleanText(d.universidad, 140);
    if (titulo.length < 5 || universidad.length < 2) {
      return NextResponse.json({ ok: false, error: "Título o universidad inválidos." }, { status: 400 });
    }

    const safeUrl = await assertSafeAcademicUrl(d.url_oficial, {
      requireAcademicAllowlist: true,
    });
    if (!safeUrl.ok) {
      return NextResponse.json({ ok: false, error: safeUrl.error }, { status: 400 });
    }

    const resumenOriginal = cleanText(d.resumen_original, 2000);
    const temasClean = d.temas.map((t) => cleanText(t, 45)).filter(Boolean);

    let resumenIa = cleanText(d.resumen_ia, 450);
    let areaConocimiento = cleanText(d.area_conocimiento, 80);
    let temasFinal = temasClean;

    if (!resumenIa || !areaConocimiento || temasFinal.length === 0) {
      const enriched = await enrichTesisMetadataWithAI({
        titulo,
        resumen_original: resumenOriginal,
        temas_existentes: temasClean,
        universidad,
        grado_actual: d.grado,
      });
      if (!resumenIa) resumenIa = enriched.resumen_ia;
      if (!areaConocimiento) areaConocimiento = enriched.area_conocimiento;
      if (temasFinal.length === 0) temasFinal = enriched.temas;
    }

    const nuevaTesis: TesisItem = {
      id: `tes-com-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      titulo,
      autores: d.autores.map((a) => cleanText(a, 120)).filter(Boolean),
      asesores: d.asesores.map((a) => cleanText(a, 120)).filter(Boolean),
      universidad,
      facultad_escuela: cleanText(d.facultad_escuela, 140),
      grado: d.grado,
      anio: d.anio,
      area_conocimiento: areaConocimiento || "Ciencias Exactas e Ingeniería",
      temas: temasFinal.slice(0, 6),
      resumen_original: resumenOriginal,
      resumen_ia: resumenIa,
      url_oficial: safeUrl.url.toString(),
      doi_o_handle: cleanText(d.doi_o_handle, 140),
      fuente: "comunidad",
      estado: "pendiente",
      aportado_por: cleanText(d.aportado_por, 80) || "Comunidad Universitaria",
      created_at: new Date().toISOString(),
    };

    const { error } = await supabaseAdmin.from("fcm_tesis").insert(nuevaTesis);
    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { ok: false, error: "Esta tesis ya se encuentra registrada en el repositorio." },
          { status: 409 }
        );
      }
      console.error("[PublicTesis Submit DB Err]:", error.message);
      return NextResponse.json(
        { ok: false, error: "No se pudo persistir la sugerencia de tesis en este momento." },
        { status: 503 }
      );
    }

    return NextResponse.json({
      ok: true,
      mensaje:
        "Tesis enviada a la cola de moderación. Aparecerá en el catálogo en cuanto sea aprobada.",
      item: nuevaTesis,
    });
  } catch (err) {
    console.error("[PublicTesis Submit Err]:", err);
    return NextResponse.json(
      { ok: false, error: "No se pudo registrar la sugerencia de tesis." },
      { status: 500 }
    );
  }
}
