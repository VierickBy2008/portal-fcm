import { z } from "zod";
import type { OrgulloItem } from "@/app/types/portal";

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

// Imágenes HTTP 200 verificadas y permitidas explícitamente por Content-Security-Policy (next.config.ts)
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

function decodeXmlEntities(raw: string): string {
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

function stripPublisherSuffix(title: string, publisher: string): string {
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

function detectUniversity(text: string): string {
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

function extractXmlTag(block: string, tag: string): string {
  const regex = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, "i");
  const match = block.match(regex);
  return match ? decodeXmlEntities(match[1]) : "";
}

function parseRssXml(xml: string): RawRssNewsItem[] {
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

        // Guardián anti-cruce de enlaces: verificar que el título curado comparta
        // palabras clave reales con la noticia fuente del mismo id.
        const stop = new Set(["para", "como", "esta", "este", "sobre", "entre", "desde", "hacia", "nivel", "mas", "con", "por", "los", "las", "del", "una", "unos", "unas", "peru", "estudiantes", "estudiante", "alumnos", "alumno", "ganan", "gana", "obtiene", "obtienen", "premio", "concurso", "universidad", "nacional"]);
        const srcWords = normalizeStr(source.titulo)
          .split(" ")
          .filter((w) => w.length >= 4 && !stop.has(w));
        const curWords = new Set(
          normalizeStr(entry.titulo)
            .split(" ")
            .filter((w) => w.length >= 4 && !stop.has(w))
        );
        const sharedCount = srcWords.filter((w) => curWords.has(w)).length;
        if (srcWords.length >= 2 && sharedCount === 0) {
          continue;
        }
        seenIds.add(entry.id);

        const photoUrl = pickCategoryPhoto(`${entry.titulo} ${entry.carrera_nombre} ${source.titulo}`);
        const slugHash = Buffer.from(source.guid).toString("base64url").slice(0, 14);

        published.push({
          id: `org-auto-${slugHash}`,
          titulo: source.titulo.slice(0, 160),
          subtitulo_categoria: entry.subtitulo_categoria.toUpperCase().slice(0, 42),
          estudiante: entry.estudiante,
          universidad: detectUniversity(`${source.titulo} ${source.snippet}`) !== "Universidades del Perú"
            ? detectUniversity(`${source.titulo} ${source.snippet}`)
            : entry.universidad,
          carrera_id: entry.carrera_id || "general",
          carrera_nombre: entry.carrera_nombre,
          descripcion: entry.descripcion,
          foto_url: photoUrl,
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

  // Deduplicar entre las distintas consultas RSS
  const seenKeys = new Set<string>();
  const uniqueRaw: RawRssNewsItem[] = [];
  for (const item of rawCollected) {
    const key = normalizeStr(item.titulo);
    if (!key || seenKeys.has(key)) continue;
    seenKeys.add(key);
    uniqueRaw.push(item);
  }

  // Filtrar estrictamente logros reales de universitarios peruanos y puntuar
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

  // Segunda verificación anti-duplicado contra existentes y entre los recién curados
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

  return {
    nuevosPublicados: finalNew,
    totalCandidatosRss: uniqueRaw.length,
    totalFiltradosLogro: scored.length,
    duplicadosOmitidos,
    modoCuracion,
    ejecutadoEn: new Date().toISOString(),
    advertencias,
  };
}
