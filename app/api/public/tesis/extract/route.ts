import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { verifyAdminToken, ADMIN_COOKIE_NAME } from "@/app/api/admin/auth/route";
import { extractThesisMetadataFromUrl } from "@/app/utils/tesisAgentEngine";

const extractSchema = z.object({
  url: z.string().trim().url("Debes ingresar una URL válida.").max(600),
});

/**
 * POST /api/public/tesis/extract
 * Analiza una URL académica oficial con protección anti-SSRF y extrae
 * automáticamente título, autores, asesores, universidad, año, temas y resumen IA
 * para autocompletar el formulario de aporte comunitario.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const parsed = extractSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || "URL inválida." },
        { status: 400 }
      );
    }

    const isAdmin = verifyAdminToken(req.cookies.get(ADMIN_COOKIE_NAME)?.value);
    const result = await extractThesisMetadataFromUrl(parsed.data.url, {
      bypassAllowlist: isAdmin,
    });

    if (!result.ok) {
      return NextResponse.json({ ok: false, error: result.error }, { status: 400 });
    }

    return NextResponse.json({
      ok: true,
      usedAI: result.usedAI,
      draft: result.draft,
    });
  } catch (err) {
    console.error("[PublicTesis Extract Err]:", err);
    return NextResponse.json(
      { ok: false, error: "No se pudo analizar la URL de la tesis." },
      { status: 500 }
    );
  }
}
