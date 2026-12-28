import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";
import { verifyAdminTokenAsync, ADMIN_COOKIE_NAME } from "../auth/route";
import {
  getSupabaseAdminClient,
  isSameOriginRequest,
} from "@/app/utils/serverSecurity";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB máximo
const NO_STORE_HEADERS = { "Cache-Control": "no-store, private" };

const ALLOWED_MIME_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
  "image/avif",
  "application/pdf",
]);

// Lista blanca estricta de carpetas administradas (bloquea sobreescritura en prefijos automáticos)
const ALLOWED_UPLOAD_FOLDERS = new Set([
  "uploads",
  "general",
  "logos",
  "logo",
  "hero",
  "carreras",
  "noticias",
  "docentes",
  "orgullo",
  "transparencia",
  "mallas",
  "tripticos",
  "posters",
  "documentos",
  "repositorio",
  "facultad",
]);

// Prefijos protegidos gestionados por motores automáticos (no borrables por DELETE manual)
const PROTECTED_AUTO_PREFIXES = ["noticias-auto/", "orgullo-auto/"];

/**
 * Valida la firma binaria real (magic bytes) y estructura básica del archivo.
 */
function detectSafeFileType(bytes: Uint8Array): { ext: string; mime: string } | null {
  if (bytes.length < 16) return null;

  // PNG: 89 50 4E 47 0D 0A 1A 0A + longitud IHDR válida
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a &&
    bytes[12] === 0x49 &&
    bytes[13] === 0x48 &&
    bytes[14] === 0x44 &&
    bytes[15] === 0x52
  ) {
    return { ext: "png", mime: "image/png" };
  }

  // JPEG: FF D8 FF (con marcador SOI válido)
  if (
    bytes[0] === 0xff &&
    bytes[1] === 0xd8 &&
    bytes[2] === 0xff &&
    (bytes[3] === 0xe0 || bytes[3] === 0xe1 || bytes[3] === 0xe2 || bytes[3] === 0xdb || bytes[3] === 0xee)
  ) {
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

  // AVIF / ISO BMFF: tamaño de caja ftyp razonable (>=16, <=bytes.length) + ftypavif
  const boxSize = ((bytes[0] << 24) | (bytes[1] << 16) | (bytes[2] << 8) | bytes[3]) >>> 0;
  if (
    boxSize >= 16 &&
    boxSize <= bytes.length &&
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

  // PDF: %PDF-1.x o %PDF-2.x y sin scripts/acciones/incrustaciones activas (decodificando escapes #xx)
  if (
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46 &&
    bytes[4] === 0x2d &&
    (bytes[5] === 0x31 || bytes[5] === 0x32) &&
    bytes[6] === 0x2e
  ) {
    const asciiPreview = Buffer.from(bytes)
      .toString("latin1")
      .replace(/#([0-9a-fA-F]{2})/g, (_, hex: string) =>
        String.fromCharCode(parseInt(hex, 16))
      );
    if (
      /\/(?:JavaScript|JS|Launch|OpenAction|AA|SubmitForm|GoToR|RichMedia|EmbeddedFile)\b/i.test(
        asciiPreview
      )
    ) {
      return null;
    }
    return { ext: "pdf", mime: "application/pdf" };
  }

  return null;
}

function normalizeDeclaredMime(raw: string): string {
  const m = raw.trim().toLowerCase();
  return m === "image/jpg" ? "image/jpeg" : m;
}

export async function POST(req: NextRequest) {
  try {
    if (!isSameOriginRequest(req)) {
      return NextResponse.json(
        { ok: false, error: "Solicitud rechazada por política anti-CSRF." },
        { status: 403, headers: NO_STORE_HEADERS }
      );
    }

    const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
    if (!(await verifyAdminTokenAsync(token))) {
      return NextResponse.json(
        { ok: false, error: "No autorizado. Inicia sesión como Administrador." },
        { status: 401, headers: NO_STORE_HEADERS }
      );
    }

    const supabaseAdmin = getSupabaseAdminClient();
    if (!supabaseAdmin) {
      return NextResponse.json(
        { ok: false, error: "Almacenamiento en la nube no configurado." },
        { status: 503, headers: NO_STORE_HEADERS }
      );
    }

    const contentLength = Number(req.headers.get("content-length") || "0");
    if (Number.isFinite(contentLength) && contentLength > MAX_FILE_SIZE_BYTES + 1024 * 1024) {
      return NextResponse.json(
        { ok: false, error: "El cuerpo multipart supera el límite máximo permitido (5 MB)." },
        { status: 413, headers: NO_STORE_HEADERS }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file");
    const rawFolder = String(formData.get("folder") || "uploads");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { ok: false, error: "Archivo requerido." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    if (file.size <= 0 || file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { ok: false, error: "El archivo supera el límite máximo permitido de 5 MB." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    // Exigir tipo MIME declarado válido (no permitir file.type vacío)
    const declaredMime = normalizeDeclaredMime(file.type || "");
    if (!declaredMime || !ALLOWED_MIME_TYPES.has(declaredMime)) {
      return NextResponse.json(
        { ok: false, error: "Tipo MIME requerido y restringido a PNG, JPG, WEBP, AVIF o PDF." },
        { status: 400, headers: NO_STORE_HEADERS }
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
            "Firma binaria inválida o contenido activo no permitido. Solo PNG, JPG, WEBP, AVIF o PDF limpio.",
        },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    // Exigir consistencia exacta entre el MIME declarado y la firma binaria real
    if (declaredMime !== detected.mime) {
      return NextResponse.json(
        { ok: false, error: "El tipo MIME declarado no coincide con la firma binaria real del archivo." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    // Carpeta estrictamente validada contra lista blanca (sin barras anidadas ni prefijos auto)
    const normalizedFolder = rawFolder
      .trim()
      .toLowerCase()
      .replace(/^\/+|\/+$/g, "")
      .split("/")[0]
      ?.replace(/[^a-z0-9_-]/g, "") || "uploads";

    const safeFolder = ALLOWED_UPLOAD_FOLDERS.has(normalizedFolder) ? normalizedFolder : "uploads";

    const safeBaseName =
      file.name
        .replace(/\.[^/.]+$/, "")
        .replace(/[^a-zA-Z0-9_-]/g, "_")
        .slice(0, 40) || "archivo";

    const uniqueId = crypto.randomUUID().slice(0, 12);
    const safePath = `${safeFolder}/${uniqueId}-${safeBaseName}.${detected.ext}`;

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
        { status: 500, headers: NO_STORE_HEADERS }
      );
    }

    const { data: publicData } = supabaseAdmin.storage
      .from("fcm-assets")
      .getPublicUrl(safePath);

    return NextResponse.json(
      {
        ok: true,
        url: publicData?.publicUrl || "",
        mime: detected.mime,
        size: file.size,
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    console.error("[AdminUpload Exception]:", err);
    return NextResponse.json(
      { ok: false, error: "Error procesando la subida segura del archivo." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    if (!isSameOriginRequest(req)) {
      return NextResponse.json(
        { ok: false, error: "Solicitud rechazada (CSRF)." },
        { status: 403, headers: NO_STORE_HEADERS }
      );
    }

    const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
    if (!(await verifyAdminTokenAsync(token))) {
      return NextResponse.json(
        { ok: false, error: "No autorizado. Se requiere sesión administrativa." },
        { status: 401, headers: NO_STORE_HEADERS }
      );
    }

    const supabaseUrlEnv = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
    if (!supabaseUrlEnv) {
      return NextResponse.json(
        { ok: false, error: "Almacenamiento en la nube no configurado." },
        { status: 503, headers: NO_STORE_HEADERS }
      );
    }

    const expectedOrigin = new URL(supabaseUrlEnv).origin;
    const contentType = (req.headers.get("content-type") || "").toLowerCase();
    if (!contentType.includes("application/json")) {
      return NextResponse.json(
        { ok: false, error: "Content-Type debe ser application/json." },
        { status: 415, headers: NO_STORE_HEADERS }
      );
    }
    const rawDelBody = await req.text();
    if (Buffer.byteLength(rawDelBody, "utf8") > 8 * 1024) {
      return NextResponse.json(
        { ok: false, error: "Cuerpo de solicitud demasiado grande." },
        { status: 413, headers: NO_STORE_HEADERS }
      );
    }
    let body: { url?: unknown } | null = null;
    try {
      body = JSON.parse(rawDelBody) as { url?: unknown };
    } catch {
      body = null;
    }
    const rawUrl = typeof body?.url === "string" ? body.url.trim() : "";
    if (!rawUrl || rawUrl.length > 2048) {
      return NextResponse.json(
        { ok: false, error: "URL de archivo requerida." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    // Parseo estricto de URL y verificación de origen exacto contra NEXT_PUBLIC_SUPABASE_URL
    let parsedUrl: URL;
    try {
      parsedUrl = new URL(rawUrl);
    } catch {
      return NextResponse.json(
        { ok: false, error: "URL inválida." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    if (parsedUrl.protocol !== "https:" || parsedUrl.origin !== expectedOrigin) {
      return NextResponse.json(
        { ok: false, error: "La URL no pertenece al origen oficial de Supabase Storage." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const bucketMarker = "/storage/v1/object/public/fcm-assets/";
    if (!parsedUrl.pathname.startsWith(bucketMarker)) {
      return NextResponse.json({ ok: true, deletedFromBucket: false }, { headers: NO_STORE_HEADERS });
    }

    const rawObjectPath = parsedUrl.pathname.slice(bucketMarker.length);
    let objectPath = "";
    try {
      objectPath = decodeURIComponent(rawObjectPath).replace(/^\/+/, "");
    } catch {
      return NextResponse.json(
        { ok: false, error: "Ruta de almacenamiento inválida." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    // Rechazar doble codificación (%2e/%2f), traversal, barras repetidas o caracteres de control
    if (
      !objectPath ||
      objectPath.includes("..") ||
      objectPath.includes("\\") ||
      objectPath.includes("//") ||
      /%[0-9a-f]{2}/i.test(objectPath) ||
      /[\u0000-\u001F\u007F#?]/.test(objectPath) ||
      !/^[a-zA-Z0-9/_.-]{1,180}$/.test(objectPath)
    ) {
      return NextResponse.json(
        { ok: false, error: "Ruta de almacenamiento no permitida." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    // Bloquear eliminación de prefijos automáticos o fuera de carpetas administradas
    if (PROTECTED_AUTO_PREFIXES.some((p) => objectPath.startsWith(p))) {
      return NextResponse.json(
        { ok: false, error: "No está permitido eliminar objetos gestionados por motores automáticos." },
        { status: 403, headers: NO_STORE_HEADERS }
      );
    }

    const topFolder = objectPath.split("/")[0]?.toLowerCase() || "";
    if (!ALLOWED_UPLOAD_FOLDERS.has(topFolder)) {
      return NextResponse.json(
        { ok: false, error: "Prefijo de almacenamiento fuera del alcance administrado." },
        { status: 403, headers: NO_STORE_HEADERS }
      );
    }

    const supabaseAdmin = getSupabaseAdminClient();
    if (!supabaseAdmin) {
      return NextResponse.json(
        { ok: false, error: "Almacenamiento en la nube no configurado." },
        { status: 503, headers: NO_STORE_HEADERS }
      );
    }

    const { error } = await supabaseAdmin.storage
      .from("fcm-assets")
      .remove([objectPath]);

    if (error) {
      console.error("[AdminUpload Delete Err]:", error.message);
      return NextResponse.json(
        { ok: false, error: "No se pudo eliminar el archivo de Supabase Storage." },
        { status: 500, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      { ok: true, deletedFromBucket: true, path: objectPath },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    console.error("[AdminUpload Delete Exception]:", err);
    return NextResponse.json(
      { ok: false, error: "Error procesando la eliminación del archivo." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
