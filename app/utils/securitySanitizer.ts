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

/**
 * Valida que una URL sea segura (impide protocolos javascript:, vbscript:, data:text/html, data:image/svg+xml).
 */
export function sanitizarUrlSegura(rawUrl: string): string {
  if (!rawUrl || typeof rawUrl !== "string") return "#";
  const trimmed = rawUrl.trim();
  const normalized = trimmed.replace(/[\u0000-\u001F\u007F-\u009F\s]+/g, "").toLowerCase();
  if (
    normalized.startsWith("javascript:") ||
    normalized.startsWith("vbscript:") ||
    normalized.startsWith("data:")
  ) {
    return "#";
  }
  if (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("mailto:") ||
    trimmed.startsWith("/") ||
    trimmed.startsWith("#")
  ) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

/**
 * Sanitizador estricto compatible con Navegador (DOMPurify) y SSR (lista blanca de tags + strip de atributos).
 */
export function sanitizarHtml(htmlString: string): string {
  if (!htmlString || typeof htmlString !== "string") return "";

  let clean = htmlString
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, "")
    .replace(/<(object|embed|style|form|input|button|textarea|meta|link|base|svg|math)\b[^>]*>/gi, "")
    .replace(/<\/(object|embed|style|form|input|button|textarea|meta|link|base|svg|math)>/gi, "")
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(?:javascript|vbscript|data)\s*:/gi, "blocked:")
    .replace(/\beval\s*\(/gi, "blocked_eval(");

  if (typeof window !== "undefined" && typeof DOMPurify?.sanitize === "function") {
    clean = DOMPurify.sanitize(clean, {
      ALLOWED_TAGS: ALLOWED_TAGS_LIST,
      ALLOWED_ATTR: ALLOWED_ATTR_LIST,
      ALLOW_DATA_ATTR: false,
    });
  } else {
    // En SSR: permitir únicamente tags de la lista blanca y despojar atributos peligrosos
    clean = clean.replace(
      /<(\/?)([a-zA-Z0-9-]+)(\s[^>]*)?>/g,
      (_fullMatch, slash: string, tagName: string, rawAttrs?: string) => {
        const lowerTag = tagName.toLowerCase();
        if (!ALLOWED_TAGS_LIST.includes(lowerTag)) {
          return "";
        }
        if (slash) {
          return `</${lowerTag}>`;
        }
        if (lowerTag === "a" && rawAttrs) {
          const hrefMatch = rawAttrs.match(/href\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
          const rawHref = hrefMatch ? hrefMatch[1] || hrefMatch[2] || hrefMatch[3] || "#" : "#";
          return `<a href="${sanitizarUrlSegura(rawHref)}" target="_blank" rel="noopener noreferrer">`;
        }
        return `<${lowerTag}>`;
      }
    );
  }

  clean = clean.replace(/<a\b([^>]*)>/gi, (_match, attrs: string) => {
    const hrefMatch = attrs.match(/href\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
    const rawHref = hrefMatch ? hrefMatch[1] || hrefMatch[2] || hrefMatch[3] || "#" : "#";
    const safeHref = sanitizarUrlSegura(rawHref);
    return `<a href="${safeHref}" target="_blank" rel="noopener noreferrer">`;
  });

  return clean;
}

/**
 * Sanitiza cadenas de texto o Markdown ligero eliminando etiquetas HTML maliciosas
 * antes de ser procesadas por el formateador de noticias, reseñas o descripciones del repositorio.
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
