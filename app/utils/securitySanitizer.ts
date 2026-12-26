import DOMPurify from "dompurify";

const ALLOWED_TAGS_LIST = [
  "p",
  "b",
  "strong",
  "i",
  "em",
  "a",
  "ul",
  "ol",
  "li",
  "h1",
  "h2",
  "h3",
  "h4",
  "blockquote",
  "code",
  "pre",
  "table",
  "thead",
  "tbody",
  "tr",
  "th",
  "td",
  "br",
  "span",
];

const ALLOWED_ATTR_LIST = ["href", "title", "target", "rel", "class"];

function decodeBasicEntitiesForSchemeCheck(value: string): string {
  return value
    .replace(/&#x([0-9a-f]+);?/gi, (_, hex: string) => {
      const cp = parseInt(hex, 16);
      return Number.isFinite(cp) && cp >= 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : "";
    })
    .replace(/&#(\d+);?/g, (_, dec: string) => {
      const cp = parseInt(dec, 10);
      return Number.isFinite(cp) && cp >= 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : "";
    })
    .replace(/&colon;/gi, ":")
    .replace(/&tab;/gi, "\t")
    .replace(/&newline;/gi, "\n");
}

function escapeHtmlFallback(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Valida estrictamente que una URL sea segura usando el parser WHATWG URL.
 * Bloquea javascript:, vbscript:, data:, file:, URLs protocol-relative (//, /\),
 * y caracteres de control/entidades camufladas.
 */
export function sanitizarUrlSegura(
  rawUrl: string,
  options?: { allowMailto?: boolean; allowRelative?: boolean }
): string {
  if (!rawUrl || typeof rawUrl !== "string") return "#";
  const allowMailto = options?.allowMailto ?? false;
  const allowRelative = options?.allowRelative ?? true;

  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 2048) return "#";

  // Decodificar entidades básicas antes de inspeccionar esquemas
  const decodedForCheck = decodeBasicEntitiesForSchemeCheck(trimmed)
    .replace(/[\u0000-\u001F\u007F-\u009F\s]+/g, "")
    .toLowerCase();

  if (
    decodedForCheck.startsWith("javascript:") ||
    decodedForCheck.startsWith("vbscript:") ||
    decodedForCheck.startsWith("data:") ||
    decodedForCheck.startsWith("file:") ||
    decodedForCheck.startsWith("blob:")
  ) {
    return "#";
  }

  // Anclas locales simples
  if (trimmed.startsWith("#")) {
    return /^#[A-Za-z0-9._:/?&=%-]+$/.test(trimmed) ? trimmed : "#";
  }

  // Rutas relativas seguras del mismo origen (rechazando // y /\ protocol-relative)
  if (trimmed.startsWith("/")) {
    if (!allowRelative) return "#";
    if (trimmed.startsWith("//") || trimmed.startsWith("/\\")) return "#";
    if (/[\u0000-\u001F\u007F"<>`\\]/.test(trimmed)) return "#";
    return trimmed;
  }

  // Mailto estricto solo cuando esté explícitamente permitido
  if (decodedForCheck.startsWith("mailto:")) {
    if (!allowMailto) return "#";
    const addr = trimmed.slice(7).split("?")[0].trim();
    if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(addr)) return "#";
    return `mailto:${encodeURIComponent(addr)}`;
  }

  // Parseo estricto con WHATWG URL (solo http: y https:)
  let candidate = trimmed;
  if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(candidate)) {
    // Solo anteponer https:// si parece un dominio válido con punto (evita convertir texto libre)
    if (!/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(?:[/?#].*)?$/.test(candidate)) {
      return "#";
    }
    candidate = `https://${candidate}`;
  }

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return "#";
    }
    if (!parsed.hostname || parsed.username || parsed.password) {
      return "#";
    }
    return parsed.toString();
  } catch {
    return "#";
  }
}

/**
 * Valida estrictamente un enlace externo HTTP/HTTPS (retorna null si es inválido).
 */
export function sanitizarUrlHttpExterna(rawUrl: unknown): string | null {
  if (typeof rawUrl !== "string") return null;
  const res = sanitizarUrlSegura(rawUrl, { allowMailto: false, allowRelative: false });
  return res === "#" ? null : res;
}

/**
 * Valida colores hexadecimales para estilos inline (#RGB, #RGBA, #RRGGBB, #RRGGBBAA).
 */
export function sanitizarColorHex(rawColor: unknown, fallback = "#0a192f"): string {
  if (typeof rawColor !== "string") return fallback;
  const trimmed = rawColor.trim();
  return /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(trimmed)
    ? trimmed
    : fallback;
}

/**
 * Valida URL de imagen (https://, http://, ruta relativa / sin //, o data:image raster seguro sin SVG).
 */
export function sanitizarUrlImagenSegura(rawUrl: unknown, fallback = ""): string {
  if (typeof rawUrl !== "string") return fallback;
  const trimmed = rawUrl.trim();
  if (!trimmed) return fallback;
  if (
    /^data:image\/(png|jpeg|jpg|webp|avif);base64,[A-Za-z0-9+/=\s]+$/i.test(trimmed) &&
    trimmed.length <= 4_000_000
  ) {
    return trimmed;
  }
  const safe = sanitizarUrlSegura(trimmed, { allowMailto: false, allowRelative: true });
  return safe === "#" ? fallback : safe;
}

/**
 * Construye un enlace mailto: seguro codificando el destinatario y evitando inyección de parámetros.
 */
export function construirMailtoSeguro(
  rawEmail: unknown,
  params?: { subject?: string; body?: string }
): string | null {
  if (typeof rawEmail !== "string") return null;
  const email = rawEmail.trim();
  if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
    return null;
  }
  const queryParts: string[] = [];
  if (params?.subject) queryParts.push(`subject=${encodeURIComponent(params.subject)}`);
  if (params?.body) queryParts.push(`body=${encodeURIComponent(params.body)}`);
  const query = queryParts.length > 0 ? `?${queryParts.join("&")}` : "";
  return `mailto:${encodeURIComponent(email)}${query}`;
}

let domPurifyHookInstalled = false;

/**
 * Sanitizador estricto compatible con Navegador (DOMPurify con hook nativo) y SSR (fail-closed escapado).
 */
export function sanitizarHtml(htmlString: string): string {
  if (!htmlString || typeof htmlString !== "string") return "";

  if (typeof window !== "undefined" && typeof DOMPurify?.sanitize === "function") {
    if (!domPurifyHookInstalled && typeof DOMPurify.addHook === "function") {
      DOMPurify.addHook("afterSanitizeAttributes", (node) => {
        if (node.tagName === "A") {
          const href = node.getAttribute("href") || "";
          const safeHref = sanitizarUrlSegura(href, { allowMailto: false, allowRelative: true });
          node.setAttribute("href", safeHref);
          node.setAttribute("target", "_blank");
          node.setAttribute("rel", "noopener noreferrer");
        }
      });
      domPurifyHookInstalled = true;
    }

    return DOMPurify.sanitize(htmlString, {
      ALLOWED_TAGS: ALLOWED_TAGS_LIST,
      ALLOWED_ATTR: ALLOWED_ATTR_LIST,
      ALLOW_DATA_ATTR: false,
      ALLOWED_URI_REGEXP: /^(?:https?:|\/(?!\/|\\)|#)/i,
    });
  }

  // En SSR (sin parser DOM): fail-closed escapando HTML completamente para evitar attribute breakout
  return escapeHtmlFallback(htmlString);
}

/**
 * Sanitiza cadenas de texto o Markdown ligero eliminando etiquetas HTML peligrosas
 * antes de ser procesadas por el formateador de noticias, reseñas o descripciones.
 */
export function sanitizarTextoEnriquecido(texto: string): string {
  if (!texto || typeof texto !== "string") return "";
  return texto
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, "")
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(?:javascript|vbscript|data)\s*:/gi, "")
    .replace(/\beval\s*\(/gi, "")
    .replace(/<\/?(?:script|iframe|object|embed|style|form|input|svg|math)\b[^>]*>/gi, "");
}
