import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import type { OtroRecursoItem } from "@/app/types/portal";
import { getSupabaseAdminClient, isSameOriginRequest } from "@/app/utils/serverSecurity";
import { parseSafePublicResourceUrl } from "@/app/api/public/submit/route";

function cleanText(str: string, maxLen = 500): string {
  return str.replace(/<[^>]*>?/gm, "").trim().slice(0, maxLen);
}

const submitRecursoSchema = z.object({
  titulo: z.string().trim().min(3, "El título es obligatorio.").max(240),
  categoria: z
    .enum(["Artículo", "Libro", "Dataset", "Software / Código", "Guía / Manual"])
    .default("Artículo"),
  autores: z.array(z.string().trim().max(120)).max(8).optional().default([]),
  institucion: z.string().trim().max(140).optional().default("Comunidad Universitaria"),
  anio: z.coerce.number().int().min(1950).max(2035).default(new Date().getFullYear()),
  temas: z.array(z.string().trim().max(45)).max(8).optional().default([]),
  descripcion: z.string().trim().min(8, "Agrega una breve descripción.").max(600),
  url_externa: z.string().trim().url("URL inválida.").max(600),
  aportado_por: z.string().trim().max(80).optional().default("Comunidad Universitaria"),
  bot_trap: z.string().optional(),
});

/**
 * POST /api/public/recursos/submit
 * Fail-closed: nunca simula éxito en memoria si Supabase falla o no está disponible.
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

    const parsed = submitRecursoSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || "Datos inválidos." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const titulo = cleanText(d.titulo, 240);
    const descripcion = cleanText(d.descripcion, 600);
    if (titulo.length < 3 || descripcion.length < 8) {
      return NextResponse.json({ ok: false, error: "Título o descripción inválidos." }, { status: 400 });
    }

    const safeUrl = parseSafePublicResourceUrl(d.url_externa);
    if (!safeUrl) {
      return NextResponse.json(
        { ok: false, error: "El enlace debe ser HTTPS público y no apuntar a archivos ejecutables." },
        { status: 400 }
      );
    }

    const nuevoRecurso: OtroRecursoItem = {
      id: `rec-com-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      titulo,
      categoria: d.categoria,
      autores: d.autores.map((a) => cleanText(a, 120)).filter(Boolean),
      institucion: cleanText(d.institucion, 140) || "Comunidad Universitaria",
      anio: d.anio,
      temas: d.temas.map((t) => cleanText(t, 45)).filter(Boolean),
      descripcion,
      url_externa: safeUrl,
      fuente: "comunidad",
      estado: "pendiente",
      aportado_por: cleanText(d.aportado_por, 80) || "Comunidad Universitaria",
      created_at: new Date().toISOString(),
    };

    const { error } = await supabaseAdmin.from("fcm_otros_recursos").insert(nuevoRecurso);
    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { ok: false, error: "Este recurso ya fue registrado anteriormente." },
          { status: 409 }
        );
      }
      console.error("[PublicRecursos Submit DB Err]:", error.message);
      return NextResponse.json(
        { ok: false, error: "No se pudo persistir el recurso en este momento." },
        { status: 503 }
      );
    }

    return NextResponse.json({
      ok: true,
      mensaje: "Recurso enviado a moderación administrativa. Gracias por aportar a MATHUB.",
      item: nuevoRecurso,
    });
  } catch (err) {
    console.error("[PublicRecursos Submit Err]:", err);
    return NextResponse.json(
      { ok: false, error: "No se pudo registrar el recurso." },
      { status: 500 }
    );
  }
}
