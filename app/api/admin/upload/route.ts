import { NextRequest, NextResponse } from "next/server";
import { verifyAdminToken, ADMIN_COOKIE_NAME } from "../auth/route";
import {
  getSupabaseAdminClient,
  isSameOriginRequest,
} from "@/app/utils/serverSecurity";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB máximo

const ALLOWED_MIME_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/avif",
  "application/pdf",
]);

/**
 * Valida la firma binaria real (magic bytes) del archivo subido para impedir
 * que un atacante suba HTML, SVG o ejecutables renombrados como .png o .pdf.
 */
function detectSafeFileType(bytes: Uint8Array): { ext: string; mime: string } | null {
  if (bytes.length < 12) return null;

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return { ext: "png", mime: "image/png" };
  }

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { ext: "jpg", mime: "image/jpeg" };
  }

  // WEBP: RIFF....WEBP
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return { ext: "webp", mime: "image/webp" };
  }

  // AVIF / ISO BMFF: ....ftypavif
  if (
    bytes[4] === 0x66 &&
    bytes[5] === 0x74 &&
    bytes[6] === 0x79 &&
    bytes[7] === 0x70 &&
    bytes[8] === 0x61 &&
    bytes[9] === 0x76 &&
    bytes[10] === 0x69 &&
    bytes[11] === 0x66
  ) {
    return { ext: "avif", mime: "image/avif" };
  }

  // PDF: %PDF- (25 50 44 46 2D)
  if (
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46 &&
    bytes[4] === 0x2d
  ) {
    return { ext: "pdf", mime: "application/pdf" };
  }

  return null;
}

export async function POST(req: NextRequest) {
  try {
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

    const supabaseAdmin = getSupabaseAdminClient();
    if (!supabaseAdmin) {
      return NextResponse.json(
        { ok: false, error: "Almacenamiento en la nube no configurado." },
        { status: 503 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file");
    const rawFolder = String(formData.get("folder") || "uploads");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { ok: false, error: "Archivo requerido." },
        { status: 400 }
      );
    }

    if (file.size <= 0 || file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { ok: false, error: "El archivo supera el límite máximo permitido de 5 MB." },
        { status: 400 }
      );
    }

    if (file.type && !ALLOWED_MIME_TYPES.has(file.type)) {
      return NextResponse.json(
        { ok: false, error: "Tipo MIME no permitido. Solo PNG, JPG, WEBP, AVIF o PDF." },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const bytes = new Uint8Array(arrayBuffer);
    const detected = detectSafeFileType(bytes);

    if (!detected) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Firma binaria inválida. El archivo no corresponde a una imagen (PNG/JPG/WEBP/AVIF) ni PDF legítimo.",
        },
        { status: 400 }
      );
    }

    // Sanitizar carpeta y nombre sin permitir path traversal (../)
    const safeFolder =
      rawFolder
        .replace(/\.\./g, "")
        .replace(/[^a-zA-Z0-9/_-]/g, "_")
        .replace(/^\/+|\/+$/g, "")
        .slice(0, 60) || "uploads";

    const safeBaseName = file.name
      .replace(/\.[^/.]+$/, "")
      .replace(/[^a-zA-Z0-9_-]/g, "_")
      .slice(0, 50) || "archivo";

    const safePath = `${safeFolder}/${Date.now()}-${safeBaseName}.${detected.ext}`;

    const { data, error } = await supabaseAdmin.storage
      .from("fcm-assets")
      .upload(safePath, Buffer.from(bytes), {
        contentType: detected.mime,
        upsert: false,
      });

    if (error || !data) {
      console.error("[AdminUpload Storage Err]:", error?.message);
      return NextResponse.json(
        { ok: false, error: "No se pudo subir el archivo a Supabase Storage." },
        { status: 500 }
      );
    }

    const { data: publicData } = supabaseAdmin.storage
      .from("fcm-assets")
      .getPublicUrl(safePath);

    return NextResponse.json({
      ok: true,
      url: publicData?.publicUrl || "",
      mime: detected.mime,
      size: file.size,
    });
  } catch (err) {
    console.error("[AdminUpload Exception]:", err);
    return NextResponse.json(
      { ok: false, error: "Error procesando la subida segura del archivo." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    if (!isSameOriginRequest(req)) {
      return NextResponse.json(
        { ok: false, error: "Solicitud rechazada (CSRF)." },
        { status: 403 }
      );
    }

    const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
    if (!verifyAdminToken(token)) {
      return NextResponse.json(
        { ok: false, error: "No autorizado. Se requiere sesión administrativa." },
        { status: 401 }
      );
    }

    const body = (await req.json().catch(() => null)) as { url?: unknown } | null;
    const rawUrl = typeof body?.url === "string" ? body.url.trim() : "";
    if (!rawUrl) {
      return NextResponse.json(
        { ok: false, error: "URL de archivo requerida." },
        { status: 400 }
      );
    }

    const bucketMarker = "/storage/v1/object/public/fcm-assets/";
    const markerIndex = rawUrl.indexOf(bucketMarker);
    if (markerIndex === -1) {
      return NextResponse.json({ ok: true, deletedFromBucket: false });
    }

    const rawObjectPath = rawUrl.slice(markerIndex + bucketMarker.length).split("?")[0];
    let objectPath = "";
    try {
      objectPath = decodeURIComponent(rawObjectPath).replace(/^\/+/, "");
    } catch {
      return NextResponse.json(
        { ok: false, error: "Ruta de almacenamiento inválida." },
        { status: 400 }
      );
    }

    if (!objectPath || objectPath.includes("..") || objectPath.includes("\\")) {
      return NextResponse.json(
        { ok: false, error: "Ruta de almacenamiento no permitida." },
        { status: 400 }
      );
    }

    const supabaseAdmin = getSupabaseAdminClient();
    if (!supabaseAdmin) {
      return NextResponse.json(
        { ok: false, error: "Almacenamiento en la nube no configurado." },
        { status: 503 }
      );
    }

    const { error } = await supabaseAdmin.storage
      .from("fcm-assets")
      .remove([objectPath]);

    if (error) {
      console.error("[AdminUpload Delete Err]:", error.message);
      return NextResponse.json(
        { ok: false, error: "No se pudo eliminar el archivo de Supabase Storage." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, deletedFromBucket: true, path: objectPath });
  } catch (err) {
    console.error("[AdminUpload Delete Exception]:", err);
    return NextResponse.json(
      { ok: false, error: "Error procesando la eliminación del archivo." },
      { status: 500 }
    );
  }
}
