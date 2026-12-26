import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { verifyAdminTokenAsync, ADMIN_COOKIE_NAME } from "@/app/api/admin/auth/route";
import { isSameOriginRequest } from "@/app/utils/serverSecurity";
import { extractThesisMetadataFromUrl } from "@/app/utils/tesisAgentEngine";

const extractSchema = z.object({
  url: z.string().trim().url("Debes ingresar una URL válida.").max(600),
});

/**
 * POST /api/public/tesis/extract
 */
export async function POST(req: NextRequest) {
  try {
    if (!isSameOriginRequest(req)) {
      return NextResponse.json(
        { ok: false, error: "Solicitud rechazada por política same-origin." },
        { status: 403 }
      );
    }

    const body = await req.json().catch(() => null);
    const parsed = extractSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || "URL inválida." },
        { status: 400 }
      );
    }

    const isAdmin = await verifyAdminTokenAsync(req.cookies.get(ADMIN_COOKIE_NAME)?.value);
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
