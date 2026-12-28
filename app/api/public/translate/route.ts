import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  checkDailyAiBudget,
  checkDistributedRateLimit,
  getTrustedClientIp,
  hasJsonContentType,
  isSameOriginRequest,
  readJsonWithSizeLimit,
} from "@/app/utils/serverSecurity";
import {
  ALLOWED_TARGET_LOCALES,
  sanitizeTranslationInput,
  translateTextsServer,
} from "@/app/utils/translateServerService";

const translateRequestSchema = z.object({
  targetLocale: z.enum(ALLOWED_TARGET_LOCALES),
  texts: z.array(z.string().trim().min(1).max(600)).min(1).max(40),
});

export async function POST(req: NextRequest) {
  try {
    if (!isSameOriginRequest(req)) {
      return NextResponse.json(
        { ok: false, error: "Solicitud rechazada por política same-origin." },
        { status: 403, headers: { "Cache-Control": "no-store" } }
      );
    }

    if (!hasJsonContentType(req)) {
      return NextResponse.json(
        { ok: false, error: "Content-Type debe ser application/json." },
        { status: 415, headers: { "Cache-Control": "no-store" } }
      );
    }

    const ip = getTrustedClientIp(req);
    const rl = await checkDistributedRateLimit(`translate:${ip}`, 80, 60);
    if (!rl.allowed) {
      return NextResponse.json(
        { ok: false, error: "Demasiadas solicitudes de traducción. Intenta en un minuto." },
        { status: 429, headers: { "Cache-Control": "no-store" } }
      );
    }

    const dailyCap = Number(process.env.AI_DAILY_TRANSLATE_CHUNKS_LIMIT) || 1500;
    const budget = await checkDailyAiBudget("translate_chunks", dailyCap);
    if (!budget.allowed) {
      return NextResponse.json(
        { ok: false, error: "Presupuesto diario de traducción agotado temporalmente." },
        { status: 429, headers: { "Cache-Control": "no-store" } }
      );
    }

    const bodyRes = await readJsonWithSizeLimit(req, 32 * 1024);
    if (!bodyRes.ok) {
      return NextResponse.json(
        { ok: false, error: bodyRes.error },
        { status: bodyRes.status, headers: { "Cache-Control": "no-store" } }
      );
    }
    const parsed = translateRequestSchema.safeParse(bodyRes.data);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Parámetros de traducción inválidos." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const { targetLocale } = parsed.data;
    const inputs = parsed.data.texts.map(sanitizeTranslationInput);
    const totalChars = inputs.reduce((acc, s) => acc + s.length, 0);
    if (totalChars > 12000) {
      return NextResponse.json(
        { ok: false, error: "El lote de texto supera el límite permitido." },
        { status: 413, headers: { "Cache-Control": "no-store" } }
      );
    }

    const result = await translateTextsServer(targetLocale, inputs);

    return NextResponse.json(
      {
        ok: true,
        targetLocale,
        translations: result.translations,
        okMask: result.okMask,
        cachedCount: result.cachedCount,
        translatedCount: result.translatedCount,
        engineAvailable: result.engineAvailable,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": result.okMask.every(Boolean)
            ? "private, max-age=3600"
            : "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Error en POST /api/public/translate:", error);
    return NextResponse.json(
      { ok: false, error: "Error interno del servidor." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
