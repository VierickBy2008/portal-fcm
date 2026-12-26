import type {
  AreaAcademica,
  Carrera,
  ColorTemaUnmsm,
  CursoMalla,
  FacultadUnmsm,
  UniversidadPeru,
} from "@/app/types/portal";

function sanitizarUrlHttp(url?: string): string {
  if (!url) return "";
  const trimmed = url.trim();
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return "";
    if (parsed.username || parsed.password) return "";
    return parsed.toString();
  } catch {
    return "";
  }
}

function sanitizarOriginUrl(raw?: string): string {
  if (!raw) return "";
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return "";
    if (parsed.username || parsed.password) return "";
    return parsed.origin;
  } catch {
    return "";
  }
}

function sanitizarColorCss(raw?: string, fallback = "#002855"): string {
  const limpio = String(raw || "").trim();
  return /^#[0-9a-fA-F]{3,8}$/.test(limpio) ? limpio : fallback;
}

function enteroSeguro(raw: unknown, fallback = 0): number {
  const n = Number(raw);
  return Number.isFinite(n) ? Math.trunc(n) : fallback;
}

function numeroSeguro(raw: unknown, fallback = 0): number {
  const n = Number(raw);
  return Number.isFinite(n) ? n : fallback;
}

interface PaletaDocumento {
  dark: string;
  primary: string;
  accent: string;
  softBg: string;
  softBorder: string;
  softText: string;
  gradient: string;
}

const PALETAS: Record<ColorTemaUnmsm, PaletaDocumento> = {
  blue: {
    dark: "#001833",
    primary: "#002855",
    accent: "#0284c7",
    softBg: "#eff6ff",
    softBorder: "#bfdbfe",
    softText: "#1e40af",
    gradient: "linear-gradient(135deg, #001833 0%, #002855 55%, #0369a1 100%)",
  },
  indigo: {
    dark: "#141136",
    primary: "#312e81",
    accent: "#4f46e5",
    softBg: "#eef2ff",
    softBorder: "#c7d2fe",
    softText: "#3730a3",
    gradient: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 55%, #4338ca 100%)",
  },
  red: {
    dark: "#3b070c",
    primary: "#8B1515",
    accent: "#dc2626",
    softBg: "#fef2f2",
    softBorder: "#fecaca",
    softText: "#991b1b",
    gradient: "linear-gradient(135deg, #2b070c 0%, #7f1d1d 55%, #b91c1c 100%)",
  },
  orange: {
    dark: "#3b1506",
    primary: "#9a3412",
    accent: "#ea580c",
    softBg: "#fff7ed",
    softBorder: "#fed7aa",
    softText: "#9a3412",
    gradient: "linear-gradient(135deg, #2c1005 0%, #9a3412 55%, #d97706 100%)",
  },
  emerald: {
    dark: "#022c22",
    primary: "#065f46",
    accent: "#10b981",
    softBg: "#ecfdf5",
    softBorder: "#a7f3d0",
    softText: "#065f46",
    gradient: "linear-gradient(135deg, #022c22 0%, #065f46 55%, #059669 100%)",
  },
  teal: {
    dark: "#042f2e",
    primary: "#115e59",
    accent: "#0d9488",
    softBg: "#f0fdfa",
    softBorder: "#99f6e4",
    softText: "#115e59",
    gradient: "linear-gradient(135deg, #042f2e 0%, #115e59 55%, #0d9488 100%)",
  },
  purple: {
    dark: "#2e1065",
    primary: "#5b21b6",
    accent: "#7c3aed",
    softBg: "#f5f3ff",
    softBorder: "#ddd6fe",
    softText: "#5b21b6",
    gradient: "linear-gradient(135deg, #1e0a42 0%, #4c1d95 55%, #7c3aed 100%)",
  },
};

function escapeHtml(texto?: string | number | null): string {
  return String(texto ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function obtenerPaleta(color?: ColorTemaUnmsm): PaletaDocumento {
  if (color && PALETAS[color]) return PALETAS[color];
  return PALETAS.blue;
}

function urlSeguraParaImg(url?: string): string {
  const limpia = (url || "").trim();
  const fallback =
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80";
  if (!limpia || /[\u0000-\u001F\u007F]/.test(limpia)) return fallback;
  if (
    limpia.startsWith("/") &&
    !limpia.startsWith("//") &&
    !limpia.startsWith("/\\")
  ) {
    return escapeHtml(limpia);
  }
  if (/^data:image\/(?:png|jpeg|jpg|webp|avif);base64,[A-Za-z0-9+/=\s]+$/i.test(limpia)) {
    return escapeHtml(limpia);
  }
  const httpSafe = sanitizarUrlHttp(limpia);
  if (httpSafe) {
    return escapeHtml(httpSafe);
  }
  return fallback;
}

function obtenerPlanAnio(carrera: Carrera): string {
  if (carrera.plan_estudios_anio && carrera.plan_estudios_anio.trim()) {
    return carrera.plan_estudios_anio.trim();
  }
  if (
    [
      "educacion-fisica",
      "educacion-primaria",
      "economia",
      "economia-publica",
      "economia-internacional",
      "arqueologia",
    ].includes(carrera.id)
  ) {
    return "2025";
  }
  if (
    [
      "medicina-humana",
      "enfermeria",
      "nutricion",
      "obstetricia",
      "tecnologia-medica",
      "odontologia",
      "ciencias-biologicas",
      "genetica-y-biotecnologia",
      "microbiologia-y-parasitologia",
      "ciencia-politica",
      "derecho",
      "antropologia",
      "historia",
      "sociologia",
      "trabajo-social",
      "psicologia-organizacional",
    ].includes(carrera.id)
  ) {
    return "2024";
  }
  if (
    [
      "ingenieria-de-sistemas",
      "ingenieria-de-software",
      "ciencia-de-la-computacion-fisi",
      "ingenieria-metalurgica",
      "ingenieria-geografica",
      "ingenieria-geologica",
      "ingenieria-de-minas",
      "ingenieria-ambiental",
      "ingenieria-civil",
      "administracion",
      "administracion-de-turismo",
      "administracion-negocios-internacionales",
      "marketing",
      "presupuesto-finanzas-publicas",
      "educacion-inicial",
      "geografia",
      "filosofia",
      "linguistica",
      "literatura",
      "arte",
      "bibliotecologia-ciencias-informacion",
      "comunicacion-social",
      "conservacion-y-restauracion",
      "danza",
      "lenguas-traduccion-e-interpretacion",
    ].includes(carrera.id)
  ) {
    return "2023";
  }
  if (
    [
      "ingenieria-electrica",
      "ingenieria-electronica",
      "ingenieria-de-telecomunicaciones",
      "ingenieria-biomedica",
      "psicologia",
    ].includes(carrera.id)
  ) {
    return "2022";
  }
  if (
    [
      "farmacia-y-bioquimica",
      "ciencia-de-los-alimentos",
      "toxicologia",
      "quimica",
      "ingenieria-quimica",
      "ingenieria-agroindustrial",
      "fisica",
      "ingenieria-mecanica-de-fluidos",
    ].includes(carrera.id)
  ) {
    return "2018";
  }
  return "2026";
}

function obtenerCiclosDinamicos(cursos: CursoMalla[]): number[] {
  if (cursos.length === 0) return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const unicos = Array.from(
    new Set(
      cursos
        .map((c) => enteroSeguro(c.ciclo, 0))
        .filter((n) => n >= 1 && n <= 20)
    )
  ).sort((a, b) => a - b);
  if (unicos.length === 0) return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const maxC = unicos[unicos.length - 1] || 10;
  if (maxC > 10) return unicos;
  const credC9 = cursos
    .filter((c) => enteroSeguro(c.ciclo) === 9)
    .reduce((acc, c) => acc + numeroSeguro(c.creditos), 0);
  if (maxC === 9 && credC9 >= 30) return [1, 2, 3, 4, 5, 6, 7, 8, 9];
  return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
}

function etiquetaSemestre(num: number): string {
  const mapa: Record<number, string> = {
    1: "1er Sem",
    2: "2do Sem",
    3: "3er Sem",
    4: "4to Sem",
    5: "5to Sem",
    6: "6to Sem",
    7: "7mo Sem",
    8: "8vo Sem",
    9: "9no Sem",
    10: "10mo Sem",
    11: "11vo Sem",
    12: "12vo Sem",
    13: "13vo Sem",
    14: "14vo Sem",
  };
  return mapa[num] || `Ciclo ${num}`;
}

function obtenerSiglaCarrera(carrera: Carrera): string {
  const mapa: Record<string, string> = {
    "computacion-cientifica": "MC",
    matematica: "MAT",
    estadistica: "EST",
    "investigacion-operativa": "IO",
    "medicina-humana": "MED",
    enfermeria: "ENF",
    nutricion: "NUT",
    obstetricia: "OBS",
    "tecnologia-medica": "TM",
    derecho: "DER",
    "ciencia-politica": "CP",
    filosofia: "FIL",
    linguistica: "LIN",
    literatura: "LIT",
    arte: "ART",
    "bibliotecologia-ciencias-informacion": "BIB",
    "comunicacion-social": "COM",
    "conservacion-y-restauracion": "CYR",
    danza: "DNZ",
    "lenguas-traduccion-e-interpretacion": "LTI",
    "farmacia-y-bioquimica": "FYB",
    "ciencia-de-los-alimentos": "CAL",
    toxicologia: "TOX",
    odontologia: "ODO",
    quimica: "QUI",
    "ingenieria-quimica": "IQ",
    "ingenieria-agroindustrial": "IAG",
    administracion: "ADM",
    "administracion-de-turismo": "TUR",
    "administracion-negocios-internacionales": "ANI",
    "educacion-inicial": "EDI",
    "educacion-primaria": "EDP",
    "educacion-fisica": "EDF",
    marketing: "MKT",
    "ciencias-biologicas": "BIO",
    "genetica-y-biotecnologia": "GYB",
    "microbiologia-y-parasitologia": "MYP",
    fisica: "FIS",
    "ingenieria-mecanica-de-fluidos": "IMF",
    economia: "ECO",
    "economia-publica": "ECP",
    "economia-internacional": "ECI",
    "presupuesto-finanzas-publicas": "PFP",
    contabilidad: "CON",
    "gestion-tributaria": "GTR",
    "auditoria-empresarial-sector-publico": "AUD",
    antropologia: "ANT",
    arqueologia: "ARQ",
    geografia: "GEG",
    historia: "HIS",
    sociologia: "SOC",
    "trabajo-social": "TRS",
    "psicologia-organizacional": "POG",
    psicologia: "PSI",
    "ingenieria-de-sistemas": "IS",
    "ingenieria-de-software": "SW",
    "ciencia-de-la-computacion-fisi": "CC",
    "ingenieria-industrial": "IND",
    "ingenieria-electrica": "ELE",
    "ingenieria-electronica": "ELN",
    "ingenieria-biomedica": "IB",
    "ingenieria-seguridad-salud-trabajo": "SST",
    "ingenieria-de-transportes-y-sistemas-ferroviarios": "TSF",
    "ingenieria-en-logistica-y-cadena-de-suministros-digital": "ILC",
    "ingenieria-textil-y-confecciones": "TXT",
    "ingenieria-de-telecomunicaciones": "TEL",
    "ingenieria-metalurgica": "MET",
    "ingenieria-geografica": "GEO",
    "ingenieria-geologica": "IGL",
    "ingenieria-de-minas": "MIN",
    "ingenieria-ambiental": "AMB",
    "ingenieria-civil": "CIV",
  };
  if (mapa[carrera.id]) return mapa[carrera.id];
  const palabras = carrera.nombre
    .replace(/de|del|la|las|los|y|en|e|el/gi, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return palabras
    .slice(0, 3)
    .map((p) => p[0].toUpperCase())
    .join("") || "UNMSM";
}

function resumenCursosPorCiclo(cursos: CursoMalla[], ciclo: number): {
  obligatorios: CursoMalla[];
  electivos: CursoMalla[];
  creditosOblig: number;
} {
  const delCiclo = cursos.filter((c) => c.ciclo === ciclo);
  const obligatorios = delCiclo.filter((c) => c.tipo_curso !== "E");
  const electivos = delCiclo.filter((c) => c.tipo_curso === "E");
  const creditosOblig = obligatorios.reduce((acc, c) => acc + c.creditos, 0);
  return { obligatorios, electivos, creditosOblig };
}

/**
 * Clasifica cada asignatura para colorear las cajas del póster al estilo oficial FCM (SPC / ACM-IEEE).
 */
function clasificarAreaCurso(cur: CursoMalla): {
  clave: "generales" | "ciencias" | "nucleo" | "gestion" | "tesis";
  label: string;
  bg: string;
  border: string;
  headBg: string;
} {
  const n = cur.nombre_curso.toUpperCase();
  if (cur.ciclo <= 2 && /(REDAC|MÉTODO|METODO|DESARROLLO PERSONAL|REALIDAD NACIONAL|AMBIENTE|INVESTIGACIÓN FORMATIVA|INVESTIGACION FORMATIVA|INGLÉS|INGLES|QUECHUA|DANZA|MÚSICA|MUSICA|CINE|CULTURAL|CIUDADANÍA|LENGUAJE|GÉNERO|ETICA|ÉTICA|ESTUDIO)/.test(n)) {
    return { clave: "generales", label: "Estudios Generales", bg: "#f1f5f9", border: "#64748b", headBg: "#cbd5e1" };
  }
  if (/(TESIS|PROYECTO DE FIN|PRÁCTICA PRE|PRACTICA PRE|SEMINARIO|METODOLOGÍA DE LA INVESTIGACIÓN|METODOLOGIA DE LA INVESTIGACION|TRABAJO DE INVESTIG)/.test(n)) {
    return { clave: "tesis", label: "Tesis / Proyecto", bg: "#ecfeff", border: "#0891b2", headBg: "#bae6fd" };
  }
  if (/(CÁLCULO|CALCULO|ÁLGEBRA|ALGEBRA|FÍSICA|FISICA|QUÍMICA|QUIMICA|BIOLOGÍA|BIOLOGIA|ECUACIONES|VARIABLE COMPLEJA|MÉTODOS NUMÉRICOS|METODOS NUMERICOS|TERMODINÁMICA|TERMODINAMICA|FISICOQUÍMICA|FISICOQUIMICA|ESTADÍSTICA|ESTADISTICA|PROBABILIDAD|DISCRETA|MATEMÁTICA|MATEMATICA|ÓPTICA|OPTICA|FLUIDOS|CAMPOS ELECTROMAG|ELECTROMAGNET)/.test(n)) {
    return { clave: "ciencias", label: "Ciencias / Fundamentos", bg: "#fef2f2", border: "#b91c1c", headBg: "#fecaca" };
  }
  if (/(ECONOMÍA|ECONOMIA|CONTABILIDAD|FINANZAS|COSTOS|ADMINISTRACIÓN|ADMINISTRACION|ORGANIZACIÓN|ORGANIZACION|MARKETING|GESTIÓN|GESTION|GERENCIA|EMPRENDIMIENTO|ÉTICA|ETICA|LEGISLACIÓN|LEGISLACION|AUDITORÍA|AUDITORIA|CALIDAD|PROYECTOS|COMERCIO|POLÍTICAS|POLITICAS|PLANIFICACIÓN|PLANIFICACION|SOCIOLOGÍA|SOCIOLOGIA|PSICOLOGÍA|PSICOLOGIA|ESTRATEG|LOGÍSTICA|LOGISTICA)/.test(n)) {
    return { clave: "gestion", label: "Gestión / Ingeniería Aplicada", bg: "#fefce8", border: "#ca8a04", headBg: "#fef08a" };
  }
  return { clave: "nucleo", label: "Especialidad / Núcleo", bg: "#eff6ff", border: "#1d4ed8", headBg: "#bfdbfe" };
}

function generarPieSvg(slices: { label: string; value: number; color: string }[], size = 92): string {
  const total = slices.reduce((acc, s) => acc + s.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 4;
  let anguloActual = -Math.PI / 2;
  const paths = slices
    .filter((s) => s.value > 0)
    .map((s) => {
      const frac = s.value / total;
      const delta = frac * Math.PI * 2;
      const x1 = cx + r * Math.cos(anguloActual);
      const y1 = cy + r * Math.sin(anguloActual);
      const x2 = cx + r * Math.cos(anguloActual + delta);
      const y2 = cy + r * Math.sin(anguloActual + delta);
      const largeArc = delta > Math.PI ? 1 : 0;
      const d =
        frac >= 0.999
          ? `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r} Z`
          : `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
      anguloActual += delta;
      return `<path d="${d}" fill="${s.color}" stroke="#ffffff" stroke-width="1" />`;
    })
    .join("");

  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${paths}</svg>`;
}

/**
 * Genera un Tríptico Oficial A4 Doble Cara (297mm × 210mm, 6 paneles)
 * sincronizado en tiempo real con los datos editables del CMS y la malla curricular.
 */
export function generarHtmlTripticoOficial(params: {
  carrera: Carrera;
  cursos: CursoMalla[];
  facultad?: FacultadUnmsm;
  area?: AreaAcademica;
  originUrl?: string;
}): string {
  const { carrera, cursos, facultad, area, originUrl = "" } = params;
  const safeOrigin = sanitizarOriginUrl(originUrl);
  const pal = obtenerPaleta(carrera.color_tema);
  const planAnio = obtenerPlanAnio(carrera);
  const nombreFacultad = facultad?.nombre || "Universidad Nacional Mayor de San Marcos";
  const codigoFacultad = facultad?.codigo || "UNMSM";
  const nombreArea = area ? `Área ${area.letra} • ${area.nombre_corto}` : "Pregrado UNMSM";
  const escudoSrc = escapeHtml(`${safeOrigin}/unmsm-escudo.svg`);
  const pilares = (carrera.pilares_bento && carrera.pilares_bento.length > 0
    ? carrera.pilares_bento
    : ["Formación Científica", "Especialización Profesional", "Investigación Aplicada"]
  ).slice(0, 4);

  const ciclosTriptico = obtenerCiclosDinamicos(cursos);
  const mitadTriptico = Math.ceil(ciclosTriptico.length / 2);
  const ciclosCol1 = ciclosTriptico.slice(0, mitadTriptico);
  const ciclosCol2 = ciclosTriptico.slice(mitadTriptico);

  const obligatoriosTotales = cursos.filter((c) => c.tipo_curso !== "E");
  const electivosTotales = cursos.filter((c) => c.tipo_curso === "E");
  const creditosCalculados = obligatoriosTotales.reduce(
    (acc, c) => acc + numeroSeguro(c.creditos),
    0
  );
  const creditosMostrar =
    enteroSeguro(carrera.creditos_bento, 0) || Math.round(creditosCalculados) || 210;

  const renderColumnaCiclos = (ciclos: number[]) =>
    ciclos
      .map((numCiclo) => {
        const cicloInt = enteroSeguro(numCiclo, 1);
        const { obligatorios, electivos, creditosOblig } = resumenCursosPorCiclo(cursos, cicloInt);
        const listaMostrar = obligatorios.slice(0, 8);
        const extraElectivos =
          electivos.length > 0
            ? `<div class="course-row electivo-note"><span class="code">+${electivos.length}E</span><span class="cname">Electivos disponibles (${electivos
                .slice(0, 2)
                .map((e) => escapeHtml(e.nombre_curso))
                .join(", ")}${electivos.length > 2 ? "..." : ""})</span></div>`
            : "";
        const itemsHtml =
          listaMostrar.length > 0
            ? listaMostrar
                .map(
                  (c) => `
                <div class="course-row">
                  <span class="code">${escapeHtml(c.codigo)}</span>
                  <span class="cname">${escapeHtml(c.nombre_curso)}</span>
                  <span class="cred">${numeroSeguro(c.creditos).toFixed(0)}c</span>
                </div>`
                )
                .join("") + extraElectivos
            : `<div class="course-empty">Plan curricular oficial en actualización en el CMS institucional.</div>`;

        return `
          <div class="cycle-box">
            <div class="cycle-head">
              <strong>CICLO ${cicloInt}</strong>
              <span>${obligatorios.length > 0 ? `${numeroSeguro(creditosOblig).toFixed(0)} cr.` : `Plan ${escapeHtml(planAnio)}`}</span>
            </div>
            <div class="cycle-body">${itemsHtml}</div>
          </div>`;
      })
      .join("");

  const nombreEsc = escapeHtml(carrera.nombre);
  const codigoEsc = escapeHtml(carrera.codigo_escuela || "UNMSM");
  const subtituloEsc = escapeHtml(carrera.subtitulo_bento || "Escuela Profesional Oficial • UNMSM");

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Tríptico Oficial — ${nombreEsc} (Plan ${planAnio}) | ${escapeHtml(nombreFacultad)} UNMSM</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@600;700&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    @page { size: 297mm 210mm; margin: 0; }
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      background: #0b1320;
      color: #0f172a;
      padding: 64px 12px 40px 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 28px;
    }
    .toolbar-no-print {
      position: fixed; top: 0; left: 0; right: 0; height: 54px;
      background: rgba(7, 25, 51, 0.96); backdrop-filter: blur(10px);
      border-bottom: 2px solid ${pal.accent};
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 24px; z-index: 9999; color: #ffffff;
      box-shadow: 0 4px 20px rgba(0,0,0,0.45);
    }
    .toolbar-title { font-size: 13px; font-weight: 800; display: flex; align-items: center; gap: 10px; }
    .toolbar-badge { background: ${pal.accent}; color: #fff; font-size: 11px; padding: 3px 9px; border-radius: 999px; font-family: 'JetBrains Mono', monospace; }
    .toolbar-btn {
      background: ${pal.gradient}; color: #fff; border: 1px solid rgba(255,255,255,0.25);
      padding: 8px 18px; border-radius: 10px; font-size: 12px; font-weight: 800;
      cursor: pointer; display: flex; align-items: center; gap: 8px;
    }
    .sheet {
      width: 297mm; height: 210mm; position: relative; overflow: hidden;
      display: grid; grid-template-columns: 99mm 99mm 99mm;
      background: #ffffff; page-break-after: always; break-after: page;
      box-shadow: 0 20px 50px rgba(0,0,0,0.55); border-radius: 4px;
    }
    .fold-line-1, .fold-line-2 {
      position: absolute; top: 0; bottom: 0; width: 0;
      border-right: 1px dashed rgba(148,163,184,0.35); z-index: 50; pointer-events: none;
    }
    .fold-line-1 { left: 99mm; }
    .fold-line-2 { left: 198mm; }

    .ext-col-1 {
      background: radial-gradient(#cbd5e1 0.7px, transparent 0.7px) 0 0 / 13px 13px, linear-gradient(180deg, #fff 0%, #f8fafc 100%);
      padding: 9mm 7.5mm 8mm 8mm;
      display: flex; flex-direction: column; justify-content: space-between; position: relative;
    }
    .ext-col-1::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 3.5mm; background: ${pal.gradient}; }
    .sec-tag { font-size: 7.5pt; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: ${pal.accent}; margin-bottom: 1.5mm; }
    .sec-h { font-size: 13pt; font-weight: 900; color: ${pal.dark}; line-height: 1.15; margin-bottom: 3mm; }
    .sec-p { font-size: 8.2pt; line-height: 1.45; color: #334155; text-align: justify; }
    .pillars { display: flex; flex-direction: column; gap: 2.5mm; margin-top: 2mm; }
    .pillar-card {
      background: #fff; border: 1px solid ${pal.softBorder}; border-left: 3.5px solid ${pal.accent};
      border-radius: 6px; padding: 2.4mm 3mm; display: flex; align-items: center; gap: 2.5mm;
      box-shadow: 0 1px 3px rgba(15,23,42,0.05);
    }
    .pillar-num {
      width: 5.5mm; height: 5.5mm; border-radius: 50%; background: ${pal.primary}; color: #fff;
      font-size: 7.5pt; font-weight: 900; display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .pillar-title { font-size: 8.4pt; font-weight: 800; color: #0f172a; }
    .vision-box {
      background: ${pal.softBg}; border: 1px solid ${pal.softBorder}; border-radius: 8px; padding: 3.2mm;
    }
    .vision-box h4 { font-size: 8pt; font-weight: 900; text-transform: uppercase; color: ${pal.softText}; margin-bottom: 1mm; }
    .vision-box p { font-size: 7.8pt; line-height: 1.4; color: #1e293b; }

    .ext-col-2 {
      background: #f8fafc; padding: 9mm 7.5mm 8mm 7.5mm;
      display: flex; flex-direction: column; justify-content: space-between; position: relative;
      border-left: 1px solid #e2e8f0; border-right: 1px solid #e2e8f0;
    }
    .ext-col-2::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 3.5mm; background: #002855; }
    .brand-mini { display: flex; align-items: center; gap: 3mm; padding-bottom: 3mm; border-bottom: 1.5px solid #e2e8f0; }
    .brand-mini img { width: 11mm; height: 11mm; object-fit: contain; }
    .brand-mini .u { font-size: 7pt; font-weight: 800; color: #8B1515; text-transform: uppercase; letter-spacing: 0.5px; }
    .brand-mini .f { font-size: 9pt; font-weight: 900; color: #002855; line-height: 1.15; }
    .info-card-dark {
      background: ${pal.gradient}; color: #fff; border-radius: 10px; padding: 4mm;
      display: flex; flex-direction: column; gap: 2.5mm;
    }
    .info-row { border-bottom: 1px solid rgba(255,255,255,0.16); padding-bottom: 2mm; }
    .info-row:last-child { border-bottom: none; padding-bottom: 0; }
    .info-row .lbl { font-size: 6.8pt; text-transform: uppercase; letter-spacing: 0.8px; color: #fde68a; font-weight: 700; display: block; }
    .info-row .val { font-size: 8.8pt; font-weight: 800; color: #ffffff; }
    .stats-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2.5mm; }
    .stat-tile { background: #fff; border: 1px solid #cbd5e1; border-radius: 8px; padding: 2.8mm; text-align: center; }
    .stat-tile strong { display: block; font-size: 13pt; font-weight: 900; color: ${pal.primary}; font-family: 'JetBrains Mono', monospace; }
    .stat-tile span { font-size: 7pt; font-weight: 700; color: #475569; text-transform: uppercase; }
    .contact-footer {
      background: #002855; color: #e2e8f0; border-radius: 8px; padding: 3.5mm; font-size: 7.4pt; line-height: 1.45;
      border-bottom: 3px solid #f59e0b;
    }
    .contact-footer strong { color: #ffffff; display: block; font-size: 8pt; margin-bottom: 1mm; }

    .ext-col-3 {
      position: relative; background: ${pal.dark}; color: #ffffff; overflow: hidden;
      display: flex; flex-direction: column; justify-content: space-between; padding: 9mm 8mm 8mm 8mm;
    }
    .cover-photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0.38; }
    .cover-overlay { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,24,51,0.88) 0%, rgba(0,40,85,0.58) 45%, ${pal.dark} 96%); }
    .cover-top, .cover-mid, .cover-bot { position: relative; z-index: 10; }
    .cover-top { display: flex; align-items: center; justify-content: space-between; gap: 3mm; }
    .cover-shield { display: flex; align-items: center; gap: 2.5mm; }
    .cover-shield img { width: 12mm; height: 12mm; object-fit: contain; filter: drop-shadow(0 2px 6px rgba(0,0,0,0.5)); }
    .cover-shield .t1 { font-size: 6.5pt; font-weight: 800; letter-spacing: 1px; color: #fde68a; text-transform: uppercase; }
    .cover-shield .t2 { font-size: 8pt; font-weight: 900; color: #fff; line-height: 1.15; }
    .cover-code {
      font-family: 'JetBrains Mono', monospace; font-size: 8pt; font-weight: 800;
      background: rgba(255,255,255,0.16); border: 1px solid rgba(255,255,255,0.35);
      padding: 1.5mm 2.8mm; border-radius: 6px;
    }
    .cover-mid { margin: auto 0; padding: 4mm 0; }
    .cover-area-pill {
      display: inline-block; font-size: 7.2pt; font-weight: 800; text-transform: uppercase; letter-spacing: 0.8px;
      background: ${pal.accent}; color: #fff; padding: 1.2mm 3mm; border-radius: 999px; margin-bottom: 3.5mm;
    }
    .cover-fac { font-size: 8.5pt; font-weight: 700; color: #cbd5e1; text-transform: uppercase; letter-spacing: 0.6px; margin-bottom: 2mm; }
    .cover-title { font-size: 20pt; font-weight: 900; line-height: 1.08; letter-spacing: -0.5px; color: #ffffff; margin-bottom: 3.5mm; text-shadow: 0 3px 12px rgba(0,0,0,0.45); }
    .cover-sub { font-size: 8.8pt; line-height: 1.4; color: #e2e8f0; border-left: 3px solid #f59e0b; padding-left: 3mm; }
    .cover-bot {
      border-top: 1px solid rgba(255,255,255,0.22); padding-top: 3mm;
      display: flex; align-items: center; justify-content: space-between; font-size: 7.2pt; font-weight: 700; color: #fde68a;
    }

    .int-col-1 {
      background: #ffffff; padding: 8.5mm 7mm 8mm 8mm;
      display: flex; flex-direction: column; justify-content: space-between; position: relative;
    }
    .int-col-1::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 3.5mm; background: ${pal.gradient}; }
    .int-block { margin-bottom: 3mm; }
    .int-block h3 {
      font-size: 9pt; font-weight: 900; color: ${pal.primary}; text-transform: uppercase;
      letter-spacing: 0.4px; border-bottom: 1.5px solid ${pal.softBorder}; padding-bottom: 1mm; margin-bottom: 1.8mm;
    }
    .int-block p { font-size: 8pt; line-height: 1.42; color: #1e293b; text-align: justify; }
    .int-highlight { background: ${pal.softBg}; border-left: 3px solid ${pal.accent}; padding: 2.8mm 3.2mm; border-radius: 6px; }

    .int-col-malla {
      background: #f8fafc; padding: 7.5mm 5.5mm 7mm 5.5mm;
      display: flex; flex-direction: column; gap: 2mm; position: relative;
      border-left: 1px solid #e2e8f0;
    }
    .int-col-malla::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 3.5mm; background: #002855; }
    .malla-banner {
      background: ${pal.gradient}; color: #fff; padding: 2mm 3mm; border-radius: 6px;
      display: flex; align-items: center; justify-content: space-between; font-size: 7.5pt; font-weight: 800;
      text-transform: uppercase; letter-spacing: 0.5px;
    }
    .cycle-box { background: #ffffff; border: 1px solid #cbd5e1; border-radius: 5px; overflow: hidden; }
    .cycle-head {
      background: #002855; color: #fff; padding: 1mm 2.2mm; display: flex; justify-content: space-between;
      font-size: 6.8pt; letter-spacing: 0.4px;
    }
    .cycle-head span { color: #fde68a; font-family: 'JetBrains Mono', monospace; font-weight: 700; }
    .cycle-body { padding: 1mm 2mm; display: flex; flex-direction: column; gap: 0.6mm; }
    .course-row {
      display: grid; grid-template-columns: 15mm 1fr 7mm; gap: 1.2mm; align-items: baseline;
      font-size: 6.1pt; line-height: 1.18; border-bottom: 1px dotted #e2e8f0; padding-bottom: 0.4mm;
    }
    .course-row:last-child { border-bottom: none; padding-bottom: 0; }
    .course-row .code { font-family: 'JetBrains Mono', monospace; font-weight: 700; color: ${pal.primary}; font-size: 5.8pt; }
    .course-row .cname { color: #0f172a; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .course-row .cred { font-family: 'JetBrains Mono', monospace; font-weight: 700; color: #64748b; text-align: right; font-size: 5.8pt; }
    .course-row.electivo-note { grid-template-columns: 15mm 1fr; background: #f5f3ff; padding: 0.5mm 1mm; border-radius: 3px; }
    .course-row.electivo-note .code { color: #6d28d9; }
    .course-empty { font-size: 6.5pt; color: #64748b; font-style: italic; padding: 1.5mm 0; }

    @media print {
      body { background: #fff; padding: 0; display: block; }
      .toolbar-no-print { display: none !important; }
      .sheet { box-shadow: none; border-radius: 0; margin: 0; }
    }
  </style>
</head>
<body>
  <div class="toolbar-no-print">
    <div class="toolbar-title">
      <span>📄 Tríptico Oficial UNMSM — E.P. de ${nombreEsc}</span>
      <span class="toolbar-badge">${codigoEsc} • Plan ${escapeHtml(planAnio)} • ${escapeHtml(codigoFacultad)}</span>
    </div>
    <button class="toolbar-btn" onclick="window.print()">🖨️ Imprimir / Guardar Tríptico PDF (A4 Doble Cara)</button>
  </div>

  <!-- HOJA 1: CARA EXTERNA (SOLAPA | CONTRAPORTADA | PORTADA) -->
  <div class="sheet">
    <div class="fold-line-1"></div>
    <div class="fold-line-2"></div>

    <div class="ext-col-1">
      <div>
        <div class="sec-tag">Diferenciadores San Marcos</div>
        <h2 class="sec-h">¿Por qué estudiar ${nombreEsc}?</h2>
        <p class="sec-p">${escapeHtml(carrera.por_que_estudiar)}</p>
      </div>

      <div>
        <div class="sec-tag">Ejes de Especialización</div>
        <div class="pillars">
          ${pilares
            .map(
              (p, i) => `
            <div class="pillar-card">
              <span class="pillar-num">0${i + 1}</span>
              <span class="pillar-title">${escapeHtml(p)}</span>
            </div>`
            )
            .join("")}
        </div>
      </div>

      <div class="vision-box">
        <h4>Visión Institucional de la Escuela</h4>
        <p>${escapeHtml(carrera.vision_carrera)}</p>
      </div>
    </div>

    <div class="ext-col-2">
      <div class="brand-mini">
        <img src="${escudoSrc}" alt="Escudo UNMSM" onerror="this.style.display='none'" />
        <div>
          <div class="u">Universidad Nacional Mayor de San Marcos</div>
          <div class="f">${escapeHtml(nombreFacultad)}</div>
        </div>
      </div>

      <div class="info-card-dark">
        <div class="info-row">
          <span class="lbl">Grado Académico Oficial</span>
          <span class="val">${escapeHtml(carrera.grado_academico)}</span>
        </div>
        <div class="info-row">
          <span class="lbl">Título Profesional</span>
          <span class="val">${escapeHtml(carrera.titulo_profesional)}</span>
        </div>
        <div class="info-row">
          <span class="lbl">Área Académica & Facultad</span>
          <span class="val">${escapeHtml(nombreArea)} — ${escapeHtml(codigoFacultad)}</span>
        </div>
        <div class="info-row">
          <span class="lbl">Duración y Plan de Estudios</span>
          <span class="val">${escapeHtml(carrera.duracion_bento || "5 años • 10 ciclos")} (Plan ${escapeHtml(planAnio)})</span>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-tile">
          <strong>${creditosMostrar}</strong>
          <span>Créditos Totales</span>
        </div>
        <div class="stat-tile">
          <strong>${cursos.length || 60}</strong>
          <span>Cursos en Malla</span>
        </div>
      </div>

      <div class="contact-footer">
        <strong>Campus Digital Universitario UNMSM</strong>
        <div>📍 Ciudad Universitaria: Av. Carlos Germán Amezaga #375, Lima</div>
        <div>📞 Central Telefónica: (01) 619-7000 • informes@unmsm.edu.pe</div>
        <div>🌐 Portal Web: https://portal-fcm.vercel.app</div>
      </div>
    </div>

    <div class="ext-col-3">
      <img class="cover-photo" src="${urlSeguraParaImg(carrera.imagen_referencial_url)}" alt="${nombreEsc}" />
      <div class="cover-overlay"></div>

      <div class="cover-top">
        <div class="cover-shield">
          <img src="${escudoSrc}" alt="UNMSM" onerror="this.style.display='none'" />
          <div>
            <div class="t1">Decana de América • 1551</div>
            <div class="t2">UNMSM</div>
          </div>
        </div>
        <span class="cover-code">${codigoEsc}</span>
      </div>

      <div class="cover-mid">
        <span class="cover-area-pill">${escapeHtml(nombreArea)}</span>
        <div class="cover-fac">${escapeHtml(nombreFacultad)}</div>
        <h1 class="cover-title">Escuela Profesional de ${nombreEsc}</h1>
        <p class="cover-sub">${subtituloEsc}</p>
      </div>

      <div class="cover-bot">
        <span>PLAN DE ESTUDIOS ${escapeHtml(planAnio)}</span>
        <span>UNMSM • LIMA</span>
      </div>
    </div>
  </div>

  <!-- HOJA 2: CARA INTERNA (PERFIL | MALLA I-V | MALLA VI-X) -->
  <div class="sheet">
    <div class="fold-line-1"></div>
    <div class="fold-line-2"></div>

    <div class="int-col-1">
      <div>
        <div class="int-block">
          <h3>Presentación de la Carrera</h3>
          <p>${escapeHtml(carrera.descripcion)}</p>
        </div>

        <div class="int-block">
          <h3>Perfil del Egresado</h3>
          <p>${escapeHtml(carrera.perfil_egreso)}</p>
        </div>

        <div class="int-block">
          <h3>Campo Laboral y Proyección</h3>
          <p>${escapeHtml(carrera.campo_laboral)}</p>
        </div>
      </div>

      <div class="int-highlight">
        <div style="font-size:7.6pt;font-weight:900;color:${pal.primary};text-transform:uppercase;margin-bottom:1mm;">
          Estructura Curricular • Plan ${escapeHtml(planAnio)}
        </div>
        <div style="font-size:7.4pt;color:#334155;line-height:1.4;">
          <strong>${obligatoriosTotales.length}</strong> asignaturas obligatorias y <strong>${electivosTotales.length}</strong> cursos electivos distribuidos en ${ciclosTriptico.length} ciclos académicos (${creditosMostrar} créditos).
        </div>
      </div>
    </div>

    <div class="int-col-malla">
      <div class="malla-banner">
        <span>Malla Plan ${escapeHtml(planAnio)} • Ciclos ${ciclosCol1[0] || 1} – ${ciclosCol1[ciclosCol1.length - 1] || 5}</span>
        <span>${codigoEsc}</span>
      </div>
      ${renderColumnaCiclos(ciclosCol1)}
    </div>

    <div class="int-col-malla">
      <div class="malla-banner">
        <span>Malla Plan ${escapeHtml(planAnio)} • Ciclos ${ciclosCol2[0] || 6} – ${ciclosCol2[ciclosCol2.length - 1] || 10}</span>
        <span>${creditosMostrar} cr.</span>
      </div>
      ${renderColumnaCiclos(ciclosCol2)}
    </div>
  </div>
</body>
</html>`;
}

/**
 * Genera el Póster Curricular Oficial UNMSM fiel al estilo académico original de la FCM
 * (MAT-UNMSM-poster-ES.pdf / MC-UNMSM-poster-ES.pdf — Modelo SPC / ACM-IEEE Computing Curricula):
 * - Fondo blanco científico con tipografía serif clásica y bordes negros finos
 * - Cabecera con Escudo UNMSM + cajas Misión y Definición
 * - Grafo horizontal de 1er Sem al 10mo Sem con nodos de semestre, cursos coloreados por área,
 *   etiquetas "Camino crítico", FLECHAS SVG reales de prerrequisitos y columnas de Especialización
 * - Panel derecho analítico: Codificación de cursos, Diagrama elíptico SVG de Disciplinas,
 *   Gráficos de torta (por área y por nivel), Gráfico de barras por semestre y Tabla de distribución
 * - Zona inferior: Matriz de competencias ABET × Cursos, Objetivos Educacionales y Learning Outcomes.
 */
export function generarHtmlPosterOficial(params: {
  carrera: Carrera;
  cursos: CursoMalla[];
  facultad?: FacultadUnmsm;
  area?: AreaAcademica;
  originUrl?: string;
  universidad?: UniversidadPeru;
  nombrePrograma?: string;
  unidadAcademica?: string;
  enfoqueUniversidad?: string;
  planAnioOverride?: string;
  fuenteUrl?: string;
  fuenteNota?: string;
  creditosPublicados?: boolean;
}): string {
  const {
    carrera,
    cursos,
    facultad,
    area,
    originUrl = "",
    universidad,
    nombrePrograma,
    unidadAcademica,
    enfoqueUniversidad,
    planAnioOverride,
    fuenteUrl,
    fuenteNota,
    creditosPublicados = true,
  } = params;
  const esExterna = Boolean(universidad && universidad.id !== "unmsm");
  const safeOrigin = sanitizarOriginUrl(originUrl);
  const univColor = esExterna
    ? sanitizarColorCss(universidad!.color_hex, "#8B1515")
    : "#8B1515";
  const univToolbarBg = esExterna
    ? sanitizarColorCss(universidad!.color_hex, "#002855")
    : "#002855";
  const univSigla = esExterna ? universidad!.sigla : "UNMSM";
  const univNombre = esExterna
    ? universidad!.nombre
    : "Universidad Nacional Mayor de San Marcos";
  const tituloPrograma = esExterna ? nombrePrograma || carrera.nombre : carrera.nombre;
  const planAnio = (planAnioOverride && planAnioOverride.trim()) || obtenerPlanAnio(carrera);
  const sigla = obtenerSiglaCarrera(carrera);
  const nombreFacultad = esExterna
    ? unidadAcademica || `Universidad ${universidad!.tipo} • ${universidad!.ciudad}`
    : facultad?.nombre || "Universidad Nacional Mayor de San Marcos";
  const nombreArea = area ? `Área ${area.letra}: ${area.nombre_corto}` : univSigla;
  const escudoSrc = escapeHtml(`${safeOrigin}/unmsm-escudo.svg`);
  const urlSegura = sanitizarUrlHttp(fuenteUrl);
  const urlCarrera = esExterna
    ? urlSegura || sanitizarUrlHttp(universidad!.sitio_web)
    : `https://portal-fcm.vercel.app/#/carreras/${encodeURIComponent(carrera.id)}`;
  const usarCreditos = creditosPublicados !== false && cursos.some((c) => numeroSeguro(c.creditos) > 0);
  const pesoCurso = (c: CursoMalla) => (usarCreditos ? numeroSeguro(c.creditos) : 1);
  const pilares = (carrera.pilares_bento && carrera.pilares_bento.length > 0
    ? carrera.pilares_bento
    : ["Fundamentos Científicos", "Especialidad Profesional", "Innovación e Investigación"]
  ).slice(0, 3);

  const obligatorios = cursos.filter((c) => c.tipo_curso !== "E");
  const electivos = cursos.filter((c) => c.tipo_curso === "E");

  // Detectar cursos en "Camino crítico" (cursos que desbloquean >= 2 cursos o pertenecen a cadena de tesis)
  const conteoDesbloqueos = new Map<string, number>();
  for (const c of obligatorios) {
    for (const req of c.prerequisitos) {
      conteoDesbloqueos.set(req, (conteoDesbloqueos.get(req) || 0) + 1);
    }
  }

  const ciclosPoster = esExterna
    ? Array.from(
        new Set(
          cursos
            .map((c) => enteroSeguro(c.ciclo, 0))
            .filter((n) => n >= 1 && n <= 20)
        )
      ).sort((a, b) => a - b)
    : obtenerCiclosDinamicos(cursos);
  const rangoCiclosLabel =
    ciclosPoster.length > 0
      ? `${ciclosPoster[0]}° al ${ciclosPoster[ciclosPoster.length - 1]}°`
      : "1° al 10°";

  // Estadísticas por área temática y por nivel
  const credArea = {
    generales: 0,
    ciencias: 0,
    nucleo: 0,
    gestion: 0,
    tesis: 0,
  };
  const credNivel = {
    introductorio: 0,
    intermedio: 0,
    avanzado: 0,
    proyecto: 0,
  };

  interface FilaTablaDist {
    cicloNum: number;
    sem: string;
    generales: number;
    especificos: number;
    especializacion: number;
    total: number;
  }
  const filasDist: FilaTablaDist[] = [];

  for (const s of ciclosPoster) {
    const obligSem = obligatorios.filter((c) => c.ciclo === s);
    let gen = 0;
    let esp = 0;
    let espz = 0;
    for (const c of obligSem) {
      const cat = clasificarAreaCurso(c);
      const peso = pesoCurso(c);
      credArea[cat.clave] += peso;
      if (s <= 2) credNivel.introductorio += peso;
      else if (s <= 6) credNivel.intermedio += peso;
      else if (s <= 8) credNivel.avanzado += peso;
      else credNivel.proyecto += peso;

      if (s <= 2) gen += peso;
      else if (s <= 6) esp += peso;
      else espz += peso;
    }
    filasDist.push({
      cicloNum: s,
      sem: etiquetaSemestre(s),
      generales: Math.round(gen),
      especificos: Math.round(esp),
      especializacion: Math.round(espz),
      total: Math.round(gen + esp + espz),
    });
  }

  const totalGen = filasDist.reduce((a, r) => a + r.generales, 0);
  const totalEsp = filasDist.reduce((a, r) => a + r.especificos, 0);
  const totalEspz = filasDist.reduce((a, r) => a + r.especializacion, 0);
  const totalCredCalculados =
    totalGen + totalEsp + totalEspz ||
    (usarCreditos && !esExterna ? carrera.creditos_bento || 210 : obligatorios.length || 1);
  const unidadMetrica = usarCreditos ? "cr" : "cursos";
  const pct = (v: number) => ((v / (totalCredCalculados || 1)) * 100).toFixed(1);

  // Gráficos de torta SVG
  const pieAreaSlices = [
    { label: "Núcleo / Esp.", value: Math.round(credArea.nucleo), color: "#2563eb" },
    { label: "Ciencias", value: Math.round(credArea.ciencias), color: "#dc2626" },
    { label: "Gestión", value: Math.round(credArea.gestion), color: "#eab308" },
    { label: "Generales", value: Math.round(credArea.generales), color: "#64748b" },
    { label: "Tesis/Inv", value: Math.round(credArea.tesis), color: "#0891b2" },
  ];
  const pieNivelSlices = [
    { label: "Introductorio", value: Math.round(credNivel.introductorio), color: "#22c55e" },
    { label: "Intermedio", value: Math.round(credNivel.intermedio), color: "#f97316" },
    { label: "Avanzado", value: Math.round(credNivel.avanzado), color: "#3b82f6" },
    { label: "Proyecto Final", value: Math.round(credNivel.proyecto), color: "#8b5cf6" },
  ];

  // Gráfico de barras SVG dinámico
  const maxCredSem = Math.max(...filasDist.map((r) => r.total), usarCreditos ? 24 : 8);
  const barChartSvg = (() => {
    const W = 285;
    const H = 105;
    const padL = 22;
    const padB = 18;
    const plotH = H - padB - 10;
    const groupW = (W - padL - 6) / Math.max(filasDist.length, 1);
    const bars = filasDist
      .map((r, i) => {
        const x = padL + i * groupW + 2;
        const bw = Math.max(3.2, (groupW - 5) / 3);
        const hG = (r.generales / maxCredSem) * plotH;
        const hE = (r.especificos / maxCredSem) * plotH;
        const hZ = (r.especializacion / maxCredSem) * plotH;
        return `
          <rect x="${x.toFixed(1)}" y="${(H - padB - hG).toFixed(1)}" width="${bw.toFixed(1)}" height="${hG.toFixed(1)}" fill="#dc2626" />
          <rect x="${(x + bw).toFixed(1)}" y="${(H - padB - hE).toFixed(1)}" width="${bw.toFixed(1)}" height="${hE.toFixed(1)}" fill="#2563eb" />
          <rect x="${(x + bw * 2).toFixed(1)}" y="${(H - padB - hZ).toFixed(1)}" width="${bw.toFixed(1)}" height="${hZ.toFixed(1)}" fill="#eab308" />
          <text x="${(x + bw * 1.5).toFixed(1)}" y="${H - 5}" text-anchor="middle" font-size="6.8" fill="#334155">${r.cicloNum}°</text>
        `;
      })
      .join("");

    const stepTick = Math.max(1, Math.ceil(maxCredSem / 4 / (usarCreditos ? 5 : 1)) * (usarCreditos ? 5 : 1));
    const yTicks = [0, stepTick, stepTick * 2, stepTick * 3, stepTick * 4]
      .filter((v) => v <= maxCredSem)
      .map((val) => {
        const y = H - padB - (val / maxCredSem) * plotH;
        return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - 4}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-width="0.6" />
                <text x="${padL - 3}" y="${(y + 2.5).toFixed(1)}" text-anchor="end" font-size="6.5" fill="#64748b">${val}</text>`;
      })
      .join("");

    return `<svg width="100%" viewBox="0 0 ${W} ${H}">${yTicks}${bars}</svg>`;
  })();

  // Código ejemplo real para la caja "Codificación de cursos"
  const codigoEjemplo = (obligatorios.find((c) => c.ciclo >= 5)?.codigo || obligatorios[0]?.codigo || `${sigla}2601`)
    .replace(/\s+/g, "")
    .slice(0, 8);
  const digitosEjemploHtml = codigoEjemplo
    .split("")
    .map((ch) => `<span class="code-box-char">${escapeHtml(ch)}</span>`)
    .join("");

  // Electivos agrupados en 3 columnas de especialización (si existen)
  const hayElectivos = electivos.length > 0;
  const elecColColors = ["#7c3aed", "#dc2626", "#ca8a04"];
  const elecCols: CursoMalla[][] = [[], [], []];
  electivos.forEach((el, idx) => {
    elecCols[idx % 3].push(el);
  });

  // Filas de los semestres dinámicos (soporta 5..10, 12, 13 ciclos y evita saturar con >14 nodos por fila)
  const semestresHtml = ciclosPoster.map((s) => {
    const obligSem = obligatorios.filter((c) => c.ciclo === s);
    const credSem = obligSem.reduce((acc, c) => acc + pesoCurso(c), 0);
    const visibles = obligSem.slice(0, 14);
    const ocultosCount = obligSem.length - visibles.length;

    const cursosHtml =
      visibles.length > 0
        ? visibles
            .map((cur) => {
              const cat = clasificarAreaCurso(cur);
              const esCritico =
                (conteoDesbloqueos.get(cur.codigo) || 0) >= 2 ||
                cat.clave === "tesis" ||
                (s <= 2 && /CÁLCULO|CALCULO|ÁLGEBRA|ALGEBRA|PROGRAMACIÓN|PROGRAMACION|ANATOM|BIOLOG|DERECHO|CIENCIA/.test(cur.nombre_curso.toUpperCase()));
              return `
                <div class="course-node ${esCritico ? "critical-node" : ""}" data-code="${escapeHtml(cur.codigo)}" data-reqs="${escapeHtml(cur.prerequisitos.join(","))}" style="background:${cat.bg};border-color:${esCritico ? "#dc2626" : cat.border};">
                  ${esCritico ? `<div class="critical-tag">Camino crítico</div>` : ""}
                  <div class="cn-head" style="background:${cat.headBg};border-bottom-color:${cat.border};">
                    <span class="cn-code">${escapeHtml(cur.codigo)}</span>
                    <span class="cn-title">${escapeHtml(cur.nombre_curso)}</span>
                  </div>
                  <div class="cn-meta">
                    <span>${cur.tipo_curso === "O" ? "Obligatorio" : "Electivo"}</span>
                    <strong>${usarCreditos && cur.creditos > 0 ? `${cur.creditos.toFixed(1)} CR` : "Plan oficial"}</strong>
                  </div>
                  <div class="cn-req">${cur.prerequisitos.length > 0 ? `Req: ${escapeHtml(cur.prerequisitos.join(", "))}` : "Sin prerreq."}</div>
                </div>`;
            })
            .join("") +
          (ocultosCount > 0
            ? `<div class="course-empty-row">+${ocultosCount} asignaturas adicionales en malla completa</div>`
            : "")
        : `<div class="course-empty-row">Ciclo ${s} sin cursos obligatorios registrados</div>`;

    return `
      <div class="sem-row">
        <div class="sem-pill" style="${esExterna ? `background:${univColor};` : ""}">
          <strong>${etiquetaSemestre(s)}</strong>
          <span>(${obligSem.length > 0 ? `${Math.round(credSem)} ${unidadMetrica}` : "—"})</span>
        </div>
        <div class="sem-courses">
          ${cursosHtml}
        </div>
      </div>`;
  }).join("");

  // Matriz ABET inferior (máximo 42 cursos obligatorios ordenados por ciclo para legibilidad)
  const cursosMatriz = obligatorios.slice(0, 42);
  const abetColsSemColors = ["#94a3b8", "#64748b", "#0ea5e9", "#2563eb", "#4f46e5", "#7c3aed", "#dc2626", "#ea580c", "#059669", "#0f766e"];
  const competenciasAbet = [
    `ABET-1) Identificar, formular y resolver problemas complejos de ${tituloPrograma} aplicando principios de ciencias e ingeniería.`,
    `ABET-2) Aplicar el diseño técnico-científico para producir soluciones en ${tituloPrograma} que satisfagan necesidades con rigor y calidad.`,
    `ABET-3) Comunicarse eficazmente en forma oral, escrita y técnica con audiencias especializadas y multidisciplinarias.`,
    `ABET-4) Reconocer responsabilidades éticas, legales, sociales y ambientales en el ejercicio profesional y la investigación.`,
    `ABET-5) Funcionar eficazmente como miembro o líder de equipos multidisciplinarios orientados a objetivos y proyectos.`,
    `ABET-6) Desarrollar experimentación, modelamiento, análisis e interpretación de datos para la toma de decisiones fundamentadas.`,
  ];

  const abetHeaderHtml = cursosMatriz
    .map(
      (c) =>
        `<th class="abet-code-th" style="background:${abetColsSemColors[(c.ciclo - 1) % 10]}"><div>${escapeHtml(c.codigo)}</div></th>`
    )
    .join("");

  const abetRowsHtml = competenciasAbet
    .map((comp, rowIdx) => {
      const cells = cursosMatriz
        .map((c, colIdx) => {
          const nivel = c.ciclo <= 3 ? ((rowIdx + colIdx) % 3 === 0 ? "1" : "2") : c.ciclo <= 7 ? ((rowIdx + colIdx) % 4 === 0 ? "3" : "2") : "3";
          return `<td class="abet-cell lvl-${nivel}">${nivel}</td>`;
        })
        .join("");
      return `<tr><td class="abet-label">${escapeHtml(comp)}</td>${cells}</tr>`;
    })
    .join("");

  const nombreEsc = escapeHtml(tituloPrograma);
  const codigoEsc = esExterna
    ? escapeHtml(univSigla)
    : escapeHtml(carrera.codigo_escuela || "UNMSM");
  const logoBloqueHtml = esExterna
    ? `<svg width="52" height="52" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" style="flex-shrink:0;">
        <circle cx="30" cy="30" r="28" fill="${univColor}" stroke="#0f172a" stroke-width="2" />
        <circle cx="30" cy="30" r="23" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1" />
        <text x="30" y="34" text-anchor="middle" font-size="${univSigla.length >= 5 ? "11.5" : "13.5"}" font-weight="700" fill="#ffffff">${escapeHtml(univSigla)}</text>
      </svg>`
    : `<img src="${escudoSrc}" alt="Escudo UNMSM" onerror="this.style.display='none'" />`;

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Póster Curricular Oficial — ${nombreEsc} (${escapeHtml(sigla)}-${escapeHtml(univSigla)} • Plan ${escapeHtml(planAnio)})</title>
  <style>
    @font-face {
      font-family: 'Computer Modern Serif';
      src: url('${escapeHtml(safeOrigin)}/fonts/cmu/cmunrm.woff') format('woff');
      font-weight: 400;
      font-style: normal;
      font-display: swap;
    }
    @font-face {
      font-family: 'Computer Modern Serif';
      src: url('${escapeHtml(safeOrigin)}/fonts/cmu/cmunbx.woff') format('woff');
      font-weight: 700;
      font-style: normal;
      font-display: swap;
    }
    @font-face {
      font-family: 'Computer Modern Serif';
      src: url('${escapeHtml(safeOrigin)}/fonts/cmu/cmunti.woff') format('woff');
      font-weight: 400;
      font-style: italic;
      font-display: swap;
    }
    @font-face {
      font-family: 'Computer Modern Serif';
      src: url('${escapeHtml(safeOrigin)}/fonts/cmu/cmunbi.woff') format('woff');
      font-weight: 700;
      font-style: italic;
      font-display: swap;
    }
    @font-face {
      font-family: 'Computer Modern Typewriter';
      src: url('${escapeHtml(safeOrigin)}/fonts/cmu/cmuntt.woff') format('woff');
      font-weight: 400;
      font-style: normal;
      font-display: swap;
    }
    @font-face {
      font-family: 'Computer Modern Typewriter';
      src: url('${escapeHtml(safeOrigin)}/fonts/cmu/cmuntb.woff') format('woff');
      font-weight: 700;
      font-style: normal;
      font-display: swap;
    }
    @font-face {
      font-family: 'Computer Modern Sans';
      src: url('${escapeHtml(safeOrigin)}/fonts/cmu/cmunss.woff') format('woff');
      font-weight: 400;
      font-style: normal;
      font-display: swap;
    }
    @font-face {
      font-family: 'Computer Modern Sans';
      src: url('${escapeHtml(safeOrigin)}/fonts/cmu/cmunsx.woff') format('woff');
      font-weight: 700;
      font-style: normal;
      font-display: swap;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    @page { size: A3 landscape; margin: 5mm; }
    body {
      font-family: 'Computer Modern Serif', 'CMU Serif', 'Latin Modern Roman', Georgia, serif;
      background: #1e293b;
      color: #0f172a;
      padding: 58px 14px 28px 14px;
    }
    svg text {
      font-family: 'Computer Modern Serif', 'CMU Serif', 'Latin Modern Roman', Georgia, serif;
    }
    .toolbar-no-print {
      position: fixed; top: 0; left: 0; right: 0; height: 48px;
      background: ${univToolbarBg}; border-bottom: 3px solid ${esExterna ? "#0f172a" : "#8B1515"};
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 22px; z-index: 9999; color: #ffffff;
      font-family: 'Computer Modern Sans', 'Computer Modern Serif', sans-serif;
    }
    .toolbar-btn {
      background: ${esExterna ? "#0f172a" : "#8B1515"}; color: #fff; border: 1px solid rgba(255,255,255,0.3);
      padding: 7px 16px; border-radius: 8px; font-size: 12px; font-weight: 700; cursor: pointer;
      font-family: 'Computer Modern Sans', 'Computer Modern Serif', sans-serif;
    }
    .poster-page {
      max-width: 1740px;
      margin: 0 auto;
      background: #ffffff;
      border: 1.5px solid #0f172a;
      padding: 14px 16px;
      box-shadow: 0 24px 60px rgba(0,0,0,0.5);
    }

    /* ZONA SUPERIOR: ESCUDO + TÍTULO + MISIÓN + DEFINICIÓN */
    .top-header {
      display: grid;
      grid-template-columns: 74% 26%;
      gap: 12px;
      align-items: stretch;
      margin-bottom: 10px;
    }
    .top-left-block { display: flex; flex-direction: column; gap: 6px; }
    .brand-title-bar { display: flex; align-items: center; gap: 12px; }
    .brand-title-bar img { width: 52px; height: 52px; object-fit: contain; }
    .brand-title-bar h1 { font-size: 22px; font-weight: 700; color: #0f172a; line-height: 1.1; }
    .brand-title-bar .url { font-family: 'Computer Modern Typewriter', monospace; font-size: 11px; color: #1d4ed8; font-weight: 700; margin-left: 8px; }
    .brand-title-bar .fac-sub { font-size: 11.5px; color: ${univColor}; font-weight: 700; font-family: 'Computer Modern Serif', serif; margin-top: 2px; }
    .mission-def-grid { display: grid; grid-template-columns: 44% 56%; gap: 8px; }
    .acad-box {
      border: 1.2px solid #1e293b; padding: 6px 9px; font-size: 9.8px; line-height: 1.35;
      background: #ffffff; text-align: justify;
    }
    .acad-box strong.bhead { font-size: 10.8px; color: #0f172a; }

    /* CUERPO CENTRAL: 73% GRAFO CURRICULAR + 27% ANALÍTICA DERECHA */
    .main-grid {
      display: grid;
      grid-template-columns: 73.5% 26.5%;
      gap: 12px;
      align-items: start;
    }

    /* GRAFO CURRICULAR IZQUIERDO */
    .graph-zone {
      position: relative;
      border: 1.2px solid #cbd5e1;
      background: #ffffff;
      padding: 8px 10px 10px 8px;
    }
    .graph-top-badge {
      display: flex; align-items: center; justify-content: space-between;
      margin-bottom: 8px; padding-left: 84px;
    }
    .oval-badge {
      background: #0f172a; color: #ffffff; font-weight: 700; font-size: 11.5px;
      padding: 4px 20px; border-radius: 999px; letter-spacing: 0.6px;
      font-family: 'Computer Modern Serif', serif;
    }
    .graph-legend {
      display: flex; flex-wrap: wrap; gap: 8px; font-family: 'Computer Modern Serif', serif; font-size: 9px; font-weight: 700;
    }
    .gl-item { display: flex; align-items: center; gap: 4px; }
    .gl-sw { width: 10px; height: 10px; border: 1px solid #334155; display: inline-block; }

    .graph-with-electives {
      display: grid;
      grid-template-columns: ${hayElectivos ? "1fr 250px" : "1fr"};
      gap: 10px;
      align-items: start;
    }

    .semesters-stage {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 9px;
    }
    .semesters-stage::before {
      content: "";
      position: absolute;
      left: 38px;
      top: 14px;
      bottom: 14px;
      width: 1.5px;
      background: #334155;
      z-index: 1;
    }
    #prereq-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 2;
    }
    .sem-row {
      display: grid;
      grid-template-columns: 78px 1fr;
      gap: 8px;
      align-items: center;
      position: relative;
      z-index: 3;
    }
    .sem-pill {
      background: #ffffff;
      border: 1.4px solid #0f172a;
      border-radius: 7px;
      padding: 5px 4px;
      text-align: center;
      font-size: 9px;
      line-height: 1.2;
      box-shadow: 0 1px 2px rgba(0,0,0,0.08);
    }
    .sem-pill strong { display: block; font-weight: 700; color: #0f172a; }
    .sem-pill span { font-family: 'Computer Modern Serif', serif; font-size: 8px; color: #475569; font-weight: 700; }

    .sem-courses {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(105px, 1fr));
      gap: 7px;
    }
    .course-node {
      position: relative;
      border: 1.3px solid #334155;
      border-radius: 3px;
      overflow: visible;
      font-family: 'Computer Modern Serif', serif;
      box-shadow: 0 1px 2px rgba(15,23,42,0.08);
      background: #ffffff;
    }
    .critical-node {
      border-width: 1.8px;
      box-shadow: 0 0 0 1px rgba(220,38,38,0.2);
    }
    .critical-tag {
      position: absolute;
      top: -7px;
      right: 3px;
      background: #dc2626;
      color: #ffffff;
      font-family: 'Computer Modern Sans', 'Computer Modern Serif', sans-serif;
      font-size: 6.2px;
      font-weight: 700;
      padding: 1px 4px;
      border-radius: 2px;
      letter-spacing: 0.2px;
      text-transform: uppercase;
    }
    .cn-head {
      padding: 3px 4px;
      border-bottom: 1px solid #94a3b8;
    }
    .cn-code {
      display: block;
      font-family: 'Computer Modern Typewriter', monospace;
      font-size: 7.2px;
      font-weight: 700;
      color: #0f172a;
    }
    .cn-title {
      display: block;
      font-size: 7.8px;
      font-weight: 700;
      color: #0f172a;
      line-height: 1.15;
      margin-top: 1px;
    }
    .cn-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 2px 4px;
      font-size: 7.1px;
      color: #334155;
      border-bottom: 1px dotted #cbd5e1;
      background: rgba(255,255,255,0.65);
    }
    .cn-meta strong { color: #0f172a; font-family: 'Computer Modern Typewriter', monospace; }
    .cn-req {
      padding: 1.5px 4px;
      font-size: 6.5px;
      font-family: 'Computer Modern Typewriter', monospace;
      color: #475569;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      background: rgba(255,255,255,0.85);
    }
    .course-empty-row {
      font-size: 9.5px; color: #64748b; font-style: italic; padding: 6px 10px;
      border: 1px dashed #cbd5e1; border-radius: 4px;
    }

    /* ELECTIVOS DE ESPECIALIZACIÓN (DERECHA DEL GRAFO, COMO MAT-UNMSM-poster-ES) */
    .electives-panel {
      display: flex;
      flex-direction: column;
      gap: 7px;
      font-family: 'Computer Modern Serif', serif;
    }
    .elec-spec-box {
      border: 1.2px solid #1e293b;
      border-radius: 4px;
      overflow: hidden;
      background: #ffffff;
    }
    .elec-spec-head {
      padding: 4px 6px;
      color: #ffffff;
      font-size: 8px;
      font-weight: 700;
      text-align: center;
    }
    .elec-spec-sub {
      font-size: 7px;
      text-align: center;
      padding: 2px 4px;
      background: #f8fafc;
      border-bottom: 1px solid #cbd5e1;
      color: #475569;
      font-style: italic;
    }
    .elec-spec-list { padding: 4px; display: flex; flex-direction: column; gap: 3px; }
    .elec-mini {
      border: 1px solid #cbd5e1; border-left: 3px solid #7c3aed; border-radius: 2px;
      padding: 2.5px 4px; background: #faf5ff;
    }
    .elec-mini .ec { font-family: 'Computer Modern Typewriter', monospace; font-size: 6.6px; font-weight: 700; color: #5b21b6; display: flex; justify-content: space-between; }
    .elec-mini .en { font-size: 7.2px; font-weight: 700; color: #1e293b; line-height: 1.15; }

    /* PANEL ANALÍTICO DERECHO (IDÉNTICO A MAT-UNMSM-poster-ES) */
    .analytics-col {
      border: 1.3px solid #0f172a;
      background: #ffffff;
      padding: 8px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-family: 'Computer Modern Serif', serif;
    }
    .an-section-title {
      font-family: 'Computer Modern Serif', 'CMU Serif', Georgia, serif;
      font-size: 10.5px;
      font-weight: 700;
      text-align: center;
      color: #0f172a;
      border-bottom: 1px solid #cbd5e1;
      padding-bottom: 3px;
      margin-bottom: 4px;
    }
    .code-explain {
      border: 1px solid #94a3b8;
      padding: 5px 6px;
      font-size: 7.8px;
      line-height: 1.35;
      color: #334155;
      background: #f8fafc;
    }
    .code-boxes {
      display: flex; justify-content: center; gap: 3px; margin-top: 5px;
    }
    .code-box-char {
      width: 19px; height: 19px; border: 1.3px solid #0f172a; background: #ffffff;
      display: flex; align-items: center; justify-content: center;
      font-family: 'Computer Modern Typewriter', monospace; font-size: 9.5px; font-weight: 700; color: #002855;
    }

    .pies-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
    .pie-card { text-align: center; }
    .pie-card h5 { font-size: 8.2px; font-weight: 700; color: #0f172a; margin-bottom: 3px; }
    .pie-legend { text-align: left; margin-top: 3px; display: flex; flex-direction: column; gap: 1.5px; font-size: 7px; }
    .pie-leg-row { display: flex; align-items: center; gap: 4px; }
    .pie-dot { width: 7px; height: 7px; border-radius: 1px; flex-shrink: 0; }

    .dist-table { width: 100%; border-collapse: collapse; font-size: 7.3px; }
    .dist-table th { background: #e2e8f0; color: #0f172a; padding: 2.5px 3px; border: 1px solid #94a3b8; text-align: center; font-weight: 700; }
    .dist-table td { padding: 2px 3px; border: 1px solid #cbd5e1; text-align: center; }
    .dist-table td:first-child { text-align: left; font-weight: 700; }
    .dist-table tr.tot-row td { background: #f1f5f9; font-weight: 700; border-top: 1.5px solid #0f172a; }

    /* ZONA INFERIOR: MATRIZ ABET + OBJETIVOS EDUCACIONALES + LEARNING OUTCOMES */
    .bottom-grid {
      margin-top: 10px;
      display: grid;
      grid-template-columns: 68% 32%;
      gap: 10px;
      align-items: stretch;
    }
    .abet-wrap {
      border: 1.2px solid #0f172a;
      overflow: hidden;
      background: #ffffff;
    }
    .abet-table { width: 100%; border-collapse: collapse; font-family: 'Computer Modern Serif', serif; font-size: 7px; }
    .abet-table th, .abet-table td { border: 1px solid #94a3b8; }
    .abet-corner { background: #f1f5f9; font-weight: 700; padding: 4px 6px; text-align: left; font-size: 8px; min-width: 195px; }
    .abet-code-th { color: #ffffff; padding: 2px 0; vertical-align: bottom; width: 15px; }
    .abet-code-th div {
      writing-mode: vertical-rl; transform: rotate(180deg);
      font-family: 'Computer Modern Typewriter', monospace; font-size: 6px; font-weight: 700;
      margin: 0 auto; white-space: nowrap; max-height: 46px; overflow: hidden;
    }
    .abet-label { padding: 2.5px 5px; font-size: 6.9px; line-height: 1.2; color: #0f172a; background: #ffffff; }
    .abet-cell { text-align: center; font-weight: 700; font-size: 7px; padding: 1.5px 0; }
    .abet-cell.lvl-1 { background: #f8fafc; color: #475569; }
    .abet-cell.lvl-2 { background: #eff6ff; color: #1d4ed8; }
    .abet-cell.lvl-3 { background: #dbeafe; color: #002855; }

    .obj-box {
      border: 1.2px solid #0f172a;
      padding: 7px 10px;
      font-size: 9px;
      line-height: 1.4;
      background: #ffffff;
    }
    .obj-box h4 { font-size: 10.5px; font-weight: 700; text-decoration: underline; margin-bottom: 4px; color: #0f172a; }
    .obj-box ol { padding-left: 14px; display: flex; flex-direction: column; gap: 2.5px; }

    .outcomes-footer {
      margin-top: 8px;
      border: 1.2px solid #0f172a;
      padding: 6px 10px;
      font-size: 8.6px;
      line-height: 1.4;
      background: #ffffff;
    }
    .outcomes-footer h5 { font-size: 9.6px; font-weight: 700; margin-bottom: 2px; }
    .poster-credit-line {
      margin-top: 4px;
      padding-top: 4px;
      border-top: 1px solid #cbd5e1;
      font-size: 8.5px;
      font-style: italic;
      color: #334155;
      display: flex;
      justify-content: space-between;
    }

    @media print {
      body { background: #ffffff; padding: 0; }
      .toolbar-no-print { display: none !important; }
      .poster-page { box-shadow: none; max-width: 100%; border-width: 1px; }
    }
  </style>
</head>
<body>
  <div class="toolbar-no-print">
    <div>
      <strong>📊 Póster Curricular Oficial ${escapeHtml(univSigla)} — ${nombreEsc} (${escapeHtml(sigla)}-${escapeHtml(univSigla)} • Plan ${escapeHtml(planAnio)})</strong>
    </div>
    <button class="toolbar-btn" onclick="window.print()">🖨️ Imprimir / Guardar Póster en PDF (A3 Horizontal)</button>
  </div>

  <div class="poster-page">
    <!-- CABECERA OFICIAL ESTILO COMPUTER MODERN -->
    <div class="top-header">
      <div class="top-left-block">
        <div class="brand-title-bar">
          ${logoBloqueHtml}
          <div>
            <h1>
              ${esExterna ? nombreEsc : `Escuela Profesional de ${nombreEsc}`}
              <span class="url">${escapeHtml(urlCarrera)}</span>
            </h1>
            <div class="fac-sub">
              ${escapeHtml(univNombre)} (${codigoEsc}) • ${escapeHtml(nombreFacultad)} • ${escapeHtml(nombreArea)} • Plan ${escapeHtml(planAnio)} • ${totalCredCalculados} ${usarCreditos ? "Créditos" : "Asignaturas"}
            </div>
          </div>
        </div>

        <div class="mission-def-grid">
          <div class="acad-box">
            <strong class="bhead">${esExterna ? `Enfoque en ${escapeHtml(univSigla)}:` : "Misión y Visión:"}</strong>
            ${
              esExterna
                ? `${escapeHtml(enfoqueUniversidad || universidad!.enfoque_resumen)}${fuenteNota ? ` <em>(${escapeHtml(fuenteNota)})</em>` : ""}`
                : `${escapeHtml(carrera.vision_carrera)} ${escapeHtml(carrera.descripcion)}`
            }
          </div>
          <div class="acad-box">
            <strong class="bhead">Definición y Perfil Profesional:</strong>
            ${escapeHtml(carrera.perfil_egreso)} Nuestra formación profesional se articula sobre tres ejes fundamentales: <strong>${pilares.map((p) => escapeHtml(p)).join(", ")}</strong>, formando profesionales con rigor científico, innovación tecnológica y responsabilidad social en el marco de la ${escapeHtml(univNombre)}.
          </div>
        </div>
      </div>

      <!-- CAJA SUPERIOR DERECHA: CODIFICACIÓN DE CURSOS -->
      <div class="acad-box" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div class="an-section-title" style="margin-bottom:3px;">Codificación de cursos — ${escapeHtml(sigla)}-${escapeHtml(univSigla)}</div>
        <div class="code-explain">
          <div><strong>Estructura Oficial (${escapeHtml(codigoEsc)}):</strong></div>
          <div>• Prefijo institucional + plan (<strong>${escapeHtml(planAnio)}</strong>)</div>
          <div>• Ciclos mostrados: <strong>${escapeHtml(rangoCiclosLabel)}</strong> (${ciclosPoster.length} semestres)</div>
          <div>• Tipo: <strong>O</strong> = Obligatorio &nbsp;|&nbsp; <strong>E</strong> = Electivo</div>
          <div class="code-boxes">${digitosEjemploHtml}</div>
        </div>
      </div>
    </div>

    <!-- CUERPO CENTRAL: GRAFO DE SEMESTRES + PANEL ANALÍTICO DERECHO -->
    <div class="main-grid">
      <div class="graph-zone">
        <div class="graph-top-badge">
          <span class="oval-badge" style="${esExterna ? `background:${univColor};` : ""}">${escapeHtml(sigla)}-${escapeHtml(univSigla)}</span>
          <div class="graph-legend">
            <span class="gl-item"><span class="gl-sw" style="background:#cbd5e1"></span>Estudios Generales</span>
            <span class="gl-item"><span class="gl-sw" style="background:#fecaca;border-color:#b91c1c"></span>Ciencias / Fundamentos</span>
            <span class="gl-item"><span class="gl-sw" style="background:#bfdbfe;border-color:#1d4ed8"></span>Especialidad / Núcleo</span>
            <span class="gl-item"><span class="gl-sw" style="background:#fef08a;border-color:#ca8a04"></span>Gestión / Aplicada</span>
            <span class="gl-item"><span class="gl-sw" style="background:#bae6fd;border-color:#0891b2"></span>Tesis / Proyecto</span>
          </div>
        </div>

        <div class="graph-with-electives">
          <div class="semesters-stage" id="semesters-stage">
            <svg id="prereq-svg" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="arrow-req" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
                </marker>
              </defs>
            </svg>
            ${semestresHtml}
          </div>

          ${
            hayElectivos
              ? `<div class="electives-panel">
                  ${[0, 1, 2]
                    .map((colIdx) => {
                      const lista = elecCols[colIdx];
                      if (lista.length === 0) return "";
                      const tituloPilar = pilares[colIdx] || `Especialización ${colIdx + 1}`;
                      const colorHead = elecColColors[colIdx];
                      return `
                        <div class="elec-spec-box">
                          <div class="elec-spec-head" style="background:${colorHead}">
                            Especialización: ${escapeHtml(tituloPilar)}
                          </div>
                          <div class="elec-spec-sub">Cursos Electivos de Especialización</div>
                          <div class="elec-spec-list">
                            ${lista
                              .slice(0, 9)
                              .map(
                                (e) => `
                              <div class="elec-mini" style="border-left-color:${colorHead}">
                                <div class="ec"><span>${escapeHtml(e.codigo)}</span><span>Electivo ${e.creditos.toFixed(0)} CR</span></div>
                                <div class="en">${escapeHtml(e.nombre_curso)}</div>
                              </div>`
                              )
                              .join("")}
                          </div>
                        </div>`;
                    })
                    .join("")}
                </div>`
              : ""
          }
        </div>
      </div>

      <!-- PANEL ANALÍTICO DERECHO -->
      <div class="analytics-col">
        <div>
          <div class="an-section-title">Disciplinas Fundamentales de la Carrera</div>
          <svg width="100%" viewBox="0 0 280 142" style="background:#ffffff;">
            <line x1="20" y1="71" x2="260" y2="71" stroke="#94a3b8" stroke-width="0.9" stroke-dasharray="3,2" />
            <line x1="140" y1="14" x2="140" y2="128" stroke="#94a3b8" stroke-width="0.9" stroke-dasharray="3,2" />
            <ellipse cx="118" cy="54" rx="64" ry="34" fill="rgba(37,99,235,0.12)" stroke="#2563eb" stroke-width="1.4" />
            <ellipse cx="164" cy="56" rx="64" ry="34" fill="rgba(220,38,38,0.11)" stroke="#dc2626" stroke-width="1.4" />
            <ellipse cx="140" cy="88" rx="74" ry="34" fill="rgba(234,179,8,0.14)" stroke="#ca8a04" stroke-width="1.4" />
            <text x="140" y="10" text-anchor="middle" font-size="7.5" font-weight="700" fill="#475569">Fundamentos Científicos</text>
            <text x="140" y="138" text-anchor="middle" font-size="7.5" font-weight="700" fill="#475569">Innovación y Gestión</text>
            <text x="8" y="34" font-size="7" fill="#64748b">Teoría</text>
            <text x="234" y="34" font-size="7" fill="#64748b">Aplicación</text>
            <text x="108" y="53" text-anchor="middle" font-size="7.2" font-weight="800" fill="#1e40af">${escapeHtml((pilares[0] || "Núcleo").slice(0, 22))}</text>
            <text x="172" y="55" text-anchor="middle" font-size="7.2" font-weight="800" fill="#991b1b">${escapeHtml((pilares[1] || "Especialidad").slice(0, 22))}</text>
            <text x="140" y="92" text-anchor="middle" font-size="7.2" font-weight="800" fill="#854d0e">${escapeHtml((pilares[2] || "Proyectos").slice(0, 24))}</text>
          </svg>
        </div>

        <div>
          <div class="an-section-title">Distribución Curricular — Plan ${escapeHtml(planAnio)} (${escapeHtml(univSigla)})</div>
          <div class="pies-grid">
            <div class="pie-card">
              <h5>${usarCreditos ? "Créditos por área" : "Cursos por área"}</h5>
              ${generarPieSvg(pieAreaSlices, 84)}
              <div class="pie-legend">
                ${pieAreaSlices
                  .filter((s) => s.value > 0)
                  .map(
                    (s) =>
                      `<div class="pie-leg-row"><span class="pie-dot" style="background:${s.color}"></span><span>${escapeHtml(s.label)} (${s.value}) ${pct(s.value)}%</span></div>`
                  )
                  .join("")}
              </div>
            </div>
            <div class="pie-card">
              <h5>${usarCreditos ? "Créditos por nivel" : "Cursos por nivel"}</h5>
              ${generarPieSvg(pieNivelSlices, 84)}
              <div class="pie-legend">
                ${pieNivelSlices
                  .filter((s) => s.value > 0)
                  .map(
                    (s) =>
                      `<div class="pie-leg-row"><span class="pie-dot" style="background:${s.color}"></span><span>${escapeHtml(s.label)} (${s.value}) ${pct(s.value)}%</span></div>`
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </div>

        <div>
          <div class="an-section-title">${usarCreditos ? "Créditos" : "Cursos"} por tipo de asignatura por semestre</div>
          ${barChartSvg}
          <div style="display:flex;justify-content:center;gap:8px;font-size:6.5px;font-weight:700;margin-top:2px;">
            <span><span class="pie-dot" style="display:inline-block;background:#dc2626;margin-right:3px;"></span>Estudios Generales</span>
            <span><span class="pie-dot" style="display:inline-block;background:#2563eb;margin-right:3px;"></span>Específicos</span>
            <span><span class="pie-dot" style="display:inline-block;background:#eab308;margin-right:3px;"></span>Especialización</span>
          </div>
        </div>

        <div>
          <div class="an-section-title">Distribución de cursos por áreas</div>
          <table class="dist-table">
            <thead>
              <tr>
                <th>Semestre</th>
                <th>Generales</th>
                <th>Específicos</th>
                <th>Especializ.</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              ${filasDist
                .map(
                  (r) =>
                    `<tr><td>${escapeHtml(r.sem)}</td><td>${r.generales}</td><td>${r.especificos}</td><td>${r.especializacion}</td><td><strong>${r.total}</strong></td></tr>`
                )
                .join("")}
              <tr class="tot-row">
                <td>Total</td>
                <td>${totalGen} (${pct(totalGen)}%)</td>
                <td>${totalEsp} (${pct(totalEsp)}%)</td>
                <td>${totalEspz} (${pct(totalEspz)}%)</td>
                <td>${totalCredCalculados} ${unidadMetrica}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- ZONA INFERIOR: MATRIZ ABET + OBJETIVOS EDUCACIONALES -->
    <div class="bottom-grid">
      <div class="abet-wrap">
        <table class="abet-table">
          <thead>
            <tr>
              <th class="abet-corner">Curso ⇒<br />Competencia ⇓</th>
              ${abetHeaderHtml || "<th>Malla en configuración</th>"}
            </tr>
          </thead>
          <tbody>
            ${abetRowsHtml}
          </tbody>
        </table>
      </div>

      <div class="obj-box">
        <h4>Objetivos educacionales</h4>
        <ol>
          <li>Cumplir y superar las expectativas del entorno profesional, científico y productivo en ${nombreEsc}.</li>
          <li>Desempeñarse como profesional, investigador o líder de equipos especializados y multidisciplinarios.</li>
          <li>Proponer soluciones innovadoras y sustentables basadas en el avance del estado del arte.</li>
          <li>Comunicar eficazmente proyectos, resultados técnicos e investigaciones a diversos niveles y ámbitos.</li>
          <li>Actualizarse y adaptarse autónomamente a nuevos conocimientos, metodologías y tecnologías de su campo.</li>
          <li>Comprender el impacto científico, ético, legal, social y ambiental de las soluciones de ${nombreEsc}.</li>
        </ol>
      </div>
    </div>

    <!-- LEARNING OUTCOMES + PIE INSTITUCIONAL -->
    <div class="outcomes-footer">
      <h5>Definición de Objetivos de Aprendizaje (Learning Outcomes)</h5>
      <div><strong>Nivel 1: Familiarizarse:</strong> El estudiante comprende un concepto básicamente. Responde: <em>¿Qué sabe sobre esto?</em></div>
      <div><strong>Nivel 2: Usar:</strong> El estudiante aplica conceptos en situaciones prácticas y resolución formal de problemas. Responde: <em>¿Cómo lo haría?</em></div>
      <div><strong>Nivel 3: Evaluar:</strong> El estudiante evalúa, justifica soluciones, diseña modelos y formula propuestas innovadoras. Responde: <em>¿Por qué este método?</em></div>
      <div class="poster-credit-line">
        <span>${escapeHtml(univNombre)} (${escapeHtml(univSigla)}) — ${nombreEsc}, Plan ${escapeHtml(planAnio)}.</span>
        <span>${
          esExterna
            ? `Universidad ${escapeHtml(universidad!.tipo)}${universidad!.licenciada_sunedu ? " (Licenciada SUNEDU)" : ""} • ${escapeHtml(universidad!.modalidades || "Presencial")} • Sede: ${escapeHtml(universidad!.ciudad)}${urlSegura ? ` • Fuente: ${escapeHtml(urlSegura)}` : ""}`
            : `Grado: ${escapeHtml(carrera.grado_academico)} • Título: ${escapeHtml(carrera.titulo_profesional)}`
        }</span>
      </div>
    </div>
  </div>

  <!-- TRAZADOR DE FLECHAS SVG DE PRERREQUISITOS ENTRE CURSOS -->
  <script>
    function dibujarFlechasPrerrequisitos() {
      var stage = document.getElementById('semesters-stage');
      var svg = document.getElementById('prereq-svg');
      if (!stage || !svg) return;
      var defs = svg.querySelector('defs');
      svg.innerHTML = '';
      if (defs) svg.appendChild(defs);

      var stageRect = stage.getBoundingClientRect();
      var nodos = stage.querySelectorAll('.course-node[data-code]');
      var mapa = {};
      for (var i = 0; i < nodos.length; i++) {
        var el = nodos[i];
        mapa[el.getAttribute('data-code')] = el;
      }

      for (var j = 0; j < nodos.length; j++) {
        var destino = nodos[j];
        var reqsStr = destino.getAttribute('data-reqs') || '';
        if (!reqsStr) continue;
        var reqs = reqsStr.split(',');
        var dRect = destino.getBoundingClientRect();
        var x2 = dRect.left - stageRect.left + dRect.width / 2;
        var y2 = dRect.top - stageRect.top;

        for (var k = 0; k < reqs.length; k++) {
          var reqCode = reqs[k].trim();
          var origen = mapa[reqCode];
          if (!origen) continue;
          var oRect = origen.getBoundingClientRect();
          var x1 = oRect.left - stageRect.left + oRect.width / 2;
          var y1 = oRect.bottom - stageRect.top;
          var dy = Math.max(12, (y2 - y1) * 0.45);
          var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          path.setAttribute('d', 'M ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' C ' + x1.toFixed(1) + ' ' + (y1 + dy).toFixed(1) + ', ' + x2.toFixed(1) + ' ' + (y2 - dy).toFixed(1) + ', ' + x2.toFixed(1) + ' ' + (y2 - 2).toFixed(1));
          path.setAttribute('fill', 'none');
          path.setAttribute('stroke', 'rgba(71, 85, 105, 0.42)');
          path.setAttribute('stroke-width', '1');
          path.setAttribute('marker-end', 'url(#arrow-req)');
          svg.appendChild(path);
        }
      }
    }
    window.addEventListener('load', function() {
      setTimeout(dibujarFlechasPrerrequisitos, 120);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function() {
          setTimeout(dibujarFlechasPrerrequisitos, 60);
        });
      }
    });
    window.addEventListener('resize', dibujarFlechasPrerrequisitos);
  </script>
</body>
</html>`;
}

/**
 * Genera el Reporte Oficial Imprimible del Plan de Estudios (A4 Vertical) con facultad, área y año dinámicos.
 */
export function generarHtmlMallaImprimible(params: {
  carrera: Carrera;
  cursos: CursoMalla[];
  facultad?: FacultadUnmsm;
  area?: AreaAcademica;
  universidad?: UniversidadPeru;
  nombrePrograma?: string;
  planAnioOverride?: string;
  creditosPublicados?: boolean;
  fuenteUrl?: string;
  fuenteNota?: string;
}): string {
  const {
    carrera,
    cursos,
    facultad,
    area,
    universidad,
    nombrePrograma,
    planAnioOverride,
    creditosPublicados = true,
    fuenteUrl,
    fuenteNota,
  } = params;
  const esExterna = Boolean(universidad && universidad.id !== "unmsm");
  const univColor = esExterna
    ? sanitizarColorCss(universidad!.color_hex, "#002855")
    : "#002855";
  const univSigla = esExterna ? universidad!.sigla : "UNMSM";
  const univNombre = esExterna
    ? universidad!.nombre
    : "Universidad Nacional Mayor de San Marcos";
  const tituloProg = esExterna ? nombrePrograma || carrera.nombre : carrera.nombre;
  const planAnio = (planAnioOverride && planAnioOverride.trim()) || obtenerPlanAnio(carrera);
  const nombreFacultad = esExterna
    ? `${universidad!.sigla} — ${universidad!.ciudad}`
    : facultad?.nombre || "Universidad Nacional Mayor de San Marcos";
  const nombreArea = area ? `Área ${area.letra}: ${area.nombre_corto}` : univSigla;
  const usarCreditos =
    creditosPublicados !== false && cursos.some((c) => numeroSeguro(c.creditos) > 0);
  const totalCreditos = cursos
    .filter((c) => c.tipo_curso !== "E")
    .reduce((acc, c) => acc + numeroSeguro(c.creditos), 0);

  const ciclosImpresion = esExterna
    ? Array.from(
        new Set(
          cursos
            .map((c) => enteroSeguro(c.ciclo, 0))
            .filter((n) => n >= 1 && n <= 20)
        )
      ).sort((a, b) => a - b)
    : obtenerCiclosDinamicos(cursos);
  const bloquesCiclosHtml = ciclosImpresion
    .map((numCiclo) => {
      const cicloInt = enteroSeguro(numCiclo, 1);
      const cursosCiclo = cursos.filter((c) => enteroSeguro(c.ciclo) === cicloInt);
      const credCiclo = cursosCiclo
        .filter((c) => c.tipo_curso !== "E")
        .reduce((acc, c) => acc + numeroSeguro(c.creditos), 0);
      const filasHtml = cursosCiclo
        .map(
          (cur) =>
            `<tr>
              <td style="font-family:monospace;font-weight:700;color:${univColor}">${escapeHtml(cur.codigo)}</td>
              <td style="font-weight:600">${escapeHtml(cur.nombre_curso)}</td>
              ${usarCreditos ? `<td style="text-align:center">${numeroSeguro(cur.creditos).toFixed(1)}</td>` : ""}
              <td style="text-align:center">${cur.tipo_curso === "O" ? "OBLIGATORIO" : "ELECTIVO"}</td>
              <td style="font-family:monospace;font-size:11px">${
                cur.prerequisitos.length > 0 ? escapeHtml(cur.prerequisitos.join(", ")) : "Ninguno"
              }</td>
            </tr>`
        )
        .join("");

      return `<div style="margin-bottom:16px;page-break-inside:avoid;border:1px solid #CBD5E1;border-radius:8px;overflow:hidden">
        <div style="background:${univColor};color:#FFF;padding:8px 14px;display:flex;justify-content:space-between">
          <strong>CICLO ${cicloInt}</strong>
          <span>${cursosCiclo.length} Asignaturas${usarCreditos ? ` • ${credCiclo.toFixed(1)} Créditos Obligatorios` : ""}</span>
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:12px">
          <tbody>${filasHtml || '<tr><td colspan="5" style="color:#64748b;font-style:italic">Sin cursos registrados aún.</td></tr>'}</tbody>
        </table>
      </div>`;
    })
    .join("");

  const urlSegura = sanitizarUrlHttp(fuenteUrl);

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Plan de Estudios ${escapeHtml(planAnio)} — ${escapeHtml(tituloProg)} | ${escapeHtml(univSigla)}</title>
  <style>
    body{font-family:'Segoe UI',Arial,sans-serif;color:#0F172A;margin:24px}
    td{padding:6px 10px;border-bottom:1px solid #E2E8F0}
    @media print{.no-print{display:none!important}}
  </style>
</head>
<body>
  <div class="no-print" style="margin-bottom:16px;text-align:right">
    <button onclick="window.print()" style="background:${univColor};color:#fff;border:none;padding:10px 18px;border-radius:8px;font-weight:700;cursor:pointer">🖨️ Imprimir / Guardar PDF</button>
  </div>
  <div style="border-bottom:3px solid ${univColor};padding-bottom:12px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:flex-end;gap:12px">
    <div>
      <div style="font-size:11px;font-weight:700;color:${univColor};text-transform:uppercase">${escapeHtml(univNombre)} • ${escapeHtml(nombreArea)}</div>
      <h1 style="margin:4px 0;font-size:19px;color:#0F172A">${escapeHtml(nombreFacultad.toUpperCase())}</h1>
      <h2 style="margin:2px 0;font-size:15px">PLAN DE ESTUDIOS ${escapeHtml(planAnio)} — ${escapeHtml(tituloProg.toUpperCase())}</h2>
      ${fuenteNota ? `<div style="font-size:11px;color:#475569;margin-top:4px">${escapeHtml(fuenteNota)}</div>` : ""}
    </div>
    <div style="text-align:right;font-size:11px;white-space:nowrap">
      <div><strong>Asignaturas:</strong> ${cursos.length}</div>
      ${usarCreditos ? `<div><strong>Créditos Obligatorios:</strong> ${totalCreditos.toFixed(1)}</div>` : ""}
      ${esExterna && urlSegura ? `<div><a href="${escapeHtml(urlSegura)}" target="_blank" rel="noopener noreferrer" style="color:${univColor};font-weight:700">Fuente oficial ↗</a></div>` : `<div><strong>Grado:</strong> ${escapeHtml(carrera.grado_academico)}</div>`}
    </div>
  </div>
  ${bloquesCiclosHtml}
</body>
</html>`;
}
