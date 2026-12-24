import crypto from "crypto";
import { z } from "zod";
import type { OrgulloItem } from "@/app/types/portal";
import { ORGULLO_INICIAL } from "@/app/data/portalInitialData";
import { getSupabaseAdminClient } from "@/app/utils/serverSecurity";

export interface RawRssNewsItem {
  guid: string;
  titulo: string;
  link: string;
  pubDate: string;
  anio: string;
  fuente: string;
  snippet: string;
}

export interface OrgulloAutoRunResult {
  nuevosPublicados: OrgulloItem[];
  totalCandidatosRss: number;
  totalFiltradosLogro: number;
  duplicadosOmitidos: number;
  modoCuracion: "gemini" | "heuristico";
  ejecutadoEn: string;
  advertencias: string[];
}

export interface OrgulloAutoCycleResponse {
  ok: boolean;
  skipped?: boolean;
  persistenceMode?: "column" | "storage_fallback";
  resumen?: {
    nuevosPublicados: number;
    imagenesActualizadas: number;
    totalEnGaleria: number;
    totalCandidatosRss: number;
    totalFiltradosLogro: number;
    duplicadosOmitidos: number;
    modoCuracion: "gemini" | "heuristico";
    ejecutadoEn: string;
  };
  advertencias?: string[];
  nuevos?: OrgulloItem[];
  orgullo_data?: OrgulloItem[];
  error?: string;
}

const MAX_AUTO_ITEMS = 30;
const LOCK_TTL_MS = 2 * 60 * 1000;
const MIN_IMAGE_BYTES = 8 * 1024;
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

const RSS_QUERIES = [
  '"estudiantes peruanos" (ganan OR oro OR medalla OR premio OR hackathon OR beca OR concurso) when:365d',
  'universitarios peruanos (internacional OR NASA OR robotica OR programacion OR olimpiada OR campeones) when:365d',
  '(UNMSM OR UNI OR PUCP OR UNSA OR UPCH OR UPC OR UTEC OR UPN OR UTP OR UCV OR ULima OR ESAN) estudiantes (ganan OR premio OR beca OR medalla OR "primer puesto") when:365d',
];

const POSITIVE_KEYWORDS = [
  "oro",
  "plata",
  "bronce",
  "primer puesto",
  "1er puesto",
  "ganan",
  "gano",
  "ganaron",
  "ganador",
  "ganadores",
  "premio",
  "premiado",
  "medalla",
  "campeon",
  "hackathon",
  "hackaton",
  "beca",
  "olimpiada",
  "mundial",
  "internacional",
  "nasa",
  "robotica",
  "icpc",
  "ibro",
  "ieee",
  "unifest",
  "reconocimiento",
  "maximo reconocimiento",
  "destacan",
  "concurso",
  "desafio internacional",
];

const NEGATIVE_KEYWORDS = [
  "suicid",
  "pensamientos suicidas",
  "huelga",
  "protesta",
  "paro",
  "denuncia",
  "asesin",
  "muere",
  "fallece",
  "accidente",
  "detenido",
  "corrupcion",
  "estafa",
  "agresion",
  "acoso",
  "violencia",
  "examen de admision",
  "vacantes",
  "cronograma de matricula",
  "tarifas",
  "descuentos",
  "inscripciones abiertas",
  "escolar",
  "escolares",
  "colegio",
  "nino de ",
  "nina de ",
  "primaria",
  "secundaria",
  "menor de",
  "adolescente",
  "kinder",
  "alianza lima",
  "sporting cristal",
  "liga 1",
  "copa libertadores",
  "universitario de deportes",
  "ole.com.ar",
  "clausura",
  "apertura",
  "futbol profesional",
  "superclasico",
  "clasico peruano",
  "seleccion peruana de futbol",
];

const FOREIGN_ONLY_MARKERS = [
  "u. de chile",
  "universidad de chile",
  "estudiante colombiano",
  "estudiantes colombianos",
  "estudiantes mexicanos",
  "universidad nacional de colombia",
  "estudiantes argentinos",
  "universidad de buenos aires",
  "estudiantes chilenos",
  "estudiantes espanoles",
  "estudiantes bolivianos",
  "estudiantes ecuatorianos",
];

const UNIVERSIDAD_MATCHERS: Array<{ pattern: RegExp; nombre: string }> = [
  { pattern: /\bUNMSM\b|San Marcos|\bsanmarquin[oa]s?\b/i, nombre: "Universidad Nacional Mayor de San Marcos" },
  { pattern: /\bUNI\b|Universidad Nacional de Ingenier/i, nombre: "Universidad Nacional de Ingeniería (UNI)" },
  { pattern: /\bPUCP\b|Cat[oó]lica del Per[uú]/i, nombre: "Pontificia Universidad Católica del Perú (PUCP)" },
  { pattern: /\bUPCH\b|Cayetano Heredia/i, nombre: "Universidad Peruana Cayetano Heredia (UPCH)" },
  { pattern: /\bULima\b|Universidad de Lima/i, nombre: "Universidad de Lima" },
  { pattern: /\bUPC\b|Ciencias Aplicadas/i, nombre: "Universidad Peruana de Ciencias Aplicadas (UPC)" },
  { pattern: /\bUTEC\b|Ingenier[ií]a y Tecnolog[ií]a/i, nombre: "Universidad de Ingeniería y Tecnología (UTEC)" },
  { pattern: /\bUP\b|Universidad del Pac[ií]fico/i, nombre: "Universidad del Pacífico (UP)" },
  { pattern: /\bUSIL\b|San Ignacio de Loyola/i, nombre: "Universidad San Ignacio de Loyola (USIL)" },
  { pattern: /\bUNALM\b|Agraria La Molina/i, nombre: "Universidad Nacional Agraria La Molina (UNALM)" },
  { pattern: /\bUNSA\b|San Agust[ií]n/i, nombre: "Universidad Nacional de San Agustín (UNSA)" },
  { pattern: /\bUNT\b|Nacional de Trujillo/i, nombre: "Universidad Nacional de Trujillo (UNT)" },
  { pattern: /\bUCV\b|C[eé]sar Vallejo/i, nombre: "Universidad César Vallejo (UCV)" },
  { pattern: /\bUTP\b|Tecnol[oó]gica del Per[uú]/i, nombre: "Universidad Tecnológica del Perú (UTP)" },
  { pattern: /\bUPN\b|Privada del Norte/i, nombre: "Universidad Privada del Norte (UPN)" },
  { pattern: /\bUSMP\b|San Mart[ií]n de Porres/i, nombre: "Universidad de San Martín de Porres (USMP)" },
  { pattern: /\bURP\b|Ricardo Palma/i, nombre: "Universidad Ricardo Palma (URP)" },
  { pattern: /Universidad Continental/i, nombre: "Universidad Continental" },
  { pattern: /\bESAN\b/i, nombre: "Universidad ESAN" },
  { pattern: /\bUNFV\b|Federico Villarreal/i, nombre: "Universidad Nacional Federico Villarreal (UNFV)" },
  { pattern: /\bUNAC\b|Nacional del Callao/i, nombre: "Universidad Nacional del Callao (UNAC)" },
  { pattern: /\bUNSAAC\b|San Antonio Abad/i, nombre: "Universidad Nacional de San Antonio Abad del Cusco (UNSAAC)" },
  { pattern: /\bUNCP\b|Centro del Per[uú]/i, nombre: "Universidad Nacional del Centro del Perú (UNCP)" },
  { pattern: /\bUNPRG\b|Pedro Ruiz Gallo/i, nombre: "Universidad Nacional Pedro Ruiz Gallo (UNPRG)" },
  { pattern: /\bUCSUR\b|Cient[ií]fica del Sur/i, nombre: "Universidad Científica del Sur (UCSUR)" },
];

// Fallback de último recurso solo si un portal externo bloquea totalmente la descarga de su imagen
const CATEGORY_PHOTOS: Record<string, string> = {
  biotec:
    "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80",
  salud:
    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80",
  robotica:
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80",
  hackathon:
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80",
  beca:
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
  congreso:
    "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80",
  general:
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80",
};

const curatedItemSchema = z.object({
  id: z.string().trim().min(2).max(16),
  titulo: z.string().trim().min(8).max(180),
  subtitulo_categoria: z.string().trim().min(3).max(48),
  estudiante: z.string().trim().min(2).max(120),
  universidad: z.string().trim().min(2).max(160),
  carrera_id: z.string().trim().min(1).max(80),
  carrera_nombre: z.string().trim().min(2).max(120),
  descripcion: z.string().trim().min(20).max(520),
  tipo_tarjeta: z.enum(["afiche", "estudiante", "delegacion"]),
  importancia: z.number().min(1).max(10),
});

function normalizeStr(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Guardia anti-SSRF estricta: solo permite URLs HTTPS públicas (rechaza localhost,
 * IPs privadas RFC1918, link-local, loopback IPv6 y dominios internos).
 */
export function isSafePublicHttpsUrl(raw: string): boolean {
  try {
    const u = new URL(raw);
    if (u.protocol !== "https:") return false;
    const host = u.hostname.toLowerCase();
    if (!host || !host.includes(".")) return false;
    if (
      host === "localhost" ||
      host.endsWith(".local") ||
      host.endsWith(".internal") ||
      host === "metadata.google.internal"
    ) {
      return false;
    }
    if (/^(\d{1,3}\.){3}\d{1,3}$/.test(host)) {
      const parts = host.split(".").map(Number);
      if (
        parts[0] === 0 ||
        parts[0] === 10 ||
        parts[0] === 127 ||
        (parts[0] === 169 && parts[1] === 254) ||
        (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) ||
        (parts[0] === 192 && parts[1] === 168)
      ) {
        return false;
      }
    }
    if (host.startsWith("[") || host.includes(":")) return false;
    return true;
  } catch {
    return false;
  }
}

function detectSafeImageMagicBytes(bytes: Uint8Array): { ext: string; mime: string } | null {
  if (bytes.length < 12) return null;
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
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { ext: "jpg", mime: "image/jpeg" };
  }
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
  return null;
}

function decodeHtmlEntityAttr(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex: string) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCharCode(Number(code)))
    .trim();
}

function isLikelyEditorialPhotoUrl(url: string): boolean {
  const lower = url.toLowerCase();
  if (!isSafePublicHttpsUrl(url)) return false;
  if (/\.(svg|gif|ico)(\?|$)/i.test(lower)) return false;
  const badTokens = [
    "logo",
    "favicon",
    "sprite",
    "avatar",
    "icon",
    "pixel",
    "1x1",
    "escudo",
    "badge",
    "placeholder",
    "cookie",
    "whatsapp",
    "facebook",
    "twitter",
    "instagram",
    "youtube",
    "tiktok",
    "loading",
    "spinner",
    "gravatar",
    "default-image",
    "no-image",
    "bandera",
    "header-bg",
    "footer",
    "share-default",
    "cropped-",
    "-150x150",
    "-100x100",
  ];
  return !badTokens.some((tok) => lower.includes(tok));
}

/**
 * Decodifica el enlace opaco de Google News RSS (news.google.com/rss/articles/...)
 * a la URL real oficial de la universidad o medio periodístico.
 */
export async function resolveGoogleNewsArticleUrl(gnUrl: string): Promise<string> {
  if (!isSafePublicHttpsUrl(gnUrl)) return gnUrl;
  try {
    const parsed = new URL(gnUrl);
    if (parsed.hostname !== "news.google.com") return gnUrl;
    const idMatch = gnUrl.match(/\/articles\/([^?/#]+)/);
    const articleId = idMatch?.[1];
    if (!articleId) return gnUrl;

    const r1 = await fetch(gnUrl, {
      redirect: "follow",
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml",
      },
      signal: AbortSignal.timeout(9000),
    });

    if (r1.url && !r1.url.includes("news.google.com") && isSafePublicHttpsUrl(r1.url)) {
      return r1.url;
    }

    const html1 = await r1.text();
    const sg = html1.match(/data-n-a-sg="([^"]+)"/)?.[1];
    const ts = html1.match(/data-n-a-ts="([^"]+)"/)?.[1];
    if (!sg || !ts) return gnUrl;

    const reqPayload = [
      [
        [
          "Fbv4je",
          JSON.stringify([
            "garturlreq",
            [
              ["X", "X", ["X", "X"], null, null, 1, 1, "US:en", null, 1, null, null, null, null, null, 0, 1],
              "X",
              "X",
              1,
              [1, 1, 1],
              1,
              1,
              null,
              0,
              0,
              null,
              0,
            ],
            articleId,
            Number(ts),
            sg,
          ]),
          null,
          "generic",
        ],
      ],
    ];

    const r2 = await fetch("https://news.google.com/_/DotsSplashUi/data/batchexecute", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
      body: `f.req=${encodeURIComponent(JSON.stringify(reqPayload))}`,
      signal: AbortSignal.timeout(9000),
    });

    const t2 = await r2.text();
    const urlMatch = t2.match(/\\"garturlres\\",\\"(https?:[^\\"]+)/);
    if (!urlMatch?.[1]) return gnUrl;

    const decoded = urlMatch[1]
      .replace(/\\u003d/g, "=")
      .replace(/\\u0026/g, "&")
      .replace(/\\u002f/gi, "/");

    return isSafePublicHttpsUrl(decoded) ? decoded : gnUrl;
  } catch {
    return gnUrl;
  }
}

/**
 * Extrae las URLs candidatas de la fotografía real del artículo (og:image,
 * twitter:image, JSON-LD y etiquetas <img> editoriales dentro de <article>/<main>).
 */
export async function extractArticleImageCandidates(articleUrl: string): Promise<string[]> {
  if (!isSafePublicHttpsUrl(articleUrl)) return [];
  try {
    if (new URL(articleUrl).hostname === "news.google.com") return [];
  } catch {
    return [];
  }

  try {
    const res = await fetch(articleUrl, {
      redirect: "follow",
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "es-PE,es;q=0.9,en;q=0.7",
      },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return [];
    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("text/html")) return [];

    const html = (await res.text()).slice(0, 350000);
    const found: string[] = [];
    const addCandidate = (raw: string | undefined) => {
      if (!raw) return;
      try {
        const clean = decodeHtmlEntityAttr(raw);
        if (!clean || clean.startsWith("data:")) return;
        const abs = new URL(clean, res.url || articleUrl).toString();
        if (isLikelyEditorialPhotoUrl(abs) && !found.includes(abs)) {
          found.push(abs);
        }
      } catch {
        // noop
      }
    };

    // 1. Open Graph / Twitter meta tags
    const metaPatterns = [
      /<meta[^>]+property=["']og:image:secure_url["'][^>]+content=["']([^"']+)["']/gi,
      /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image:secure_url["']/gi,
      /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/gi,
      /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/gi,
      /<meta[^>]+name=["']twitter:image(?::src)?["'][^>]+content=["']([^"']+)["']/gi,
      /<meta[^>]+content=["']([^"']+)["'][^>]+name=["']twitter:image(?::src)?["']/gi,
    ];
    for (const pat of metaPatterns) {
      let m: RegExpExecArray | null;
      while ((m = pat.exec(html)) !== null) {
        addCandidate(m[1]);
      }
    }

    // 2. JSON-LD image fields
    const ldBlocks = html.match(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi) || [];
    for (const blk of ldBlocks.slice(0, 5)) {
      const inner = blk.replace(/<script[^>]*>|<\/script>/gi, "").trim();
      const urlHits = inner.match(/"image"\s*:\s*(?:\[\s*)?"(https?:[^"]+)"/gi) || [];
      for (const hit of urlHits) {
        const u = hit.match(/"(https?:[^"]+)"/)?.[1];
        if (u) addCandidate(u.replace(/\\\//g, "/"));
      }
      const objHits = inner.match(/"url"\s*:\s*"(https?:[^"]+\.(?:jpg|jpeg|png|webp|avif)[^"]*)"/gi) || [];
      for (const hit of objHits.slice(0, 3)) {
        const u = hit.match(/"(https?:[^"]+)"/)?.[1];
        if (u) addCandidate(u.replace(/\\\//g, "/"));
      }
    }

    // 3. Editorial images inside <article>, <main> or WordPress / uploads directories
    const articleChunk =
      html.match(/<article[\s\S]*?<\/article>/i)?.[0] ||
      html.match(/<main[\s\S]*?<\/main>/i)?.[0] ||
      html;
    const imgTagRegex = /<img[^>]+(?:data-src|data-lazy-src|src)=["']([^"']+)["'][^>]*>/gi;
    let im: RegExpExecArray | null;
    while ((im = imgTagRegex.exec(articleChunk)) !== null && found.length < 8) {
      const tag = im[0];
      const src = im[1];
      if (/wp-content\/uploads|\/uploads\/|news|noticia|media|fotos?|images?/i.test(src)) {
        // Saltar miniaturas muy pequeñas declaradas explícitamente
        const w = Number(tag.match(/\bwidth=["']?(\d+)/i)?.[1] || 0);
        if (w > 0 && w < 280) continue;
        addCandidate(src);
      }
    }

    return found.slice(0, 6);
  } catch {
    return [];
  }
}

/**
 * Descarga una fotografía real (validando HTTPS, anti-SSRF, tamaño 8KB–5MB y firma binaria
 * mágica PNG/JPEG/WEBP/AVIF sin SVG) y la aloja en Supabase Storage `fcm-assets/orgullo-auto/`
 * para cumplir estrictamente la CSP sin depender de hotlinks externos.
 */
export async function mirrorRealImageToSupabase(
  candidates: string[],
  itemKey: string,
  refererUrl: string,
  folder = "orgullo-auto"
): Promise<string | null> {
  const supabaseAdmin = getSupabaseAdminClient();
  if (!supabaseAdmin || candidates.length === 0) return null;

  const safeFolder = folder.replace(/[^a-z0-9_-]/gi, "") || "orgullo-auto";
  const hash = crypto.createHash("sha256").update(itemKey).digest("hex").slice(0, 16);

  for (const imgUrl of candidates) {
    if (!isSafePublicHttpsUrl(imgUrl)) continue;
    try {
      const res = await fetch(imgUrl, {
        redirect: "follow",
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
          Accept: "image/avif,image/webp,image/png,image/jpeg,*/*;q=0.5",
          Referer: refererUrl,
        },
        signal: AbortSignal.timeout(9000),
      });
      if (!res.ok) continue;
      if (res.url && !isSafePublicHttpsUrl(res.url)) continue;

      const contentLen = Number(res.headers.get("content-length") || 0);
      if (contentLen > MAX_IMAGE_BYTES) continue;

      const arrayBuf = await res.arrayBuffer();
      const bytes = new Uint8Array(arrayBuf);
      if (bytes.length < MIN_IMAGE_BYTES || bytes.length > MAX_IMAGE_BYTES) continue;

      const detected = detectSafeImageMagicBytes(bytes);
      if (!detected) continue;

      const storagePath = `${safeFolder}/${hash}.${detected.ext}`;
      const { error: upErr } = await supabaseAdmin.storage
        .from("fcm-assets")
        .upload(storagePath, bytes, {
          contentType: detected.mime,
          cacheControl: "31536000",
          upsert: true,
        });

      if (upErr) continue;

      const { data: pub } = supabaseAdmin.storage
        .from("fcm-assets")
        .getPublicUrl(storagePath);

      if (pub?.publicUrl && pub.publicUrl.startsWith("https://")) {
        return pub.publicUrl;
      }
    } catch {
      continue;
    }
  }

  return null;
}

export async function resolverEnlaceYFotoReal(
  originalUrl: string,
  itemKey: string,
  folder = "orgullo-auto"
): Promise<{ realUrl: string; mirroredPhotoUrl: string | null }> {
  const realUrl = await resolveGoogleNewsArticleUrl(originalUrl);
  const candidates = await extractArticleImageCandidates(realUrl);
  const mirroredPhotoUrl = await mirrorRealImageToSupabase(candidates, itemKey, realUrl, folder);
  return { realUrl, mirroredPhotoUrl };
}

export function decodeXmlEntities(raw: string): string {
  const withoutCdata = raw.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1");
  return withoutCdata
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex: string) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function stripPublisherSuffix(title: string, publisher: string): string {
  const trimmed = title.trim();
  if (publisher) {
    const suffix = ` - ${publisher.trim()}`;
    if (trimmed.toLowerCase().endsWith(suffix.toLowerCase())) {
      return trimmed.slice(0, -suffix.length).trim();
    }
  }
  const idx = trimmed.lastIndexOf(" - ");
  if (idx > 25) {
    return trimmed.slice(0, idx).trim();
  }
  return trimmed;
}

function pickCategoryPhoto(text: string): string {
  const norm = normalizeStr(text);
  if (/biolog|biotecn|bacteri|genet|quimic|laborat|agua|plomo/.test(norm)) {
    return CATEGORY_PHOTOS.biotec;
  }
  if (/medicin|salud|neuro|hospital|farmac|nutric|enferm/.test(norm)) {
    return CATEGORY_PHOTOS.salud;
  }
  if (/robot|nasa|aeroespac|rover|satelit|mecan|electron|ingenier|construc/.test(norm)) {
    return CATEGORY_PHOTOS.robotica;
  }
  if (/hackat|program|software|codigo|algoritm|inteligencia artificial|icpc|computac|dato/.test(norm)) {
    return CATEGORY_PHOTOS.hackathon;
  }
  if (/beca|pronabec|intercambio|pasantia|excelencia/.test(norm)) {
    return CATEGORY_PHOTOS.beca;
  }
  if (/unifest|audiovisual|premio|concurso|congreso|foro|olimpiada|festival/.test(norm)) {
    return CATEGORY_PHOTOS.congreso;
  }
  return CATEGORY_PHOTOS.general;
}

export function detectUniversity(text: string): string {
  for (const m of UNIVERSIDAD_MATCHERS) {
    if (m.pattern.test(text)) return m.nombre;
  }
  return "Universidades del Perú";
}

function detectBadgeAndArea(text: string): {
  badge: string;
  carrera_id: string;
  carrera_nombre: string;
} {
  const norm = normalizeStr(text);
  if (/hackat/.test(norm)) {
    return {
      badge: /oro|1er|primer/.test(norm) ? "ORO EN HACKATHON" : "PODIO EN HACKATHON",
      carrera_id: "computacion-cientifica",
      carrera_nombre: "Ciencia y Tecnología",
    };
  }
  if (/robot|nasa|rover|aeroespac/.test(norm)) {
    return {
      badge: "INNOVACIÓN Y ROBÓTICA",
      carrera_id: "general",
      carrera_nombre: "Ingeniería y Robótica",
    };
  }
  if (/biotecn|biolog|bacteri|genet/.test(norm)) {
    return {
      badge: "CIENCIA Y BIOTECNOLOGÍA",
      carrera_id: "general",
      carrera_nombre: "Ciencias Biológicas y Biotecnología",
    };
  }
  if (/beca|pronabec/.test(norm)) {
    return {
      badge: "BECA DE EXCELENCIA",
      carrera_id: "general",
      carrera_nombre: "Excelencia Académica",
    };
  }
  if (/unifest|audiovisual|cine|comunicac/.test(norm)) {
    return {
      badge: "PREMIO AUDIOVISUAL",
      carrera_id: "general",
      carrera_nombre: "Comunicación y Artes",
    };
  }
  if (/oro|medalla|olimpiada/.test(norm)) {
    return {
      badge: "MEDALLA INTERNACIONAL",
      carrera_id: "general",
      carrera_nombre: "Competencias Científicas",
    };
  }
  return {
    badge: "LOGRO UNIVERSITARIO",
    carrera_id: "general",
    carrera_nombre: "Comunidad Universitaria del Perú",
  };
}

export function extractXmlTag(block: string, tag: string): string {
  const regex = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, "i");
  const match = block.match(regex);
  return match ? decodeXmlEntities(match[1]) : "";
}

export function parseRssXml(xml: string): RawRssNewsItem[] {
  const items: RawRssNewsItem[] = [];
  const itemMatches = xml.match(/<item>[\s\S]*?<\/item>/gi) || [];

  for (const block of itemMatches) {
    const rawTitle = extractXmlTag(block, "title");
    const link = extractXmlTag(block, "link");
    const pubDateRaw = extractXmlTag(block, "pubDate");
    const source = extractXmlTag(block, "source");
    const snippet = extractXmlTag(block, "description");
    const guid = extractXmlTag(block, "guid") || link;

    if (!rawTitle || !link || !link.startsWith("https://")) continue;

    const cleanTitle = stripPublisherSuffix(rawTitle, source);
    if (cleanTitle.length < 18) continue;

    const parsedDate = pubDateRaw ? new Date(pubDateRaw) : new Date();
    const validDate = Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate;
    const anio = String(validDate.getUTCFullYear());

    items.push({
      guid: guid.slice(0, 480),
      titulo: cleanTitle,
      link,
      pubDate: validDate.toISOString(),
      anio,
      fuente: source || "Prensa Nacional",
      snippet: snippet.slice(0, 380),
    });
  }

  return items;
}

function isCandidateRelevant(item: RawRssNewsItem): { ok: boolean; score: number } {
  const fullText = `${item.titulo} ${item.snippet}`;
  const norm = normalizeStr(fullText);

  if (NEGATIVE_KEYWORDS.some((kw) => norm.includes(kw))) {
    return { ok: false, score: 0 };
  }

  const mentionsPeruOrPeruvianUni =
    /\bperu\b|\bperuan[oa]s?\b/.test(norm) ||
    UNIVERSIDAD_MATCHERS.some((m) => m.pattern.test(fullText));

  if (!mentionsPeruOrPeruvianUni) {
    return { ok: false, score: 0 };
  }

  const isUniversityContext =
    /\buniversid|\buniversitari[oa]s\b|\bfacultad|\begresad|\bpregrado|\bposgrado|\buniversiada|\bcampus|\btesis|\btesista/.test(
      norm
    ) || UNIVERSIDAD_MATCHERS.some((m) => m.pattern.test(fullText));

  if (!isUniversityContext) {
    return { ok: false, score: 0 };
  }

  if (
    FOREIGN_ONLY_MARKERS.some((marker) => norm.includes(marker)) &&
    !/\bperuan[oa]s?\b/.test(norm)
  ) {
    return { ok: false, score: 0 };
  }

  let score = 0;
  for (const kw of POSITIVE_KEYWORDS) {
    if (norm.includes(kw)) score += 2;
  }
  if (/oro|1er puesto|primer puesto|maximo reconocimiento|campeon/.test(norm)) score += 3;
  if (/internacional|mundial|nasa|global|ibro|icpc/.test(norm)) score += 3;
  if (/estudiante|alumno|universitari|egresad|delegacion/.test(norm)) score += 2;

  return { ok: score >= 4, score };
}

function isDuplicateOfExisting(
  candidate: { guid: string; link: string; titulo: string },
  existing: OrgulloItem[]
): boolean {
  const candTitleNorm = normalizeStr(candidate.titulo);
  const candWords = new Set(candTitleNorm.split(" ").filter((w) => w.length >= 4));

  for (const item of existing) {
    if (item.origen_rss_guid && item.origen_rss_guid === candidate.guid) return true;
    if (item.enlace_nota && item.enlace_nota === candidate.link) return true;
    const itemTitleNorm = normalizeStr(item.titulo);
    if (itemTitleNorm === candTitleNorm) return true;
    if (candWords.size >= 4) {
      const itemWords = new Set(itemTitleNorm.split(" ").filter((w) => w.length >= 4));
      let shared = 0;
      for (const w of candWords) {
        if (itemWords.has(w)) shared += 1;
      }
      if (shared / Math.max(candWords.size, itemWords.size) >= 0.72) {
        return true;
      }
    }
  }
  return false;
}

async function curateWithGemini(
  candidates: RawRssNewsItem[],
  maxPublish: number
): Promise<OrgulloItem[] | null> {
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  if (!apiKey || candidates.length === 0) return null;

  const candidateMap = new Map<string, RawRssNewsItem>();
  const compactInput = candidates.slice(0, 24).map((c, idx) => {
    const cid = `N${idx}`;
    candidateMap.set(cid, c);
    return {
      id: cid,
      titulo: c.titulo,
      fuente: c.fuente,
      fecha: c.pubDate.slice(0, 10),
      resumen: c.snippet.slice(0, 220),
    };
  });

  const prompt = `
Eres el editor académico de la sección "Orgullo Universitario" de MATHUB (plataforma de universidades del Perú).
Analiza esta lista de noticias REALES de Google News Perú y selecciona hasta ${maxPublish} LOGROS REALES y verificables más importantes de estudiantes universitarios peruanos (premios, medallas, hackathones, becas, competencias internacionales, robótica, investigación premiada).

REGLAS ESTRICTAS (CERO ALUCINACIONES):
- SOLO estudiantes/egresados de nivel UNIVERSITARIO (rechaza escolares, colegios, niños, noticias negativas, políticas, protestas, huelgas, publicidad de admisión o logros de universidades extranjeras sin estudiantes peruanos).
- Prioriza diversidad de universidades peruanas (máximo 2 logros por la misma universidad y evita elegir dos noticias distintas sobre el mismo evento/premio).
- Usa ÚNICAMENTE información de esa misma noticia (mismo "id"); NUNCA mezcles datos entre dos noticias ni inventes nombres, cifras o puestos.
- Si el nombre del estudiante no aparece explícitamente, pon "Estudiantes Destacados" o "Delegación Universitaria".
- Devuelve ÚNICAMENTE un arreglo JSON válido (sin markdown, sin texto extra) con objetos de esta forma exacta:
[
  {
    "id": "N0",
    "titulo": "Título limpio y formal basado fielmente en la noticia (máx. 120 caracteres)",
    "subtitulo_categoria": "ETIQUETA CORTA EN MAYÚSCULAS (máx. 32 chars)",
    "estudiante": "Nombre real si aparece en el texto o Estudiantes Destacados",
    "universidad": "Nombre completo de la universidad peruana detectada o Universidades del Perú",
    "carrera_id": "general",
    "carrera_nombre": "Área temática breve (ej. Biotecnología, Ingeniería, Ciencias de la Computación)",
    "descripcion": "Resumen objetivo de 2 oraciones basado solo en la noticia con ese mismo id.",
    "tipo_tarjeta": "delegacion",
    "importancia": 9
  }
]
Solo incluye logros con importancia >= 6.

Noticias reales candidatas:
${JSON.stringify(compactInput)}
`.trim();

  const models = ["gemini-3.5-flash-lite", "gemini-3.8-flash"];
  for (const model of models) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.1,
              maxOutputTokens: 2048,
              responseMimeType: "application/json",
            },
          }),
          signal: AbortSignal.timeout(18000),
        }
      );

      if (!res.ok) continue;
      const data = (await res.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (!rawText) continue;

      const cleanedJson = rawText
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/\s*```$/i, "")
        .trim();

      const parsedRaw = JSON.parse(cleanedJson);
      const parsedArr = z.array(curatedItemSchema).safeParse(parsedRaw);
      if (!parsedArr.success) continue;

      const published: OrgulloItem[] = [];
      const seenIds = new Set<string>();

      for (const entry of parsedArr.data.sort((a, b) => b.importancia - a.importancia)) {
        if (entry.importancia < 6) continue;
        if (seenIds.has(entry.id)) continue;
        const source = candidateMap.get(entry.id);
        if (!source) continue;

        const stop = new Set([
          "para", "como", "esta", "este", "sobre", "entre", "desde", "hacia", "nivel",
          "mas", "con", "por", "los", "las", "del", "una", "unos", "unas", "peru",
          "estudiantes", "estudiante", "alumnos", "alumno", "ganan", "gana", "obtiene",
          "obtienen", "premio", "concurso", "universidad", "nacional",
        ]);
        const srcWords = normalizeStr(source.titulo)
          .split(" ")
          .filter((w) => w.length >= 4 && !stop.has(w));
        const curWords = new Set(
          normalizeStr(entry.titulo)
            .split(" ")
            .filter((w) => w.length >= 4 && !stop.has(w))
        );
        const sharedCount = srcWords.filter((w) => curWords.has(w)).length;
        if (srcWords.length >= 2 && sharedCount === 0) continue;

        seenIds.add(entry.id);

        const slugHash = Buffer.from(source.guid).toString("base64url").slice(0, 14);
        const detectedUni = detectUniversity(`${source.titulo} ${source.snippet}`);

        published.push({
          id: `org-auto-${slugHash}`,
          titulo: source.titulo.slice(0, 160),
          subtitulo_categoria: entry.subtitulo_categoria.toUpperCase().slice(0, 42),
          estudiante: entry.estudiante,
          universidad: detectedUni !== "Universidades del Perú" ? detectedUni : entry.universidad,
          carrera_id: entry.carrera_id || "general",
          carrera_nombre: entry.carrera_nombre,
          descripcion: entry.descripcion,
          foto_url: pickCategoryPhoto(`${entry.titulo} ${entry.carrera_nombre} ${source.titulo}`),
          tipo_tarjeta: entry.tipo_tarjeta,
          enlace_nota: source.link,
          anio: source.anio,
          destacado: entry.importancia >= 8,
          auto_publicado: true,
          fecha_publicacion: source.pubDate,
          origen_rss_guid: source.guid,
        });

        if (published.length >= maxPublish) break;
      }

      return published;
    } catch {
      continue;
    }
  }

  return null;
}

function curateHeuristic(candidates: RawRssNewsItem[], maxPublish: number): OrgulloItem[] {
  const picked: OrgulloItem[] = [];
  const uniCounts = new Map<string, number>();

  for (const source of candidates) {
    const fullText = `${source.titulo} ${source.snippet}`;
    const uni = detectUniversity(fullText);
    const count = uniCounts.get(uni) || 0;
    if (uni !== "Universidades del Perú" && count >= 2) continue;

    const meta = detectBadgeAndArea(fullText);
    const slugHash = Buffer.from(source.guid).toString("base64url").slice(0, 14);

    picked.push({
      id: `org-auto-${slugHash}`,
      titulo: source.titulo.slice(0, 160),
      subtitulo_categoria: meta.badge,
      estudiante: /estudiante|alumno/i.test(source.titulo)
        ? "Estudiantes Destacados"
        : "Delegación Universitaria",
      universidad: uni,
      carrera_id: meta.carrera_id,
      carrera_nombre: meta.carrera_nombre,
      descripcion: `Reconocimiento destacado (${source.pubDate.slice(
        0,
        10
      )}): ${source.titulo}.`,
      foto_url: pickCategoryPhoto(fullText),
      tipo_tarjeta: "delegacion",
      enlace_nota: source.link,
      anio: source.anio,
      destacado: true,
      auto_publicado: true,
      fecha_publicacion: source.pubDate,
      origen_rss_guid: source.guid,
    });
    uniCounts.set(uni, count + 1);
    if (picked.length >= maxPublish) break;
  }

  return picked;
}

export async function cosecharYPublicarLogrosOrgullo(
  existingItems: OrgulloItem[],
  opciones?: { maxPublish?: number }
): Promise<OrgulloAutoRunResult> {
  const maxPublish = Math.min(Math.max(opciones?.maxPublish ?? 6, 1), 12);
  const advertencias: string[] = [];
  const rawCollected: RawRssNewsItem[] = [];

  for (const q of RSS_QUERIES) {
    try {
      const url = `https://news.google.com/rss/search?q=${encodeURIComponent(
        q
      )}&hl=es-419&gl=PE&ceid=PE:es-419`;
      const res = await fetch(url, {
        headers: {
          "User-Agent": "MATHUB-Academic-Curator/1.0 (+https://portal-fcm.vercel.app)",
          Accept: "application/rss+xml, application/xml, text/xml",
        },
        signal: AbortSignal.timeout(12000),
        cache: "no-store",
      });
      if (!res.ok) {
        advertencias.push(`Consulta RSS devolvió HTTP ${res.status}.`);
        continue;
      }
      const xml = await res.text();
      rawCollected.push(...parseRssXml(xml));
    } catch (err) {
      advertencias.push(
        err instanceof Error ? `Error RSS: ${err.message}` : "Error leyendo fuente RSS."
      );
    }
  }

  const seenKeys = new Set<string>();
  const uniqueRaw: RawRssNewsItem[] = [];
  for (const item of rawCollected) {
    const key = normalizeStr(item.titulo);
    if (!key || seenKeys.has(key)) continue;
    seenKeys.add(key);
    uniqueRaw.push(item);
  }

  const scored = uniqueRaw
    .map((item) => ({ item, eval: isCandidateRelevant(item) }))
    .filter((entry) => entry.eval.ok)
    .sort((a, b) => {
      if (b.eval.score !== a.eval.score) return b.eval.score - a.eval.score;
      return b.item.pubDate.localeCompare(a.item.pubDate);
    });

  let duplicadosOmitidos = 0;
  const freshCandidates: RawRssNewsItem[] = [];
  for (const entry of scored) {
    if (isDuplicateOfExisting(entry.item, existingItems)) {
      duplicadosOmitidos += 1;
      continue;
    }
    freshCandidates.push(entry.item);
  }

  let nuevosPublicados: OrgulloItem[] = [];
  let modoCuracion: "gemini" | "heuristico" = "heuristico";

  if (freshCandidates.length > 0) {
    const geminiResult = await curateWithGemini(freshCandidates, maxPublish);
    if (geminiResult !== null) {
      nuevosPublicados = geminiResult;
      modoCuracion = "gemini";
    } else {
      nuevosPublicados = curateHeuristic(freshCandidates, maxPublish);
      modoCuracion = "heuristico";
    }
  }

  const finalNew: OrgulloItem[] = [];
  const running = [...existingItems];
  for (const item of nuevosPublicados) {
    if (
      isDuplicateOfExisting(
        {
          guid: item.origen_rss_guid || item.id,
          link: item.enlace_nota || "",
          titulo: item.titulo,
        },
        running
      )
    ) {
      duplicadosOmitidos += 1;
      continue;
    }
    finalNew.push(item);
    running.unshift(item);
  }

  // Enriquecer en paralelo cada nuevo logro con su enlace oficial decodificado
  // y su fotografía real alojada en Supabase Storage (fcm-assets/orgullo-auto/)
  const enriched = await Promise.all(
    finalNew.map(async (item) => {
      if (!item.enlace_nota) return item;
      const { realUrl, mirroredPhotoUrl } = await resolverEnlaceYFotoReal(
        item.enlace_nota,
        item.origen_rss_guid || item.id
      );
      return {
        ...item,
        enlace_nota: realUrl,
        foto_url: mirroredPhotoUrl || item.foto_url,
      };
    })
  );

  return {
    nuevosPublicados: enriched,
    totalCandidatosRss: uniqueRaw.length,
    totalFiltradosLogro: scored.length,
    duplicadosOmitidos,
    modoCuracion,
    ejecutadoEn: new Date().toISOString(),
    advertencias,
  };
}

/**
 * Ciclo completo con bloqueo anti-concurrencia y cooldown opcional en Supabase.
 * Reutilizado por Vercel Cron (GET), botón Admin (POST) y chequeo automático silencioso.
 */
export async function ejecutarCicloAutoOrgullo(opciones?: {
  maxPublish?: number;
  minCooldownMs?: number;
  upgradeLegacyImages?: boolean;
}): Promise<{ status: number; body: OrgulloAutoCycleResponse }> {
  const supabaseAdmin = getSupabaseAdminClient();
  if (!supabaseAdmin) {
    return {
      status: 503,
      body: { ok: false, error: "Supabase no está configurado en el servidor." },
    };
  }

  const { data: currentRow, error: readErr } = await supabaseAdmin
    .from("portal_config")
    .select("orgullo_data, storage_data")
    .eq("id", 1)
    .maybeSingle();

  if (readErr && readErr.code !== "PGRST116") {
    return {
      status: 500,
      body: { ok: false, error: `Error leyendo configuración actual: ${readErr.message}` },
    };
  }

  const rawStorage = Array.isArray(currentRow?.storage_data)
    ? (currentRow.storage_data as Array<Record<string, unknown>>)
    : [];

  const autoMeta = rawStorage.find((x) => x && x.id === "__fcm_orgullo_auto_meta__");
  const now = Date.now();
  const minCooldownMs = opciones?.minCooldownMs ?? 0;

  if (minCooldownMs > 0 && autoMeta) {
    const lastRunTs =
      typeof autoMeta.ultimo_run === "string" ? Date.parse(autoMeta.ultimo_run) : 0;
    const lockUntilTs =
      typeof autoMeta.en_progreso_hasta === "number" ? autoMeta.en_progreso_hasta : 0;

    if (lockUntilTs > now) {
      return { status: 200, body: { ok: true, skipped: true } };
    }
    if (lastRunTs && now - lastRunTs < minCooldownMs) {
      return { status: 200, body: { ok: true, skipped: true } };
    }
  }

  // Reclamamos el lock en BD para impedir ejecuciones paralelas simultáneas
  const storageClaim = [
    ...rawStorage.filter((x) => x && x.id !== "__fcm_orgullo_auto_meta__"),
    {
      ...(autoMeta || {}),
      id: "__fcm_orgullo_auto_meta__",
      en_progreso_hasta: now + LOCK_TTL_MS,
    },
  ];
  await supabaseAdmin
    .from("portal_config")
    .upsert(
      { id: 1, storage_data: storageClaim, updated_at: new Date().toISOString() },
      { onConflict: "id" }
    );

  const metaOrgullo = rawStorage.find(
    (x) => x && x.id === "__fcm_orgullo_config__" && Array.isArray(x.orgullo_items)
  )?.orgullo_items as OrgulloItem[] | undefined;

  const actuales: OrgulloItem[] =
    Array.isArray(currentRow?.orgullo_data) && currentRow.orgullo_data.length > 0
      ? (currentRow.orgullo_data as OrgulloItem[])
      : metaOrgullo && metaOrgullo.length > 0
      ? metaOrgullo
      : ORGULLO_INICIAL;

  let imagenesActualizadas = 0;
  let actualesActualizados = actuales;

  // Si algún logro auto-publicado previo aún conserva foto genérica de Unsplash o enlace
  // de Google News, intentamos reemplazarlo por su foto y URL real oficial (máx. 6 por ciclo).
  if (opciones?.upgradeLegacyImages !== false) {
    let fixedCount = 0;
    actualesActualizados = await Promise.all(
      actuales.map(async (item) => {
        const needsPhoto =
          item.auto_publicado &&
          item.enlace_nota &&
          (item.foto_url.includes("images.unsplash.com") ||
            item.enlace_nota.includes("news.google.com"));
        if (!needsPhoto || fixedCount >= 6) return item;
        fixedCount += 1;

        const { realUrl, mirroredPhotoUrl } = await resolverEnlaceYFotoReal(
          item.enlace_nota || "",
          item.origen_rss_guid || item.id
        );
        if (mirroredPhotoUrl || realUrl !== item.enlace_nota) {
          if (mirroredPhotoUrl) imagenesActualizadas += 1;
          return {
            ...item,
            enlace_nota: realUrl,
            foto_url: mirroredPhotoUrl || item.foto_url,
          };
        }
        return item;
      })
    );
  }

  const run = await cosecharYPublicarLogrosOrgullo(actualesActualizados, {
    maxPublish: opciones?.maxPublish ?? 6,
  });

  const manuales = actualesActualizados.filter((x) => !x.auto_publicado);
  const autosPrevios = actualesActualizados.filter((x) => x.auto_publicado);
  const autosCombinados = [...run.nuevosPublicados, ...autosPrevios].slice(0, MAX_AUTO_ITEMS);
  const finalItems: OrgulloItem[] = [...autosCombinados, ...manuales];

  const storageSinMetas = rawStorage.filter(
    (x) => x && x.id !== "__fcm_orgullo_config__" && x.id !== "__fcm_orgullo_auto_meta__"
  );

  const nuevoStorage = [
    ...storageSinMetas,
    {
      id: "__fcm_orgullo_config__",
      orgullo_items: finalItems,
    },
    {
      id: "__fcm_orgullo_auto_meta__",
      ultimo_run: run.ejecutadoEn,
      en_progreso_hasta: 0,
      modo_curacion: run.modoCuracion,
      nuevos_publicados: run.nuevosPublicados.length,
      imagenes_actualizadas: imagenesActualizadas,
      total_candidatos_rss: run.totalCandidatosRss,
      total_filtrados_logro: run.totalFiltradosLogro,
      duplicados_omitidos: run.duplicadosOmitidos,
    },
  ];

  let persistenceMode: "column" | "storage_fallback" = "column";
  const { error: upsertErr } = await supabaseAdmin.from("portal_config").upsert(
    {
      id: 1,
      orgullo_data: finalItems,
      storage_data: nuevoStorage,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "id" }
  );

  if (upsertErr) {
    const { error: fallbackErr } = await supabaseAdmin.from("portal_config").upsert(
      {
        id: 1,
        storage_data: nuevoStorage,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id" }
    );
    if (fallbackErr) {
      return {
        status: 500,
        body: { ok: false, error: `Error guardando logros en Supabase: ${fallbackErr.message}` },
      };
    }
    persistenceMode = "storage_fallback";
  }

  return {
    status: 200,
    body: {
      ok: true,
      skipped: false,
      persistenceMode,
      resumen: {
        nuevosPublicados: run.nuevosPublicados.length,
        imagenesActualizadas,
        totalEnGaleria: finalItems.length,
        totalCandidatosRss: run.totalCandidatosRss,
        totalFiltradosLogro: run.totalFiltradosLogro,
        duplicadosOmitidos: run.duplicadosOmitidos,
        modoCuracion: run.modoCuracion,
        ejecutadoEn: run.ejecutadoEn,
      },
      advertencias: run.advertencias,
      nuevos: run.nuevosPublicados,
      orgullo_data: finalItems,
    },
  };
}
