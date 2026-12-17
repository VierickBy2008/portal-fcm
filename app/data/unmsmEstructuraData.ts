import type {
  AreaAcademica,
  Carrera,
  ColorTemaUnmsm,
  FacultadUnmsm,
  TemaCarreraConfig,
} from "@/app/types/portal";

// ============================================================================
// PALETA DE TEMAS REUTILIZABLES POR COLOR (COMPATIBLE CON TODAS LAS CARRERAS)
// ============================================================================
export const TEMAS_POR_COLOR: Record<ColorTemaUnmsm, TemaCarreraConfig> = {
  blue: {
    headerBg: "bg-gradient-to-r from-[#002855] via-blue-900 to-blue-700",
    borderAccent: "border-blue-400",
    cardHoverBorder:
      "hover:!border-blue-500 dark:hover:!border-blue-400 hover:!shadow-[0_18px_36px_-10px_rgba(37,99,235,0.38)]",
    badgeSolid: "bg-blue-700 hover:bg-blue-600 text-white border-blue-500",
    badgeSoft: "bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/60 dark:text-blue-200 dark:border-blue-800",
    iconWrap: "bg-blue-50 border-blue-200 text-blue-700",
    textAccent: "text-blue-700 dark:text-blue-400",
    groupHoverText: "group-hover:text-blue-600 dark:group-hover:text-blue-400",
    tabActive: "bg-[#002855] text-white shadow-md border-b-2 border-blue-400",
    tabPillActive: "bg-blue-600 text-white",
    cycleBtn: "bg-[#002855] hover:bg-blue-900",
    cyclePill: "bg-blue-600 text-white",
  },
  red: {
    headerBg: "bg-gradient-to-r from-red-900 via-red-800 to-red-700",
    borderAccent: "border-red-300",
    cardHoverBorder:
      "hover:!border-red-600 dark:hover:!border-red-500 hover:!shadow-[0_18px_36px_-10px_rgba(220,38,38,0.38)]",
    badgeSolid: "bg-red-700 hover:bg-red-600 text-white border-red-500",
    badgeSoft: "bg-red-50 text-red-800 border-red-200 dark:bg-red-950/60 dark:text-red-200 dark:border-red-800",
    iconWrap: "bg-red-50 border-red-200 text-red-700",
    textAccent: "text-red-700 dark:text-red-400",
    groupHoverText: "group-hover:text-red-600 dark:group-hover:text-red-400",
    tabActive: "bg-red-800 text-white shadow-md border-b-2 border-red-300",
    tabPillActive: "bg-red-600 text-white",
    cycleBtn: "bg-red-800 hover:bg-red-700",
    cyclePill: "bg-red-600 text-white",
  },
  orange: {
    headerBg: "bg-gradient-to-r from-orange-800 via-orange-700 to-amber-600",
    borderAccent: "border-amber-300",
    cardHoverBorder:
      "hover:!border-amber-500 dark:hover:!border-amber-400 hover:!shadow-[0_18px_36px_-10px_rgba(245,158,11,0.38)]",
    badgeSolid: "bg-orange-600 hover:bg-orange-500 text-white border-orange-400",
    badgeSoft: "bg-orange-50 text-orange-800 border-orange-200 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800",
    iconWrap: "bg-orange-50 border-orange-200 text-orange-600",
    textAccent: "text-orange-600 dark:text-amber-400",
    groupHoverText: "group-hover:text-amber-600 dark:group-hover:text-amber-400",
    tabActive: "bg-orange-600 text-white shadow-md border-b-2 border-amber-200",
    tabPillActive: "bg-orange-800 text-white",
    cycleBtn: "bg-orange-700 hover:bg-orange-600",
    cyclePill: "bg-orange-900 text-white",
  },
  emerald: {
    headerBg: "bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-700",
    borderAccent: "border-emerald-400",
    cardHoverBorder:
      "hover:!border-emerald-500 dark:hover:!border-emerald-400 hover:!shadow-[0_18px_36px_-10px_rgba(16,185,129,0.38)]",
    badgeSolid: "bg-emerald-700 hover:bg-emerald-600 text-white border-emerald-500",
    badgeSoft: "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-800",
    iconWrap: "bg-emerald-50 border-emerald-200 text-emerald-700",
    textAccent: "text-emerald-700 dark:text-emerald-400",
    groupHoverText: "group-hover:text-emerald-600 dark:group-hover:text-emerald-400",
    tabActive: "bg-emerald-800 text-white shadow-md border-b-2 border-emerald-400",
    tabPillActive: "bg-emerald-600 text-white",
    cycleBtn: "bg-emerald-800 hover:bg-emerald-700",
    cyclePill: "bg-emerald-600 text-white",
  },
  purple: {
    headerBg: "bg-gradient-to-r from-purple-950 via-purple-800 to-fuchsia-800",
    borderAccent: "border-purple-400",
    cardHoverBorder:
      "hover:!border-purple-500 dark:hover:!border-purple-400 hover:!shadow-[0_18px_36px_-10px_rgba(147,51,234,0.38)]",
    badgeSolid: "bg-purple-700 hover:bg-purple-600 text-white border-purple-500",
    badgeSoft: "bg-purple-50 text-purple-800 border-purple-200 dark:bg-purple-950/60 dark:text-purple-200 dark:border-purple-800",
    iconWrap: "bg-purple-50 border-purple-200 text-purple-700",
    textAccent: "text-purple-700 dark:text-purple-400",
    groupHoverText: "group-hover:text-purple-600 dark:group-hover:text-purple-400",
    tabActive: "bg-purple-800 text-white shadow-md border-b-2 border-purple-300",
    tabPillActive: "bg-purple-600 text-white",
    cycleBtn: "bg-purple-800 hover:bg-purple-700",
    cyclePill: "bg-purple-600 text-white",
  },
  teal: {
    headerBg: "bg-gradient-to-r from-teal-900 via-teal-800 to-cyan-700",
    borderAccent: "border-teal-400",
    cardHoverBorder:
      "hover:!border-teal-500 dark:hover:!border-teal-400 hover:!shadow-[0_18px_36px_-10px_rgba(20,184,166,0.38)]",
    badgeSolid: "bg-teal-700 hover:bg-teal-600 text-white border-teal-500",
    badgeSoft: "bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-200 dark:border-teal-800",
    iconWrap: "bg-teal-50 border-teal-200 text-teal-700",
    textAccent: "text-teal-700 dark:text-teal-400",
    groupHoverText: "group-hover:text-teal-600 dark:group-hover:text-teal-400",
    tabActive: "bg-teal-800 text-white shadow-md border-b-2 border-teal-300",
    tabPillActive: "bg-teal-600 text-white",
    cycleBtn: "bg-teal-800 hover:bg-teal-700",
    cyclePill: "bg-teal-600 text-white",
  },
  indigo: {
    headerBg: "bg-gradient-to-r from-indigo-950 via-indigo-800 to-blue-800",
    borderAccent: "border-indigo-400",
    cardHoverBorder:
      "hover:!border-indigo-500 dark:hover:!border-indigo-400 hover:!shadow-[0_18px_36px_-10px_rgba(99,102,241,0.38)]",
    badgeSolid: "bg-indigo-700 hover:bg-indigo-600 text-white border-indigo-500",
    badgeSoft: "bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-200 dark:border-indigo-800",
    iconWrap: "bg-indigo-50 border-indigo-200 text-indigo-700",
    textAccent: "text-indigo-700 dark:text-indigo-400",
    groupHoverText: "group-hover:text-indigo-600 dark:group-hover:text-indigo-400",
    tabActive: "bg-indigo-800 text-white shadow-md border-b-2 border-indigo-300",
    tabPillActive: "bg-indigo-600 text-white",
    cycleBtn: "bg-indigo-800 hover:bg-indigo-700",
    cyclePill: "bg-indigo-600 text-white",
  },
};

export const IMAGENES_AREA_DEFAULT: Record<string, string> = {
  "area-a":
    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1100&q=80",
  "area-b":
    "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1100&q=80",
  "area-c":
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1100&q=80",
  "area-d":
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1100&q=80",
  "area-e":
    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1100&q=80",
};

// ============================================================================
// 5 ÁREAS ACADÉMICAS OFICIALES DE LA UNMSM (A, B, C, D y E)
// ============================================================================
export const AREAS_UNMSM_INICIALES: AreaAcademica[] = [
  {
    id: "area-a",
    letra: "A",
    nombre: "Área A: Ciencias de la Salud",
    nombre_corto: "Ciencias de la Salud",
    descripcion:
      "Facultades y escuelas dedicadas a la medicina humana, investigación biomédica, farmacia, odontología, veterinaria y psicología clínica.",
    color_tema: "emerald",
    imagen_url: IMAGENES_AREA_DEFAULT["area-a"],
  },
  {
    id: "area-b",
    letra: "B",
    nombre: "Área B: Ciencias Básicas",
    nombre_corto: "Ciencias Básicas",
    descripcion:
      "Núcleo científico de la Decana de América: Ciencias Matemáticas, Ciencias Físicas, Ciencias Biológicas y Química.",
    color_tema: "blue",
    imagen_url: IMAGENES_AREA_DEFAULT["area-b"],
  },
  {
    id: "area-c",
    letra: "C",
    nombre: "Área C: Ingeniería",
    nombre_corto: "Ingeniería",
    descripcion:
      "Innovación tecnológica, infraestructura, sistemas computacionales, electrónica, ingeniería industrial, minas, civil, química y agroindustria.",
    color_tema: "red",
    imagen_url: IMAGENES_AREA_DEFAULT["area-c"],
  },
  {
    id: "area-d",
    letra: "D",
    nombre: "Área D: Ciencias Económicas y de la Gestión",
    nombre_corto: "Ciencias Económicas y de la Gestión",
    descripcion:
      "Formación de líderes en economía, finanzas públicas e internacionales, contabilidad, auditoría, administración y negocios globales.",
    color_tema: "orange",
    imagen_url: IMAGENES_AREA_DEFAULT["area-d"],
  },
  {
    id: "area-e",
    letra: "E",
    nombre: "Área E: Humanidades y Ciencias Jurídicas y Sociales",
    nombre_corto: "Humanidades y Ciencias Jurídicas y Sociales",
    descripcion:
      "Derecho, ciencia política, letras, comunicación, filosofía, educación, historia, sociología, antropología y arqueología.",
    color_tema: "purple",
    imagen_url: IMAGENES_AREA_DEFAULT["area-e"],
  },
];

// ============================================================================
// 20 FACULTADES OFICIALES DE LA UNMSM AGRUPADAS EN SU ÁREA RESPECTIVA
// ============================================================================
export const FACULTADES_UNMSM_INICIALES: FacultadUnmsm[] = [
  // ÁREA A — CIENCIAS DE LA SALUD (5 Facultades)
  {
    id: "fac-medicina-humana",
    codigo: "FMH",
    nombre: "Facultad de Medicina",
    area_id: "area-a",
    descripcion: "San Fernando — Formación médica, obstetricia, enfermería, tecnología médica y nutrición.",
    color_tema: "emerald",
  },
  {
    id: "fac-farmacia-bioquimica",
    codigo: "FFB",
    nombre: "Facultad de Farmacia y Bioquímica",
    area_id: "area-a",
    descripcion: "Ciencias farmacéuticas, bioquímica clínica, toxicología y ciencia de los alimentos.",
    color_tema: "teal",
  },
  {
    id: "fac-odontologia",
    codigo: "FO",
    nombre: "Facultad de Odontología",
    area_id: "area-a",
    descripcion: "Salud estomatológica, rehabilitación oral, cirugía bucomaxilofacial e investigación clínica.",
    color_tema: "emerald",
  },
  {
    id: "fac-medicina-veterinaria",
    codigo: "FMV",
    nombre: "Facultad de Medicina Veterinaria",
    area_id: "area-a",
    descripcion: "Salud animal, sanidad pecuaria, salud pública veterinaria y conservación de fauna.",
    color_tema: "teal",
  },
  {
    id: "fac-psicologia",
    codigo: "FPSI",
    nombre: "Facultad de Psicología",
    area_id: "area-a",
    descripcion: "Psicología clínica, educativa, social, organizacional y neurociencias del comportamiento.",
    color_tema: "indigo",
  },

  // ÁREA B — CIENCIAS BÁSICAS (4 Facultades — Incluye la FCM con sus 4 escuelas completas)
  {
    id: "fac-ciencias-matematicas",
    codigo: "FCM",
    nombre: "Facultad de Ciencias Matemáticas",
    area_id: "area-b",
    descripcion: "Computación Científica, Matemática, Estadística e Investigación Operativa.",
    color_tema: "blue",
  },
  {
    id: "fac-ciencias-fisicas",
    codigo: "FCF",
    nombre: "Facultad de Ciencias Físicas",
    area_id: "area-b",
    descripcion: "Investigación en física teórica y experimental e ingeniería mecánica de fluidos.",
    color_tema: "indigo",
  },
  {
    id: "fac-ciencias-biologicas",
    codigo: "FCB",
    nombre: "Facultad de Ciencias Biológicas",
    area_id: "area-b",
    descripcion: "Ciencias biológicas, genética, biotecnología, microbiología y biodiversidad peruana.",
    color_tema: "emerald",
  },
  {
    id: "fac-quimica-ing-quimica",
    codigo: "FQIQ",
    nombre: "Facultad de Química e Ingeniería Química",
    area_id: "area-b",
    descripcion: "Química pura, ingeniería química e ingeniería agroindustrial.",
    color_tema: "teal",
  },

  // ÁREA C — INGENIERÍA (4 Facultades)
  {
    id: "fac-ing-sistemas-informatica",
    codigo: "FISI",
    nombre: "Facultad de Ingeniería de Sistemas e Informática",
    area_id: "area-c",
    descripcion: "Ingeniería de Sistemas, Ingeniería de Software y Ciencia de la Computación aplicados a la industria y la investigación.",
    color_tema: "blue",
  },
  {
    id: "fac-ing-electronica-electrica",
    codigo: "FIEE",
    nombre: "Facultad de Ingeniería Electrónica y Eléctrica",
    area_id: "area-c",
    descripcion: "Electrónica, energía eléctrica, telecomunicaciones e ingeniería biomédica.",
    color_tema: "red",
  },
  {
    id: "fac-ing-industrial",
    codigo: "FII",
    nombre: "Facultad de Ingeniería Industrial",
    area_id: "area-c",
    descripcion: "Ingeniería Industrial, Textil y Confecciones, Seguridad y Salud en el Trabajo, Transportes y Sistemas Ferroviarios, y Logística y Cadena de Suministros Digital.",
    color_tema: "orange",
  },
  {
    id: "fac-figmmg",
    codigo: "FIGMMG",
    nombre: "Facultad de Ingeniería Geológica, Minera, Metalúrgica y Geográfica",
    area_id: "area-c",
    descripcion: "Ingeniería Geológica, Geográfica, Minas, Metalúrgica, Civil, Ambiental y Arquitectura.",
    color_tema: "red",
  },

  // ÁREA D — CIENCIAS ECONÓMICAS Y DE LA GESTIÓN (3 Facultades)
  {
    id: "fac-ciencias-administrativas",
    codigo: "FCA",
    nombre: "Facultad de Ciencias Administrativas",
    area_id: "area-d",
    descripcion: "Administración, Turismo, Negocios Internacionales, Marketing y Gestión Pública.",
    color_tema: "orange",
  },
  {
    id: "fac-ciencias-contables",
    codigo: "FCC",
    nombre: "Facultad de Ciencias Contables",
    area_id: "area-d",
    descripcion: "Contabilidad, Gestión Tributaria, Auditoría Empresarial y Presupuesto Público.",
    color_tema: "orange",
  },
  {
    id: "fac-ciencias-economicas",
    codigo: "FCE",
    nombre: "Facultad de Ciencias Económicas",
    area_id: "area-d",
    descripcion: "Economía, Economía Pública y Economía Internacional.",
    color_tema: "blue",
  },

  // ÁREA E — HUMANIDADES Y CIENCIAS JURÍDICAS Y SOCIALES (4 Facultades)
  {
    id: "fac-derecho-ciencia-politica",
    codigo: "FDCP",
    nombre: "Facultad de Derecho y Ciencia Política",
    area_id: "area-e",
    descripcion: "Formación jurídica de excelencia y ciencia política en la Decana de América.",
    color_tema: "red",
  },
  {
    id: "fac-letras-ciencias-humanas",
    codigo: "FLCH",
    nombre: "Facultad de Letras y Ciencias Humanas",
    area_id: "area-e",
    descripcion: "Literatura, Filosofía, Lingüística, Comunicación Social, Arte, Bibliotecología, Danza, Conservación y Restauración, y Lenguas, Traducción e Interpretación.",
    color_tema: "purple",
  },
  {
    id: "fac-ciencias-sociales",
    codigo: "FCS",
    nombre: "Facultad de Ciencias Sociales",
    area_id: "area-e",
    descripcion: "Historia, Sociología, Antropología, Arqueología, Trabajo Social y Geografía.",
    color_tema: "indigo",
  },
  {
    id: "fac-educacion",
    codigo: "FE",
    nombre: "Facultad de Educación",
    area_id: "area-e",
    descripcion: "Educación Inicial, Primaria, Secundaria y Educación Física.",
    color_tema: "purple",
  },
];

// ============================================================================
// GENERADOR DE FICHAS COMPLETAS PARA TODAS LAS ESCUELAS DE LA UNMSM
// (MISMA ESTRUCTURA EXACTA QUE LAS 4 ESCUELAS DE LA FCM)
// ============================================================================
interface EscuelaSeedSpec {
  id: string;
  codigo: string;
  nombre: string;
  area_id: string;
  facultad_id: string;
  color_tema: ColorTemaUnmsm;
  subtitulo: string;
  pilares: [string, string, string];
  grado: string;
  titulo: string;
  duracion?: string;
  creditos?: number;
  plan_anio?: string;
  descripcion: string;
  vision?: string;
  perfil_egreso?: string;
  campo_laboral?: string;
  por_que_estudiar?: string;
  imagen_url?: string;
}

function buildCarreraUnmsm(s: EscuelaSeedSpec): Carrera {
  return {
    id: s.id,
    codigo_escuela: s.codigo,
    nombre: s.nombre,
    area_id: s.area_id,
    facultad_id: s.facultad_id,
    color_tema: s.color_tema,
    descripcion: s.descripcion,
    perfil_egreso:
      s.perfil_egreso ||
      `El egresado de ${s.nombre} de la UNMSM integra rigurosa formación científica, ética profesional y dominio técnico para liderar proyectos e investigación en el ámbito nacional e internacional.`,
    grado_academico: s.grado,
    titulo_profesional: s.titulo,
    vision_carrera:
      s.vision ||
      `Consolidarse como escuela referente en Latinoamérica en la formación de profesionales e investigadores de alto impacto en ${s.nombre}.`,
    campo_laboral:
      s.campo_laboral ||
      `Instituciones públicas y privadas, centros de investigación científica, docencia universitaria, consultoría especializada y organismos internacionales vinculados a ${s.nombre}.`,
    por_que_estudiar:
      s.por_que_estudiar ||
      `La UNMSM, Decana de América, ofrece plana docente con investigadores RENACYT, tradición académica de excelencia, laboratorios especializados y sólida inserción profesional.`,
    imagen_referencial_url:
      s.imagen_url || IMAGENES_AREA_DEFAULT[s.area_id] || IMAGENES_AREA_DEFAULT["area-b"],
    triptico_pdf_url: "",
    subtitulo_bento: s.subtitulo,
    pilares_bento: s.pilares,
    creditos_bento: s.creditos || 210,
    duracion_bento: s.duracion || "5 años • 10 ciclos",
    plan_estudios_anio: s.plan_anio || "2026",
  };
}

const OTRAS_ESCUELAS_UNMSM_SPEC: EscuelaSeedSpec[] = [
  // ==================== ÁREA A: CIENCIAS DE LA SALUD ====================
  {
    id: "medicina-humana",
    codigo: "E.P. 01.1",
    nombre: "Medicina Humana",
    area_id: "area-a",
    facultad_id: "fac-medicina-humana",
    color_tema: "emerald",
    subtitulo: "Medicina Clínica, Cirugía, Pediatría, Gineco-Obstetricia & San Fernando",
    pilares: ["Ciencias Básicas y Morfofisiología", "Medicina Interna, Cirugía y Pediatría", "Salud Pública, Investigación e Internado"],
    grado: "Bachiller en Medicina",
    titulo: "Médico Cirujano",
    duracion: "7 años • Internado Médico",
    creditos: 387,
    plan_anio: "2024",
    imagen_url: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma médicos cirujanos de excelencia científica, clínica y humanística en la histórica Facultad de Medicina San Fernando, integrando ciencias básicas, clínica hospitalaria, atención integral en comunidad e internado rotatorio.",
    vision:
      "Consolidarse como la escuela médica líder de América Latina en investigación biomédica, formación clínica de alta complejidad y servicio a la salud pública del Perú.",
    perfil_egreso:
      "El Médico Cirujano de San Fernando domina el diagnóstico clínico y por imágenes, medicina interna, cirugía, pediatría, gineco-obstetricia, psiquiatría, emergencias, gerencia en salud e investigación médica con sólidos principios de ética y seguridad del paciente.",
    campo_laboral:
      "Hospitales nacionales y clínicas privadas, especialidades médico-quirúrgicas (residentado), institutos de investigación biomédica, gestión de servicios de salud (MINSA/EsSalud), docencia universitaria y organismos internacionales de salud.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2024 articula ciencias básicas integradas, rotaciones anuales en Medicina Interna, Cirugía, Pediatría y Gineco-Obstetricia, Atención Integral en Comunidad e Internado Médico en los principales hospitales del país.",
  },
  {
    id: "obstetricia",
    codigo: "E.P. 01.2",
    nombre: "Obstetricia",
    area_id: "area-a",
    facultad_id: "fac-medicina-humana",
    color_tema: "emerald",
    subtitulo: "Salud Materno-Perinatal, Obstetricia Clínica & Salud Reproductiva",
    pilares: ["Obstetricia Clínica y Patología Obstétrica", "Salud Sexual, Reproductiva y Perinatal", "Gestión Sanitaria e Internado Hospitalario"],
    grado: "Bachiller en Obstetricia",
    titulo: "Licenciado(a) en Obstetricia",
    duracion: "5 años • Internado Anual",
    creditos: 249,
    plan_anio: "2024",
    imagen_url: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma profesionales especialistas en salud sexual y reproductiva, obstetricia clínica y quirúrgica, psicoprofilaxis, diagnóstico por imágenes en obstetricia, neonatología básica, patología obstétrica e internado hospitalario.",
    vision:
      "Ser la escuela referente en el Perú en reducción de la morbimortalidad materna y perinatal, investigación en salud reproductiva y atención obstétrica humanizada de excelencia.",
    perfil_egreso:
      "El Licenciado en Obstetricia de la UNMSM lidera el control prenatal, la atención del parto y puerperio, psicoprofilaxis, planificación familiar, manejo de emergencias obstétricas, obstetricia comunitaria y gestión de programas de salud materna.",
    campo_laboral:
      "Institutos materno-perinatales, hospitales públicos y clínicas privadas, centros de atención primaria, consultorios obstétricos, gerencia de programas de salud reproductiva, docencia e investigación sanitaria.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2024 de la Facultad de Medicina combina formación biomédica rigurosa, Obstetricia I, II y III, diagnóstico por imágenes, medicina legal obstétrica e internado anual supervisado.",
  },
  {
    id: "enfermeria",
    codigo: "E.P. 01.3",
    nombre: "Enfermería",
    area_id: "area-a",
    facultad_id: "fac-medicina-humana",
    color_tema: "teal",
    subtitulo: "Cuidado Integral del Adulto y Niño, Salud Comunitaria & Gestión Clínica",
    pilares: ["Cuidado Clínico del Adulto, Madre y Niño", "Salud Mental, Comunitaria y Paliativos", "Administración, Liderazgo e Internado"],
    grado: "Bachiller en Enfermería",
    titulo: "Licenciado(a) en Enfermería",
    duracion: "5 años • Internado Anual",
    creditos: 225,
    plan_anio: "2024",
    imagen_url: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma profesionales altamente calificados en el cuidado científico y humanizado a lo largo del ciclo vital: cuidado al adulto, madre y recién nacido, niño y adolescente, salud mental, cuidados paliativos, salud comunitaria y liderazgo hospitalario.",
    vision:
      "Consolidarse como escuela líder en ciencias del cuidado de enfermería, investigación clínica-comunitaria y gestión de servicios de salud en el Perú y la región.",
    perfil_egreso:
      "El Licenciado en Enfermería de San Marcos aplica el proceso de atención de enfermería (NANDA-NIC-NOC), dirige unidades de hospitalización y cuidados críticos, gestiona programas de inmunizaciones y prevención, y conduce indagación científica en salud.",
    campo_laboral:
      "Hospitales de alta complejidad (UCI, emergencias, centro quirúrgico, pediatría), clínicas privadas, redes de atención primaria y salud comunitaria, salud ocupacional, gestión sanitaria, docencia e investigación.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2024 integra cursos clínicos intensivos con ciencias básicas aplicadas, cuidados paliativos y terapia del dolor, gestión del riesgo en emergencias, indagación científica e internado hospitalario anual.",
  },
  {
    id: "tecnologia-medica",
    codigo: "E.P. 01.4",
    nombre: "Tecnología Médica",
    area_id: "area-a",
    facultad_id: "fac-medicina-humana",
    color_tema: "teal",
    subtitulo: "Laboratorio Clínico, Radiología, Terapia Física & Terapia Ocupacional",
    pilares: ["Laboratorio Clínico y Anatomía Patológica", "Radiología e Imágenes Diagnósticas", "Terapia Física y Terapia Ocupacional"],
    grado: "Bachiller en Tecnología Médica",
    titulo: "Licenciado en Tecnología Médica",
    duracion: "5 años • 10 ciclos",
    creditos: 220,
    plan_anio: "2024",
    imagen_url: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma tecnólogos médicos con sólida base en Estudios Generales de Ciencias de la Salud y especialización en cuatro áreas clínicas clave: Laboratorio Clínico y Anatomía Patológica, Terapia Física y Rehabilitación, Radiología y Terapia Ocupacional.",
    vision:
      "Ser la escuela líder del Perú en diagnóstico clínico de precisión, imagenología médica avanzada y rehabilitación integral centrada en el paciente.",
    perfil_egreso:
      "El Licenciado en Tecnología Médica de la Facultad de Medicina domina técnicas avanzadas de diagnóstico laboratorial, imágenes médicas, terapia física y ocupacional, garantizando control de calidad, bioseguridad e investigación aplicada.",
    campo_laboral:
      "Hospitales, clínicas y centros de diagnóstico por imágenes, laboratorios clínicos y de biología molecular, centros de medicina física y rehabilitación, deporte de alto rendimiento, industria diagnóstica y docencia.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2024 de la Facultad de Medicina San Fernando inicia con una rigurosa formación científica común en biofísica, biología celular, química e informática en salud, abriendo paso a cuatro especialidades de altísima demanda clínica.",
  },
  {
    id: "nutricion",
    codigo: "E.P. 01.5",
    nombre: "Nutrición",
    area_id: "area-a",
    facultad_id: "fac-medicina-humana",
    color_tema: "emerald",
    subtitulo: "Nutrición Clínica, Soporte Metabólico, Seguridad Alimentaria & Salud Pública",
    pilares: ["Nutrición Clínica y Estados Patológicos", "Seguridad Alimentaria y Nutrición Pública", "Servicios de Alimentación, Deporte y Calidad"],
    grado: "Bachiller en Nutrición",
    titulo: "Licenciado en Nutrición",
    duracion: "5 años • 10 ciclos",
    creditos: 208,
    plan_anio: "2024",
    imagen_url: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma profesionales expertos en metabolismo, valoración nutricional y composición corporal, dietoterapia en estados patológicos, soporte nutricional, nutrición deportiva, control de calidad de alimentos, seguridad alimentaria y políticas públicas.",
    vision:
      "Liderar la ciencia de la alimentación y nutrición en el Perú, combatiendo la malnutrición y las enfermedades crónicas mediante intervención clínica basada en evidencia y políticas públicas sostenibles.",
    perfil_egreso:
      "El Licenciado en Nutrición de San Fernando prescribe terapia nutricional clínica y soporte metabólico, dirige servicios hospitalarios e industriales de alimentación, diseña programas de nutrición pública y evalúa la calidad e inocuidad alimentaria.",
    campo_laboral:
      "Hospitales y clínicas (nutrición clínica y soporte metabólico), clubes y centros deportivos, concesionarios y servicios de alimentación colectiva, industria alimentaria, programas sociales del Estado, ONG y consultoría privada.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2024 integra bioquímica, fisiopatología, nutrición en estados patológicos I y II, nutrición deportiva, análisis de alimentos y dos ciclos completos de prácticas preprofesionales en nutrición clínica y pública.",
  },
  {
    id: "farmacia-y-bioquimica",
    codigo: "E.P. 04.1",
    nombre: "Farmacia y Bioquímica",
    area_id: "area-a",
    facultad_id: "fac-farmacia-bioquimica",
    color_tema: "teal",
    subtitulo: "Diseño de Fármacos, Farmacoterapia Clínica, Bioquímica & Industria Farmacéutica",
    pilares: ["Química Farmacéutica y Farmacotecnia", "Farmacología Clínica y Atención Farmacéutica", "Bioquímica, Análisis Clínicos y Biotecnología"],
    grado: "Bachiller en Farmacia y Bioquímica",
    titulo: "Químico Farmacéutico",
    duracion: "6 años • 11 ciclos",
    creditos: 269,
    plan_anio: "2018",
    imagen_url: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma químicos farmacéuticos con sólida preparación científica en química analítica instrumental, química orgánica y farmacéutica, farmacotecnia, farmacología clínica, bioquímica avanzada, genómica funcional, análisis clínicos, dermofarmacia, farmacia hospitalaria y asuntos regulatorios.",
    vision:
      "Ser la facultad farmacéutica referente en el Perú y Latinoamérica por su excelencia en investigación de medicamentos, bioquímica clínica, atención farmacéutica e innovación biotecnológica.",
    perfil_egreso:
      "El Químico Farmacéutico de la UNMSM diseña, formula y controla la calidad de medicamentos y productos biológicos, lidera la farmacoterapia y atención farmacéutica hospitalaria y comunitaria, dirige análisis clínicos y bromatológicos, y gestiona asuntos regulatorios sanitarios.",
    campo_laboral:
      "Industria farmacéutica y biotecnológica (I+D, producción y aseguramiento de calidad), farmacias hospitalarias y comunitarias, laboratorios de análisis clínicos y control de calidad, organismos reguladores (DIGEMID/INS), dermocosmética y docencia universitaria.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2018 articula diez ciclos de formación científica intensiva —desde Química Farmacéutica y Farmacocinética Clínica hasta Genómica Funcional y Biotecnología— coronados por un Internado Farmacéutico integral en el undécimo ciclo.",
  },
  {
    id: "ciencia-de-los-alimentos",
    codigo: "E.P. 04.2",
    nombre: "Ciencia de los Alimentos",
    area_id: "area-a",
    facultad_id: "fac-farmacia-bioquimica",
    color_tema: "teal",
    subtitulo: "Química y Bioquímica Alimentaria, Inocuidad, Biotecnología & Innovación Nutracéutica",
    pilares: ["Química, Bioquímica y Microbiología de Alimentos", "Tecnología Alimentaria, Procesos e Inocuidad", "Nutrigenética, Calidad Total y Diseño de Alimentos"],
    grado: "Bachiller en Ciencia de los Alimentos",
    titulo: "Licenciado en Ciencia de los Alimentos",
    duracion: "6 años • 11 ciclos",
    creditos: 236,
    plan_anio: "2018",
    imagen_url: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma especialistas en el estudio científico, transformación, conservación, control de calidad e inocuidad de los alimentos, integrando química y bioquímica alimentaria, ingeniería de procesos, gastronomía molecular, microbiología e higiene, biotecnología, nutrigenética y diseño de alimentos funcionales.",
    vision:
      "Liderar la investigación alimentaria y la innovación agroindustrial en el Perú, revalorando la biodiversidad nacional mediante alimentos seguros, funcionales y sostenibles.",
    perfil_egreso:
      "El Licenciado en Ciencia de los Alimentos de la FFB-UNMSM formula y desarrolla nuevos alimentos y nutracéuticos, audita sistemas de inocuidad y gestión de la calidad total, evalúa toxicología y legislación alimentaria, y lidera proyectos de inversión agroindustrial.",
    campo_laboral:
      "Industria alimentaria y de bebidas (I+D, control de calidad e inocuidad HACCP/ISO), laboratorios bromatológicos y microbiológicos, organismos sanitarios (DIGESA/SANIPES/SENASA), agroexportación, consultoría en sistemas integrados de gestión y emprendimiento alimentario.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2018 combina rigurosidad químico-biológica con cursos de frontera como Gastronomía Molecular, Biotecnología Alimentaria, Nutrigenética y Ómicas, culminando con un ciclo exclusivo de Prácticas Pre-Profesionales.",
  },
  {
    id: "toxicologia",
    codigo: "E.P. 04.3",
    nombre: "Toxicología",
    area_id: "area-a",
    facultad_id: "fac-farmacia-bioquimica",
    color_tema: "emerald",
    subtitulo: "Toxicología Forense, Clínica, Ambiental, Ocupacional & Evaluación de Riesgos",
    pilares: ["Toxicología Forense, Criminalística y Química Legal", "Toxicología Clínica, Bioquímica y Toxicogenética", "Ecotoxicología, Salud Ambiental y Seguridad Industrial"],
    grado: "Bachiller en Toxicología",
    titulo: "Licenciado en Toxicología",
    duracion: "6 años • 11 ciclos",
    creditos: 246,
    plan_anio: "2018",
    imagen_url: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Única escuela profesional especializada en el Perú que forma expertos en la identificación analítica, mecanismos bioquímicos, evaluación de riesgos, prevención y control de agentes tóxicos en los ámbitos clínico, forense, ocupacional, alimentario, cosmético y ambiental.",
    vision:
      "Consolidarse como el centro académico de referencia en toxicología científica y forense de Sudamérica, protegiendo la salud humana, laboral y ambiental con evidencia analítica rigurosa.",
    perfil_egreso:
      "El Licenciado en Toxicología de la FFB-UNMSM ejecuta peritajes químico-toxicológicos y criminalísticos, diagnostica intoxicaciones clínicas y ocupacionales, evalúa toxicidad cancerígena, teratógena e inmunotoxicológica, y dirige estudios de ecotoxicología e impacto ambiental.",
    campo_laboral:
      "Instituto de Medicina Legal y laboratorios criminalísticos, hospitales y centros de información toxicológica, minería e industria (salud ocupacional y gestión ambiental), laboratorios antidoping y regulatorios, industria cosmética y alimentaria, e investigación científica.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2018 abarca todo el espectro de la disciplina —Toxicología Forense, Clínica, Ocupacional, Alimentaria, Cosmética, Ecotoxicología, Toxicogenética e Inmunotoxicología— respaldado por un ciclo íntegro de Prácticas Pre-Profesionales especializadas.",
  },
  {
    id: "odontologia",
    codigo: "E.P. 05.1",
    nombre: "Odontología",
    area_id: "area-a",
    facultad_id: "fac-odontologia",
    color_tema: "emerald",
    subtitulo: "Clínica Integral Estomatológica, Cirugía Bucomaxilofacial, Ortodoncia & Rehabilitación Oral",
    pilares: ["Clínica Integral del Adulto, Niño y Adolescente", "Cirugía Bucomaxilofacial, Imagenología y Patología", "Estomatología Rehabilitadora, Ortodoncia y Salud Comunitaria"],
    grado: "Bachiller en Odontología",
    titulo: "Cirujano Dentista",
    duracion: "6 años • 12 ciclos",
    creditos: 247,
    plan_anio: "2024",
    imagen_url: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma cirujanos dentistas con sólida preparación biomédica, preventiva, diagnóstica, rehabilitadora y quirúrgica en salud estomatológica, articulando cinco niveles de Clínica Integral del Adulto, tres de Clínica Integral del Niño y Adolescente, cuatro niveles de Cirugía Bucomaxilofacial e Internado Hospitalario I y II.",
    vision:
      "Liderar la formación estomatológica, la investigación clínica y la atención odontológica preventiva y de alta complejidad en el Perú, sirviendo con ética y rigor científico a la comunidad.",
    perfil_egreso:
      "El Cirujano Dentista de la FO-UNMSM diagnostica y trata integralmente las patologías del sistema estomatognático en adultos, niños y adolescentes, ejecuta procedimientos rehabilitadores, periodontales, ortodónticos y quirúrgicos, interpreta imagenología avanzada y gestiona servicios odontológicos y comunitarios.",
    campo_laboral:
      "Clínicas odontológicas y consultorios privados, hospitales del MINSA, EsSalud y Fuerzas Armadas, centros de salud comunitarios, especialidades clínicas (ortodoncia, implantología, rehabilitación oral, odontopediatría, cirugía maxilofacial), odontología legal y forense, e investigación universitaria.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2024 ofrece una progresión clínica intensiva y estructurada desde los primeros ciclos —Clínica Integral del Adulto I–V, Niño y Adolescente I–III, Estomatología Rehabilitadora I–IV, Cirugía Bucomaxilofacial I–IV e Imagenología I–III— coronada con dos semestres de Internado Hospitalario.",
  },
  {
    id: "medicina-veterinaria",
    codigo: "E.P. 08.1",
    nombre: "Medicina Veterinaria",
    area_id: "area-a",
    facultad_id: "fac-medicina-veterinaria",
    color_tema: "teal",
    subtitulo: "Clínica Veterinaria, Sanidad Animal & Salud Pública",
    pilares: ["Medicina Animal", "Producción Pecuaria", "Salud Pública y Zoonosis"],
    grado: "Bachiller en Medicina Veterinaria",
    titulo: "Médico Veterinario",
    duracion: "6 años • 12 ciclos",
    creditos: 240,
    descripcion:
      "Forma médicos veterinarios líderes en clínica de animales mayores y menores, epidemiología veterinaria, sanidad e investigación pecuaria.",
  },
  {
    id: "psicologia",
    codigo: "E.P. 18.1",
    nombre: "Psicología",
    area_id: "area-a",
    facultad_id: "fac-psicologia",
    color_tema: "indigo",
    subtitulo: "Psicología Clínica y de la Salud, Educativa, Social, Neuropsicología & Psicometría",
    pilares: ["Psicología Clínica, Psicopatología y Terapias Basadas en Evidencia", "Neuropsicología, Psicometría y Construcción de Pruebas", "Psicología Educativa, Social Comunitaria y Prácticas Intensivas I–II"],
    grado: "Bachiller en Psicología",
    titulo: "Licenciado en Psicología",
    duracion: "5 años • 10 ciclos",
    creditos: 240,
    plan_anio: "2022",
    imagen_url: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma psicólogos científicos con dominio de los procesos cognitivos, psicofisiología, neuropsicología, construcción de pruebas, evaluación de la personalidad, psicopatología, intervención cognitivo-conductual y psicodinámica, psicología educativa y comunitaria, coronados por dos semestres completos de Prácticas Preprofesionales I y II y tres talleres de tesis.",
    vision:
      "Liderar la formación psicológica, la investigación en salud mental y el desarrollo humano en el Perú, aportando profesionales éticos con rigor científico y vocación de servicio comunitario.",
    perfil_egreso:
      "El Licenciado en Psicología de la FPSI-UNMSM evalúa, diagnostica e interviene en problemáticas clínicas, educativas, sociales y neuropsicológicas, construye e interpreta instrumentos psicométricos y proyectivos, redacta informes especializados y gestiona programas de bienestar psicológico.",
    campo_laboral:
      "Hospitales, centros de salud mental comunitarios y consultorios clínicos, instituciones educativas y departamentos psicopedagógicos, programas sociales y ONG, investigación científica y neuropsicológica, asesoría forense y gestión de servicios psicológicos.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2022 combina psicometría rigurosa, neuropsicología y rutas electivas en Clínica, Educativa y Social —incluyendo Psicodiagnóstico de Rorschach, Psicoterapia Familiar y Psiconeuroinmunología— con un año íntegro de Prácticas Preprofesionales supervisadas.",
  },
  {
    id: "psicologia-organizacional",
    codigo: "E.P. 18.2",
    nombre: "Psicología Organizacional y de la Gestión Humana",
    area_id: "area-a",
    facultad_id: "fac-psicologia",
    color_tema: "indigo",
    subtitulo: "Gestión del Talento Humano, Comportamiento Organizacional, Digitalización & Seguridad Conductual",
    pilares: ["Psicometría, Selección por Competencias y Evaluación de Puestos", "Comportamiento, Cultura, Clima y Cambio Organizacional", "Psicología del Trabajo, Digitalización y Gestión del Talento"],
    grado: "Bachiller en Psicología Organizacional y de la Gestión Humana",
    titulo: "Licenciado en Psicología Organizacional y de la Gestión Humana",
    duracion: "5 años • 10 ciclos",
    creditos: 240,
    plan_anio: "2024",
    imagen_url: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Integra sólida formación en psicometría, neurofisiología, estadística aplicada y psicología del trabajo con estrategia organizacional moderna: selección y evaluación del desempeño, gestión por competencias, análisis de puestos, cultura y clima laboral, digitalización en las organizaciones, seguridad basada en el comportamiento, psicología económica y del consumidor.",
    vision:
      "Ser la escuela líder en psicología del trabajo y gestión humana en el Perú, formando especialistas capaces de potenciar el talento, el bienestar laboral y la transformación cultural de las organizaciones.",
    perfil_egreso:
      "El Licenciado en Psicología Organizacional y de la Gestión Humana diseña procesos de atracción, selección y desarrollo de talento, diagnostica clima y cultura laboral, lidera programas de cambio organizacional y salud ocupacional conductual, y elabora informes diagnósticos de alto nivel estratégico.",
    campo_laboral:
      "Gerencias de Gestión Humana, Talento y Desarrollo Organizacional en corporaciones y sector público, consultoras de headhunting, evaluación psicolaboral y cultura empresarial, seguridad y salud ocupacional conductual, experiencia del colaborador y psicología del consumidor.",
    por_que_estudiar:
      "Porque el renovado Plan de Estudios 2024 equilibra rigor científico en psicometría e investigación mixta con asignaturas clave para la empresa actual —Digitalización en las Organizaciones, Gestión por Competencias, Salud y Seguridad Basada en el Comportamiento— culminando con un semestre íntegro de Prácticas Preprofesionales.",
  },

  // ==================== ÁREA B: CIENCIAS BÁSICAS ====================
  // (Las 4 escuelas de FCM se mantienen intactas desde CARRERAS_INICIALES)
  {
    id: "ciencias-biologicas",
    codigo: "E.P. 10.1",
    nombre: "Ciencias Biológicas",
    area_id: "area-b",
    facultad_id: "fac-ciencias-biologicas",
    color_tema: "emerald",
    subtitulo: "Biodiversidad, Botánica, Zoología, Hidrobiología, Bioinformática & Conservación",
    pilares: ["Biología Molecular, Bioinformática y Evolución", "Botánica, Zoología, Hidrobiología y Pesquería", "Ecología, Conservación y Restauración de Ecosistemas"],
    grado: "Bachiller en Ciencias Biológicas",
    titulo: "Biólogo",
    duracion: "5 años • 10 ciclos",
    creditos: 210,
    plan_anio: "2024",
    imagen_url: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma biólogos investigadores con sólido núcleo en biología celular, molecular, bioquímica, genética, diversidad animal y vegetal, hidrobiología, ecología, evolución, sistemática y bioinformática, complementado por una vasta oferta electiva en Botánica, Zoología, Hidrobiología, Biología Forense, SIG e Internado.",
    vision:
      "Liderar el estudio científico, la conservación y el aprovechamiento sostenible de la megadiversidad biológica del Perú desde la investigación básica, molecular y ecosistémica.",
    perfil_egreso:
      "El Biólogo de la FCB-UNMSM investiga la diversidad y dinámica de especies terrestres y acuáticas, diseña planes de conservación y restauración ecológica, ejecuta estudios de impacto ambiental, curatoría científica y análisis bioinformáticos y forenses.",
    campo_laboral:
      "Centros de investigación y Museo de Historia Natural, entidades ambientales y pesqueras (IMARPE, SERNANP, SERFOR, MINAM), consultoras de evaluación de impacto ambiental, laboratorios de biología molecular y forense, acuicultura, bionegocios y docencia universitaria.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2024 articula seis ciclos de formación científica integral con decenas de electivos de especialidad —desde Ecofisiología Vegetal y Plancton Marino hasta Ecología Molecular, Fitorremediación, Biomatemáticas e Internado.",
  },
  {
    id: "genetica-y-biotecnologia",
    codigo: "E.P. 10.2",
    nombre: "Genética y Biotecnología",
    area_id: "area-b",
    facultad_id: "fac-ciencias-biologicas",
    color_tema: "emerald",
    subtitulo: "Genómica, Transcriptómica, Proteómica, Ingeniería Genética & Biotecnología",
    pilares: ["Genética Molecular, Humana, Microbiana y Citogenética", "Bioinformática, Genómica, Transcriptómica y Proteómica", "Ingeniería Genética y Biotecnología Microbiana, Vegetal y Animal"],
    grado: "Bachiller en Genética y Biotecnología",
    titulo: "Biólogo Genetista Biotecnólogo",
    duracion: "5 años • 10 ciclos",
    creditos: 215,
    plan_anio: "2024",
    imagen_url: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Pionera en el Perú en ciencias ómicas y biotecnología moderna: integra biología molecular, genética humana y de poblaciones, citogenética, programación para ciencias de la vida, bioinformática, ingeniería genética, genómica, transcriptómica, proteómica e ingeniería bioquímica aplicada a sistemas microbianos, vegetales y animales.",
    vision:
      "Consolidarse como referente sudamericano en investigación genómica, medicina de precisión, mejoramiento genético sostenible e innovación biotecnológica.",
    perfil_egreso:
      "El Biólogo Genetista Biotecnólogo de la FCB-UNMSM diseña y modifica sistemas biológicos mediante ingeniería genética, analiza grandes volúmenes de datos genómicos y proteómicos, realiza diagnóstico citogenético y forense y lidera proyectos de bioprocesos y bionegocios.",
    campo_laboral:
      "Laboratorios de medicina genómica, farmacogenómica y genética forense, centros de biotecnología agropecuaria y farmacéutica, industria de bioprocesos, institutos de investigación biomédica y genómica (INS, INIA), startups biotech y posgrado internacional.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2024 incorpora Programación para Ciencias de la Vida, Bioinformática, Genómica y Transcriptómica, Proteómica, Recombinación del ADN y las tres biotecnologías (Microbiana, Vegetal y Animal), además de Internado o Prácticas Preprofesionales.",
  },
  {
    id: "microbiologia-y-parasitologia",
    codigo: "E.P. 10.3",
    nombre: "Microbiología y Parasitología",
    area_id: "area-b",
    facultad_id: "fac-ciencias-biologicas",
    color_tema: "teal",
    subtitulo: "Bacteriología, Virología, Micología, Parasitología, Clínica & Biotecnología Microbiana",
    pilares: ["Bacteriología, Virología, Micología y Parasitología I–III", "Microbiología Clínica, de Alimentos, Agrícola y Ambiental", "Microbiología Molecular, Bioinformática e Internado"],
    grado: "Bachiller en Microbiología y Parasitología",
    titulo: "Biólogo Microbiólogo Parasitólogo",
    duracion: "5 años • 10 ciclos",
    creditos: 215,
    plan_anio: "2024",
    imagen_url: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma especialistas en el estudio integral de bacterias, virus, hongos, parásitos y vectores, articulando fisiología microbiana, inmunología, ecología y microbiología molecular, bioinformática, microbiología clínica, de alimentos, agrícola, ambiental e industrial, y biotecnología microbiana.",
    vision:
      "Ser la escuela líder en microbiología y parasitología del país, contribuyendo a la vigilancia epidemiológica, la bioseguridad, la inocuidad alimentaria y la innovación biotecnológica.",
    perfil_egreso:
      "El Biólogo Microbiólogo Parasitólogo de la FCB-UNMSM ejecuta diagnósticos microbiológicos, virológicos, micológicos y parasitológicos de alta complejidad, implementa sistemas de gestión de calidad y bioseguridad, y desarrolla bioprocesos industriales y ambientales.",
    campo_laboral:
      "Hospitales, clínicas y laboratorios de análisis biomédico y salud pública (INS, MINSA), industria alimentaria, farmacéutica y agrícola, control de calidad y bioseguridad, remediación ambiental, control de plagas y centros de investigación biomédica.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2024 cubre a profundidad todas las ramas —Bacteriología, Micología, Virología, tres niveles de Parasitología, Artrópodos Vectores y Bioinformática— con opción a Internado I y II, Prácticas Preprofesionales y transferencia tecnológica.",
  },
  {
    id: "fisica",
    codigo: "E.P. 13.1",
    nombre: "Física",
    area_id: "area-b",
    facultad_id: "fac-ciencias-fisicas",
    color_tema: "indigo",
    subtitulo: "Mecánica Cuántica, Electromagnetismo, Física del Estado Sólido, Nuclear & Astrofísica",
    pilares: ["Mecánica Clásica, Electromagnetismo y Óptica", "Mecánica Cuántica, Física Estadística y Física Computacional", "Estado Sólido, Física Nuclear, Geofísica y Astrofísica"],
    grado: "Bachiller en Física",
    titulo: "Licenciado en Física",
    duracion: "5 años • 10 ciclos",
    creditos: 208,
    plan_anio: "2018",
    imagen_url: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma físicos científicos con dominio riguroso de la física matemática, física computacional, mecánica clásica, electricidad y magnetismo, óptica, electromagnetismo, termodinámica, física estadística, mecánica cuántica, física electrónica, física del estado sólido, física nuclear, geofísica y astrofísica.",
    vision:
      "Consolidarse como el núcleo nacional de investigación en física fundamental y aplicada, impulsando la ciencia de materiales, la física médica y nuclear, la geofísica y la astronomía en el Perú.",
    perfil_egreso:
      "El Licenciado en Física de la FCF-UNMSM formula y resuelve modelos teóricos y computacionales de fenómenos físicos complejos, diseña experimentos e instrumentación electrónica, investiga nuevos materiales y fenómenos nucleares o astrofísicos y ejerce cátedra superior.",
    campo_laboral:
      "Institutos científicos (IGP, IPEN, CONIDA, INICTEL), laboratorios de física de materiales y nanotecnología, física médica y protección radiológica, ciencia de datos y modelamiento computacional, industria tecnológica, docencia universitaria y doctorados internacionales.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2018 ofrece formación teórica, experimental y computacional profunda en todas las columnas de la física moderna —tres niveles de Física Matemática, dos de Mecánica Cuántica, Electromagnetismo, Física Electrónica, Estado Sólido, Nuclear, Geofísica y Astrofísica.",
  },
  {
    id: "ingenieria-mecanica-de-fluidos",
    codigo: "E.P. 13.2",
    nombre: "Ingeniería Mecánica de Fluidos",
    area_id: "area-b",
    facultad_id: "fac-ciencias-fisicas",
    color_tema: "blue",
    subtitulo: "Dinámica de Fluidos (CFD), Hidráulica, Turbomáquinas, Aerodinámica & Recursos Hídricos",
    pilares: ["Mecánica de Fluidos, Capa Límite, Aerodinámica y CFD", "Hidráulica Fluvial, Marítima, Hidrología y Recursos Hídricos", "Turbomáquinas, Centrales Hidroeléctricas, Piping y Energía"],
    grado: "Bachiller en Ingeniería Mecánica de Fluidos",
    titulo: "Ingeniero Mecánico de Fluidos",
    duracion: "5 años • 10 ciclos",
    creditos: 214,
    plan_anio: "2018",
    imagen_url: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Única escuela profesional de su especialidad en Sudamérica: forma ingenieros con dominio de la mecánica de medios continuos, flujo laminar, turbulento, compresible y transitorio, aerodinámica, transferencia de calor y masa, turbomáquinas, piping, hidráulica fluvial y marítima, centrales hidroeléctricas y dinámica de fluidos computacional (CFD).",
    vision:
      "Ser referente latinoamericano en ingeniería de fluidos, simulación CFD, gestión integral de recursos hídricos y sistemas energéticos sostenibles.",
    perfil_egreso:
      "El Ingeniero Mecánico de Fluidos de la FCF-UNMSM diseña y modela estructuras hidráulicas, sistemas de bombeo, redes de tuberías y centrales hidroeléctricas, simula flujos complejos mediante CFD y lidera proyectos en recursos hídricos, oceanografía costera y energía.",
    campo_laboral:
      "Empresas de saneamiento y recursos hídricos (ANA, SEDAPAL, proyectos de irrigación y presas), centrales hidroeléctricas y térmicas, minería y petróleo (piping, bombeo y ventilación), ingeniería portuaria y costera, climatización HVAC y simulación CFD.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2018 une física matemática avanzada con ingeniería aplicada de alto nivel —Flujo Turbulento, Turbomáquinas, Ingeniería de Piping, Hidráulica Marítima, Dinámica de Fluidos Computacional— y tres menciones electivas en Energía, Recursos Hídricos y Gestión.",
  },
  {
    id: "quimica",
    codigo: "E.P. 07.1",
    nombre: "Química",
    area_id: "area-b",
    facultad_id: "fac-quimica-ing-quimica",
    color_tema: "teal",
    subtitulo: "Química Inorgánica y Orgánica, Análisis Instrumental, Química Cuántica & Productos Naturales",
    pilares: ["Química Inorgánica, Orgánica y Productos Naturales", "Análisis Instrumental I–III y Aseguramiento de Calidad", "Fisicoquímica, Química Cuántica, Catálisis y Coloides"],
    grado: "Bachiller en Química",
    titulo: "Químico",
    duracion: "5 años • 10 ciclos",
    creditos: 215,
    plan_anio: "2018",
    imagen_url: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma científicos con profundo dominio teórico y experimental en química inorgánica, orgánica, analítica, fisicoquímica, química cuántica, bioquímica, análisis instrumental avanzado, química coloidal y de interfases, productos naturales y sistemas integrados de gestión de laboratorios.",
    vision:
      "Consolidarse como la escuela científica líder en investigación química pura y aplicada del Perú, generando conocimiento en catálisis, espectroscopia, biomoléculas, materiales avanzados y química ambiental.",
    perfil_egreso:
      "El Químico de la FQIQ-UNMSM diseña síntesis moleculares orgánicas e inorgánicas, opera instrumentación analítica de alta precisión, valida metodologías bajo sistemas integrados de calidad, investiga productos naturales de la biodiversidad peruana y lidera laboratorios científicos e industriales.",
    campo_laboral:
      "Laboratorios de análisis instrumental, control y aseguramiento de calidad (ISO 17025), industria farmacéutica, cosmética, alimentaria y minera, centros de I+D en materiales, polímeros y electroquímica, consultoría ambiental y carrera científica universitaria.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2018 combina formación teórica de alto rigor con laboratorios paralelos en prácticamente cada asignatura —cuatro niveles de Inorgánica, tres de Orgánica, tres de Análisis Instrumental, Química Cuántica y Catálisis— además de una amplia oferta electiva especializada.",
  },
  {
    id: "ingenieria-quimica",
    codigo: "E.P. 07.2",
    nombre: "Ingeniería Química",
    area_id: "area-b",
    facultad_id: "fac-quimica-ing-quimica",
    color_tema: "teal",
    subtitulo: "Procesos Industriales Sostenibles, Transferencia de Masa y Calor, Reactores & Diseño de Plantas",
    pilares: ["Fenómenos de Transporte y Operaciones Unitarias", "Diseño de Reactores, Control y Optimización de Procesos", "Diseño de Plantas, Biotecnología y Sostenibilidad Industrial"],
    grado: "Bachiller en Ingeniería Química",
    titulo: "Ingeniero Químico",
    duracion: "5 años • 10 ciclos",
    creditos: 220,
    plan_anio: "2018",
    imagen_url: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma ingenieros especialistas en el diseño, simulación, control, optimización y gestión de procesos físicos, químicos y biológicos a escala industrial, integrando balances de materia y energía, fenómenos de transporte, operaciones de transferencia de calor y masa, diseño de reactores, mineralurgia, biotecnología y diseño de plantas químicas.",
    vision:
      "Ser referente nacional e internacional en ingeniería de procesos sostenibles, eficiencia energética, transformación limpia de recursos naturales e innovación industrial.",
    perfil_egreso:
      "El Ingeniero Químico de la FQIQ-UNMSM diseña reactores, columnas de separación y plantas industriales completas, implementa instrumentación y control automático de procesos, evalúa factibilidad técnica y económica de proyectos y lidera operaciones seguras y ambientalmente responsables.",
    campo_laboral:
      "Industria petroquímica, refinerías e hidrocarburos, minería y mineralurgia, manufactura química, polímeros y papel, industria alimentaria y biotecnológica, plantas de tratamiento de aguas industriales, ingeniería de procesos y gerencia de proyectos.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2018 articula física, química y matemática aplicada con laboratorios de Ingeniería Química I y II, Instrumentación y Control de Procesos, Optimización, Análisis y Síntesis de Procesos y electivos de alto impacto en petroquímica, polímeros y medio ambiente.",
  },
  {
    id: "ingenieria-agroindustrial",
    codigo: "E.P. 07.3",
    nombre: "Ingeniería Agroindustrial",
    area_id: "area-b",
    facultad_id: "fac-quimica-ing-quimica",
    color_tema: "emerald",
    subtitulo: "Transformación Agroalimentaria, Operaciones Unitarias, Biotecnología & Agroexportación",
    pilares: ["Tecnología Post-Cosecha, Post-Beneficio y Agroindustria", "Operaciones Unitarias, Ingeniería del Frío y Diseño de Planta", "Calidad Alimentaria, Biotecnología y Agroexportación"],
    grado: "Bachiller en Ingeniería Agroindustrial",
    titulo: "Ingeniero Agroindustrial",
    duracion: "5 años • 10 ciclos",
    creditos: 210,
    plan_anio: "2018",
    imagen_url: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Integra ingeniería de procesos, química y microbiología alimentaria, tecnología post-cosecha y post-beneficio, ingeniería del frío, envases y embalaje, biotecnología, automatización y gestión comercial para dar alto valor agregado a los recursos agrícolas, pecuarios, forestales e hidrobiológicos del Perú.",
    vision:
      "Impulsar la competitividad global de la agroindustria peruana formando ingenieros capaces de innovar en bioprocesos, inocuidad alimentaria, sostenibilidad y agroexportación de excelencia.",
    perfil_egreso:
      "El Ingeniero Agroindustrial de la FQIQ-UNMSM diseña plantas y líneas de procesamiento agroindustrial, optimiza cadenas de frío y conservación, asegura sistemas de calidad e inocuidad, desarrolla nuevos productos con evaluación sensorial y formula proyectos de agroexportación.",
    campo_laboral:
      "Empresas agroexportadoras de frutas, granos, cafés y derivados, industrias lácteas, cárnicas, pesqueras y de bebidas, diseño de plantas agroindustriales, certificación y gestión de calidad, cadenas de suministro e innovación en bioprocesos.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2018 abarca la cadena completa del campo a los mercados globales —Operaciones Unitarias I–III, Ingeniería del Frío, Diseño de Planta, Biotecnología Agroindustrial y Agroexportación— junto con veinticinco electivos sectoriales desde lácteos y enología hasta nanotecnología agroindustrial.",
  },

  // ==================== ÁREA C: INGENIERÍA ====================
  {
    id: "ingenieria-de-sistemas",
    codigo: "E.P. 20.1",
    nombre: "Ingeniería de Sistemas",
    area_id: "area-c",
    facultad_id: "fac-ing-sistemas-informatica",
    color_tema: "blue",
    subtitulo: "Arquitectura Empresarial, Inteligencia Artificial & Gestión de TI",
    pilares: ["Arquitectura Empresarial & TI", "IA y Datos Masivos", "Seguridad y Sistemas Distribuidos"],
    grado: "Bachiller en Ingeniería de Sistemas",
    titulo: "Ingeniero de Sistemas",
    duracion: "5 años • 10 ciclos",
    creditos: 213,
    plan_anio: "2023",
    imagen_url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma ingenieros capaces de analizar, diseñar, integrar y auditar ecosistemas de información empresarial, sistemas distribuidos, analítica de datos masivos, ciberseguridad e inteligencia artificial.",
    vision:
      "Ser la escuela líder en el Perú y referente en América Latina en ingeniería de sistemas, gobierno de TI, transformación digital e investigación aplicada en sistemas inteligentes.",
    perfil_egreso:
      "El Ingeniero de Sistemas de la FISI-UNMSM lidera arquitectura empresarial, diseño y administración de bases de datos masivas, redes, seguridad de la información, auditoría de sistemas, minería de datos y proyectos de TI bajo estándares internacionales.",
    campo_laboral:
      "Gerencia y consultoría de TI, arquitectura empresarial y de servicios, ciencia e ingeniería de datos, auditoría y seguridad de la información, banca digital, sector público, startups tecnológicas y centros de I+D.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2023 integra arquitectura empresarial, sistemas distribuidos, inteligencia artificial y seguridad de la información con laboratorios especializados de la FISI y alta empleabilidad en el sector tecnológico.",
  },
  {
    id: "ingenieria-de-software",
    codigo: "E.P. 20.2",
    nombre: "Ingeniería de Software",
    area_id: "area-c",
    facultad_id: "fac-ing-sistemas-informatica",
    color_tema: "indigo",
    subtitulo: "Arquitectura de Software, Calidad, Seguridad & Sistemas Inteligentes",
    pilares: ["Arquitectura y Diseño de Software", "Calidad, Pruebas y Seguridad", "Software Web, Móvil e IA"],
    grado: "Bachiller en Ingeniería de Software",
    titulo: "Ingeniero de Software",
    duracion: "5 años • 10 ciclos",
    creditos: 226,
    plan_anio: "2023",
    imagen_url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Especializa en el ciclo de vida completo de productos de software críticos y escalables: ingeniería de requisitos, arquitectura, experiencia de usuario, pruebas formales, programación concurrente, ciberseguridad y software inteligente.",
    vision:
      "Posicionarse como escuela de excelencia internacional en ingeniería de software, innovación tecnológica, calidad certificada y creación de empresas de base tecnológica.",
    perfil_egreso:
      "El Ingeniero de Software de la FISI-UNMSM domina algorítmica avanzada, compiladores, arquitectura y diseño de software, aseguramiento de calidad, automatización, desarrollo web y móvil, analítica de datos y gestión de proyectos y riesgos de software.",
    campo_laboral:
      "Empresas Big Tech y fábricas de software, arquitectura de sistemas distribuidos y cloud, ingeniería QA/DevSecOps, desarrollo full-stack y móvil, liderazgo técnico (CTO/Tech Lead) y emprendimiento de startups SaaS.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2023 ofrece formación rigurosa en ingeniería de requisitos, arquitectura, pruebas, seguridad del software y práctica preprofesional, respaldada por una sólida cultura de programación competitiva e innovación.",
  },
  {
    id: "ciencia-de-la-computacion-fisi",
    codigo: "E.P. 20.3",
    nombre: "Ciencia de la Computación",
    area_id: "area-c",
    facultad_id: "fac-ing-sistemas-informatica",
    color_tema: "blue",
    subtitulo: "Teoría de la Computación, Compiladores, Gráficos, IA & Paralelismo",
    pilares: ["Algoritmos, Teoría y Compiladores", "Inteligencia Artificial y Ciencia de Datos", "Computación Paralela, Gráfica y Seguridad"],
    grado: "Bachiller en Ciencia de la Computación",
    titulo: "Licenciado en Ciencia de la Computación",
    duracion: "5 años • 10 ciclos",
    creditos: 218,
    plan_anio: "2023",
    imagen_url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma científicos de la computación en teoría de la computación, algorítmica y estructuras de datos avanzadas, compiladores, sistemas operativos, computación paralela y distribuida, computación gráfica, seguridad, ciencia de datos, inteligencia artificial y bioinformática.",
    vision:
      "Consolidarse como referente en investigación y desarrollo computacional de frontera en el Perú y Latinoamérica, formando profesionales capaces de crear nueva tecnología de software y algoritmos.",
    perfil_egreso:
      "El egresado de Ciencia de la Computación de la FISI-UNMSM diseña algoritmos de alta complejidad, compiladores, motores gráficos, sistemas distribuidos y seguros, modelos de inteligencia artificial, metaheurísticas y soluciones de bioinformática con rigor teórico y práctica preprofesional intensiva.",
    campo_laboral:
      "Centros de I+D y Big Tech, ingeniería de inteligencia artificial y ciencia de datos, desarrollo de compiladores y sistemas distribuidos, ciberseguridad, gráficos por computadora, videojuegos, bioinformática y posgrado científico internacional.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2023 combina fundamentos profundos en teoría de la computación, compiladores, paralelismo, gráficos e inteligencia artificial con dos ciclos intensivos de práctica preprofesional y tres seminarios de Proyecto Final de Carrera.",
  },
  {
    id: "ingenieria-electronica",
    codigo: "E.P. 19.1",
    nombre: "Ingeniería Electrónica",
    area_id: "area-c",
    facultad_id: "fac-ing-electronica-electrica",
    color_tema: "red",
    subtitulo: "Sistemas Embebidos, Control, IA Aplicada, Robótica & IoT",
    pilares: ["Sistemas Embebidos & Microelectrónica", "Automatización, Control y Robótica", "IA Aplicada, Visión y SCADA"],
    grado: "Bachiller en Ingeniería Electrónica",
    titulo: "Ingeniero Electrónico",
    duracion: "5 años • 10 ciclos",
    creditos: 222,
    plan_anio: "2022",
    imagen_url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma ingenieros en diseño de circuitos analógicos y digitales, sistemas embebidos, Linux, procesamiento digital de señales, electrónica de potencia, control automático, micro/nanosistemas, IoT e inteligencia artificial.",
    vision:
      "Ser referente nacional e internacional en investigación y desarrollo de hardware inteligente, automatización industrial, microelectrónica, robótica y transformación digital.",
    perfil_egreso:
      "El Ingeniero Electrónico de la FIEE-UNMSM diseña e integra hardware y firmware embebido, redes industriales SCADA, sistemas de control digital y robótica, procesamiento de señales, electrónica de potencia y soluciones de visión artificial y aprendizaje profundo.",
    campo_laboral:
      "Industria de automatización y robótica, diseño de hardware e IoT, minería e industria 4.0 (SCADA/PLC), telecomunicaciones, laboratorios de I+D, energía y startups de dispositivos inteligentes.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2022 incorpora tres líneas electivas de especialización de alta demanda: Telecomunicaciones (GET), Inteligencia Artificial Aplicada y Visión Artificial (GEIA), y Automatización, Robótica y redes SCADA (GEAC).",
  },
  {
    id: "ingenieria-electrica",
    codigo: "E.P. 19.2",
    nombre: "Ingeniería Eléctrica",
    area_id: "area-c",
    facultad_id: "fac-ing-electronica-electrica",
    color_tema: "red",
    subtitulo: "Sistemas de Potencia, Centrales, Renovables & Redes Inteligentes",
    pilares: ["Sistemas de Potencia y Alta Tensión", "Centrales Eléctricas y Renovables", "Subestaciones, Protección y Smart Grids"],
    grado: "Bachiller en Ingeniería Eléctrica",
    titulo: "Ingeniero Electricista",
    duracion: "5 años • 10 ciclos",
    creditos: 215,
    plan_anio: "2022",
    imagen_url: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Especializa en máquinas eléctricas, análisis, planificación, estabilidad y protección de sistemas de potencia, centrales eléctricas, líneas de transmisión, subestaciones, energías renovables y redes inteligentes.",
    vision:
      "Liderar la transición energética del Perú mediante ingenieros altamente capacitados en sistemas eléctricos de potencia, energías renovables, alta tensión y redes inteligentes.",
    perfil_egreso:
      "El Ingeniero Electricista de la FIEE-UNMSM proyecta, opera y protege centrales eléctricas, subestaciones, líneas de transmisión y distribución, automatización eléctrica, electrificación rural, calidad de energía y domótica/inmótica.",
    campo_laboral:
      "Empresas generadoras, transmisoras y distribuidoras de energía, COES, OSINERGMIN, minería e industria pesada, proyectos de energía solar/eólica, consultoría de alta tensión y eficiencia energética.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2022 combina una sólida formación en máquinas eléctricas, sistemas de potencia y centrales con cursos especializados en energías renovables, alta tensión, calidad de energía y redes inteligentes.",
  },
  {
    id: "ingenieria-de-telecomunicaciones",
    codigo: "E.P. 19.3",
    nombre: "Ingeniería de Telecomunicaciones",
    area_id: "area-c",
    facultad_id: "fac-ing-electronica-electrica",
    color_tema: "indigo",
    subtitulo: "Redes Ópticas, 5G/Móviles, Satelitales, SDN/NFV & Ciberseguridad",
    pilares: ["Redes Ópticas, Microondas y Satelitales", "SDN/NFV, Radio Definida y 5G", "Ciberseguridad, IoT y Big Data"],
    grado: "Bachiller en Ingeniería de Telecomunicaciones",
    titulo: "Ingeniero de Telecomunicaciones",
    duracion: "5 años • 10 ciclos",
    creditos: 216,
    plan_anio: "2022",
    imagen_url: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma especialistas en teoría de la información, redes de computadoras, antenas, comunicaciones inalámbricas, radio definido por software, SDN/NFV, fibra óptica, satélites, comunicaciones móviles, banda ancha y ciberseguridad.",
    vision:
      "Impulsar la conectividad nacional e innovación en infraestructura de telecomunicaciones de nueva generación, redes virtuales y seguridad digital desde la Decana de América.",
    perfil_egreso:
      "El Ingeniero de Telecomunicaciones de la FIEE-UNMSM diseña, despliega y gestiona redes ópticas, móviles y satelitales, arquitectura virtualizada SDN/NFV, ciberseguridad, procesamiento digital de señales e imágenes, y proyectos de conectividad rural y corporativa.",
    campo_laboral:
      "Operadores de telecomunicaciones y proveedores ISP, fabricantes de infraestructura de red, centros de datos y cloud, ciberseguridad, radiodifusión digital, organismos reguladores (OSIPTEL/MTC) y redes industriales.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2022 une ingeniería de RF, antenas, microondas y fibra óptica con tecnologías modernas como SDN/NFV, Radio Definida por Software (SDR), IoT, Big Data, Ciberseguridad y centros de datos.",
  },
  {
    id: "ingenieria-biomedica",
    codigo: "E.P. 19.4",
    nombre: "Ingeniería Biomédica",
    area_id: "area-c",
    facultad_id: "fac-ing-electronica-electrica",
    color_tema: "teal",
    subtitulo: "Bioinstrumentación, Bioseñales, Imágenes Médicas & Ingeniería Clínica",
    pilares: ["Instrumentación Biomédica y Bioseñales", "Imágenes Médicas y Salud Digital", "Ingeniería Clínica, Biomecánica y Biomateriales"],
    grado: "Bachiller en Ingeniería Biomédica",
    titulo: "Ingeniero Biomédico",
    duracion: "5 años • 10 ciclos",
    creditos: 216,
    plan_anio: "2022",
    imagen_url: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Integra ingeniería electrónica, física médica y ciencias biomédicas para diseñar sensores y transductores, instrumentación biomédica, procesamiento digital de bioseñales, imágenes médicas, biomecánica, biomateriales, rehabilitación, ingeniería clínica y salud digital.",
    vision:
      "Liderar la innovación tecnológica en salud en el Perú, formando ingenieros biomédicos capaces de desarrollar dispositivos médicos, gestionar tecnología hospitalaria y elevar la calidad del diagnóstico y tratamiento clínico.",
    perfil_egreso:
      "El Ingeniero Biomédico de la FIEE-UNMSM diseña, calibra y gestiona equipos biomédicos, procesa bioseñales e imágenes médicas, implementa sistemas de ingeniería hospitalaria y clínica, desarrolla soluciones de rehabilitación y prótesis, y formula proyectos de inversión en salud.",
    campo_laboral:
      "Hospitales y clínicas de alta complejidad (ingeniería clínica y hospitalaria), fabricantes y proveedores de dispositivos médicos, laboratorios de I+D en biónica y biomateriales, salud digital, metrología biomédica, regulación sanitaria y sector público de salud.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2022 integra formación científica en anatomía, fisiología y física médica con instrumentación biomédica, imágenes médicas, ingeniería clínica y electivos avanzados en biónica, ingeniería de tejidos, bioinformática y órganos artificiales.",
  },
  {
    id: "ingenieria-industrial",
    codigo: "E.P. 17.1",
    nombre: "Ingeniería Industrial",
    area_id: "area-c",
    facultad_id: "fac-ing-industrial",
    color_tema: "orange",
    subtitulo: "Operaciones, Industria 4.0/5.0, Supply Chain & Gestión Estratégica",
    pilares: ["Industria 4.0 y 5.0", "Operaciones y Cadena de Suministro", "Calidad, Finanzas y Proyectos"],
    grado: "Bachiller en Ingeniería Industrial",
    titulo: "Ingeniero Industrial",
    duracion: "5 años • 10 ciclos",
    creditos: 218,
    plan_anio: "2026",
    imagen_url: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Integra ingeniería de procesos, investigación operativa, manufactura, diseño 3D/CAD, calidad, logística, cadena de suministros, inteligencia artificial aplicada (Ingeniería de Prompt) e Industria 4.0 y 5.0.",
    vision:
      "Consolidarse como la escuela de Ingeniería Industrial más influyente del país, formando líderes en productividad sostenible, transformación digital industrial y excelencia operacional.",
    perfil_egreso:
      "El Ingeniero Industrial de la FII-UNMSM optimiza plantas, procesos de manufactura, cadenas logísticas, sistemas integrados de gestión, costos, finanzas, simulación de sistemas, mantenimiento y proyectos de inversión con visión estratégica global.",
    campo_laboral:
      "Dirección de operaciones y manufactura, gerencia de supply chain y comercio internacional, consultoría de mejora continua y calidad, banca y finanzas corporativas, emprendimiento industrial y tecnología.",
    por_que_estudiar:
      "Porque la Malla Curricular 2026 incorpora Inteligencia Artificial, Ingeniería de Prompt, Modelamiento y Simulación de Sistemas, Industria 4.0 y Gestión del Talento e Industria 5.0 con sólida formación en operaciones y proyectos.",
  },
  {
    id: "ingenieria-textil-y-confecciones",
    codigo: "E.P. 17.2",
    nombre: "Ingeniería Textil y Confecciones",
    area_id: "area-c",
    facultad_id: "fac-ing-industrial",
    color_tema: "orange",
    subtitulo: "Fibrología, Hilatura, Tejidos, Tintorería, Moda Digital & Industria 4.0",
    pilares: ["Hilatura, Tejidos y Tintorería", "Confecciones y Moda Digital", "Textiles Técnicos y Sostenibilidad"],
    grado: "Bachiller en Ingeniería Textil y Confecciones",
    titulo: "Ingeniero Textil y de Confecciones",
    duracion: "5 años • 10 ciclos",
    creditos: 216,
    plan_anio: "2026",
    imagen_url: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma ingenieros expertos en toda la cadena textil-confecciones: fibrología, hilatura, tejido plano y de punto, tintorería, lavandería, acabados, diseño de vestuario, software textil, control de calidad e Industria 4.0/5.0.",
    vision:
      "Impulsar la competitividad global de la industria textil y de la moda peruana mediante innovación en biopolímeros, nanotecnología textil, sostenibilidad y transformación digital.",
    perfil_egreso:
      "El Ingeniero Textil y de Confecciones de la FII-UNMSM gestiona plantas de hilatura, tejeduría, tintorería y confecciones; desarrolla productos textiles técnicos y sostenibles; aplica Lean Manufacturing, ERP textil, e-commerce y comercio internacional.",
    campo_laboral:
      "Empresas exportadoras y textiles de clase mundial, industria de confecciones y retail de moda, laboratorios de tintorería y calidad, consultoría Lean/ERP textil, desarrollo de marcas y comercio exterior.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2026 integra innovación en fibras peruanas e Industria 5.0 junto a electivos de vanguardia como Nanotecnología Textil, Biopolímeros Sostenibles, Diseño de Moda Digital, Coolhunting y ERP Textil.",
  },
  {
    id: "ingenieria-seguridad-salud-trabajo",
    codigo: "E.P. 17.3",
    nombre: "Ingeniería de Seguridad y Salud en el Trabajo",
    area_id: "area-c",
    facultad_id: "fac-ing-industrial",
    color_tema: "red",
    subtitulo: "Prevención de Riesgos, Higiene Ocupacional, SSOMA & Seguridad Minera",
    pilares: ["Prevención de Riesgos e Incendios", "Higiene, Toxicología y Ergonomía", "Gerencia SSOMA, Minería e Hidrocarburos"],
    grado: "Bachiller en Ingeniería de Seguridad y Salud en el Trabajo",
    titulo: "Ingeniero de Seguridad y Salud en el Trabajo",
    duracion: "5 años • 10 ciclos",
    creditos: 216,
    plan_anio: "2026",
    imagen_url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Especializa en prevención y control de riesgos laborales y ambientales, higiene y toxicología ocupacional, incendios y explosiones, ergonomía, seguridad minera, construcción, hidrocarburos, auditoría SSOMA y tratamiento ambiental.",
    vision:
      "Ser la escuela líder en Latinoamérica en ingeniería de seguridad, salud ocupacional y sostenibilidad ambiental, protegiendo la vida humana y la continuidad operativa en todas las industrias.",
    perfil_egreso:
      "El Ingeniero de Seguridad y Salud en el Trabajo de la FII-UNMSM diseña, dirige y audita Sistemas Integrados de Gestión SSOMA, planes de contingencia y trabajos de alto riesgo, investigación de accidentes, evaluación de impacto ambiental y administración de riesgos.",
    campo_laboral:
      "Gerencia y supervisión SSOMA en minería, hidrocarburos, construcción civil, manufactura y energía; auditoría ISO 45001/14001, aseguradoras de riesgos laborales, consultoría ambiental y fiscalización estatal.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2026 brinda formación científica e ingenieril altamente especializada en higiene ocupacional, seguridad eléctrica, contra incendios, hidrocarburos, construcción y minería, además de seguridad radiológica y patrimonial.",
  },
  {
    id: "ingenieria-de-transportes-y-sistemas-ferroviarios",
    codigo: "E.P. 17.4",
    nombre: "Ingeniería de Transportes y Sistemas Ferroviarios",
    area_id: "area-c",
    facultad_id: "fac-ing-industrial",
    color_tema: "teal",
    subtitulo: "Sistemas Ferroviarios, Movilidad Urbana, Transporte Multimodal & ITS",
    pilares: ["Sistemas Ferroviarios y Señalización", "Logística Multimodal y Terminales", "ITS, Simulación e IA en Transporte"],
    grado: "Bachiller en Ingeniería de Transportes y Sistemas Ferroviarios",
    titulo: "Ingeniero de Transportes y Sistemas Ferroviarios",
    duracion: "5 años • 10 ciclos",
    creditos: 220,
    plan_anio: "2026",
    imagen_url: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Pionera en el Perú en formación integral de sistemas ferroviarios, señalización, mantenimiento de vía, confiabilidad RAM, transporte urbano, carga multimodal, transporte aéreo, sistemas inteligentes (ITS), IA y Big Data aplicada al transporte.",
    vision:
      "Liderar la modernización del transporte público, redes ferroviarias y logística multimodal en el Perú y América Latina con estándares de seguridad SMS, confiabilidad RAM y sostenibilidad.",
    perfil_egreso:
      "El Ingeniero de Transportes y Sistemas Ferroviarios de la FII-UNMSM planifica, modela, simula y gerencia sistemas ferroviarios, metros, terminales, cadenas logísticas multimodales, sistemas inteligentes de transporte (ITS), tarifas y políticas públicas de movilidad.",
    campo_laboral:
      "Operadores de metros y ferrocarriles de carga y pasajeros, concesionarias de infraestructura vial y portuaria, aerolíneas y terminales, operadores logísticos multimodales, ATU/MTC, consultoría internacional de movilidad y smart cities.",
    por_que_estudiar:
      "Porque la Malla Curricular 2026 ofrece un enfoque ferroviario y multimodal único en el país, alineado con los grandes proyectos de metros, trenes y corredores logísticos del Perú, incorporando estándares RAM, SMS, ITS e Inteligencia Artificial.",
  },
  {
    id: "ingenieria-en-logistica-y-cadena-de-suministros-digital",
    codigo: "E.P. 17.5",
    nombre: "Ingeniería en Logística y Cadena de Suministros Digital",
    area_id: "area-c",
    facultad_id: "fac-ing-industrial",
    color_tema: "blue",
    subtitulo: "Supply Chain Digital, Puertos, Carga Aérea, IA & Comercio Global",
    pilares: ["Redes de Suministro Digitales e IA", "Operación Portuaria, Marítima y Aérea", "Analítica, Simulación y Comercio Global"],
    grado: "Bachiller en Ingeniería en Logística y Cadena de Suministros Digital",
    titulo: "Ingeniero en Logística y Cadena de Suministros Digital",
    duracion: "5 años • 10 ciclos",
    creditos: 219,
    plan_anio: "2026",
    imagen_url: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Carrera moderna orientada a la transformación digital de cadenas globales de suministro: analítica de datos, Machine Learning, Deep Learning, IA generativa, operación portuaria y aeroportuaria, transporte marítimo, aéreo e intermodal, comercio electrónico y logística sostenible.",
    vision:
      "Convertirse en la escuela pionera del Pacífico Sur en ingeniería logística digital, formando líderes preparados para los hubs portuarios, aeroportuarios y corredores intermodales de América Latina.",
    perfil_egreso:
      "El Ingeniero en Logística y Cadena de Suministros Digital de la FII-UNMSM diseña y simula redes digitales de suministro, pronostica demanda con minería de datos e IA, dirige operaciones portuarias, aeroportuarias, almacenes, contenedores y comercio internacional con inglés de negocios.",
    campo_laboral:
      "Terminales portuarios (hubs marítimos) y aeropuertos, operadores logísticos globales y agencias de carga, e-commerce y retail multicanal, industria manufacturera y energética, consultoría SCM digital y startups logísticas.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2026 integra Inteligencia Artificial, Aprendizaje Automático y Profundo, Simulación SCM, operación portuaria y de carga aérea, cuatro ciclos de inglés especializado y logística verde para los grandes hubs comerciales del Perú.",
  },
  {
    id: "ingenieria-civil",
    codigo: "E.P. 16.5",
    nombre: "Ingeniería Civil",
    area_id: "area-c",
    facultad_id: "fac-figmmg",
    color_tema: "red",
    subtitulo: "Estructuras Sismorresistentes, Geotecnia, Hidráulica, Vías & BIM",
    pilares: ["Estructuras, Concreto y Sismorresistencia", "Geotecnia, Hidráulica y Saneamiento", "Construcción, Infraestructura Vial y BIM"],
    grado: "Bachiller en Ingeniería Civil",
    titulo: "Ingeniero Civil",
    duracion: "5 años • 10 ciclos",
    creditos: 230,
    plan_anio: "2023",
    imagen_url: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma ingenieros especialistas en análisis estructural, concreto armado, ingeniería sismorresistente, puentes, geotecnia de suelos y rocas, hidráulica, obras hidráulicas, ingeniería vial, pavimentos, saneamiento básico y modelamiento BIM y SIG.",
    vision:
      "Ser referente nacional en ingeniería estructural sismorresistente, infraestructura resiliente y gestión moderna de proyectos constructivos sostenibles al servicio del desarrollo del país.",
    perfil_egreso:
      "El Ingeniero Civil de la FIGMMG-UNMSM proyecta, calcula, construye y supervisa edificaciones sismorresistentes, puentes, carreteras, presas, obras hidráulicas y redes de saneamiento utilizando herramientas BIM, SIG, análisis de elementos finitos y gestión de riesgos de desastres.",
    campo_laboral:
      "Empresas constructoras e inmobiliarias, consultoras de ingeniería estructural, vial e hidráulica, supervisión y gerencia de obras públicas y concesiones, ministerios y gobiernos regionales, laboratorios de materiales y geotecnia.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2023 articula formación rigurosa en estructuras sismorresistentes, concreto armado, puentes, obras hidráulicas y geotecnia con cursos obligatorios de BIM, SIG y electivos en túneles, presas, puertos, aeropuertos y elementos finitos.",
  },
  {
    id: "ingenieria-geologica",
    codigo: "E.P. 16.1",
    nombre: "Ingeniería Geológica",
    area_id: "area-c",
    facultad_id: "fac-figmmg",
    color_tema: "orange",
    subtitulo: "Yacimientos Minerales, Hidrocarburos, Geotecnia & Geología del Perú",
    pilares: ["Exploración, Yacimientos y Geoquímica", "Geología Estructural, Campo y Teledetección", "Geotecnia, Hidrogeología e Hidrocarburos"],
    grado: "Bachiller en Ingeniería Geológica",
    titulo: "Ingeniero Geólogo",
    duracion: "5 años • 10 ciclos",
    creditos: 218,
    plan_anio: "2023",
    imagen_url: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Escuela histórica y referente en geociencias aplicadas: mineralogía óptica, petrología ígnea, sedimentología, estratigrafía, tectónica, yacimientos minerales metálicos e industriales, prospección geofísica y geoquímica, hidrogeología, geotecnia e hidrocarburos.",
    vision:
      "Mantener el liderazgo académico y científico del Perú en investigación geológica andina, exploración responsable de recursos minerales y energéticos, y prevención de riesgos geológicos.",
    perfil_egreso:
      "El Ingeniero Geólogo de la FIGMMG-UNMSM caracteriza formaciones rocosas y cuencas sedimentarias, ejecuta cartografiado de campo, teledetección y prospección geofísica/geoquímica, evalúa yacimientos y reservorios, y diseña estudios geotécnicos e hidrogeológicos.",
    campo_laboral:
      "Compañías mineras y de exploración geológica, industria de petróleo, gas y energía geotérmica, consultoras de geotecnia y obras civiles, instituciones geocientíficas (INGEMMET/IGP), gestión de riesgos de desastres y recursos hídricos subterráneos.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2023 ofrece formación integral de campo y laboratorio en mineralogía, geología estructural, geología del Perú, geoestadística y yacimientos, con electivos en vulcanología, estabilidad de taludes, modelamiento geológico y logeo.",
  },
  {
    id: "ingenieria-geografica",
    codigo: "E.P. 16.2",
    nombre: "Ingeniería Geográfica",
    area_id: "area-c",
    facultad_id: "fac-figmmg",
    color_tema: "emerald",
    subtitulo: "Geomática, Teledetección, SIG, Geodesia & Ordenamiento Territorial",
    pilares: ["Geomática, Cartografía, SIG y Geodesia", "Ordenamiento Territorial y Catastro", "Cuencas, Riesgos de Desastres y Ambiente"],
    grado: "Bachiller en Ingeniería Geográfica",
    titulo: "Ingeniero Geógrafo",
    duracion: "5 años • 10 ciclos",
    creditos: 222,
    plan_anio: "2023",
    imagen_url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Integra topografía, fotogrametría, teledetección satelital, cartografía digital, geodesia, sistemas de información geográfica (SIG), hidrología, gestión integral de cuencas, catastro, saneamiento físico legal, ordenamiento territorial y gestión de riesgos de desastres.",
    vision:
      "Consolidarse como la escuela líder en geomática y planificación territorial sostenible del país, aportando inteligencia geoespacial para el desarrollo equilibrado de ciudades y regiones.",
    perfil_egreso:
      "El Ingeniero Geógrafo de la FIGMMG-UNMSM desarrolla proyectos de cartografía aplicada, procesamiento de imágenes satelitales, modelamiento espacial SIG, zonificación ecológica y económica, gestión de cuencas hidrográficas, catastro y reducción de riesgos climáticos.",
    campo_laboral:
      "Consultoras de geomática, drones y teledetección, gobiernos regionales y municipalidades (catastro y ordenamiento territorial), ministerios (MINAM, Vivienda, CENEPRED, ANA, IGN), consultoría ambiental y proyectos de infraestructura.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2023 une ciencia geoespacial de vanguardia (SIG, teledetección, geodesia, fotogrametría y prospectiva territorial) con gestión de cuencas, catastro y práctica preprofesional integrada.",
  },
  {
    id: "ingenieria-de-minas",
    codigo: "E.P. 16.3",
    nombre: "Ingeniería de Minas",
    area_id: "area-c",
    facultad_id: "fac-figmmg",
    color_tema: "red",
    subtitulo: "Minado Subterráneo y Superficial, Geomecánica, Voladura & Planeamiento",
    pilares: ["Minado Subterráneo, Superficial y Tunelería", "Geomecánica, Perforación y Voladura", "Planeamiento, Software Minero y Gestión Social"],
    grado: "Bachiller en Ingeniería de Minas",
    titulo: "Ingeniero de Minas",
    duracion: "5 años • 10 ciclos",
    creditos: 232,
    plan_anio: "2023",
    imagen_url: "https://images.unsplash.com/photo-1578319439584-104c94d37305?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma ingenieros especialistas en diseño y operación de minas subterráneas y a tajo abierto, mecánica de rocas, perforación y voladura, ventilación, tunelería, geoestadística, software minero, economía minera, gestión ambiental y relaciones comunitarias.",
    vision:
      "Liderar la formación de ingenieros de minas innovadores y éticos que impulsen una minería moderna, segura, digitalizada y ambiental y socialmente responsable en el Perú y el mundo.",
    perfil_egreso:
      "El Ingeniero de Minas de la FIGMMG-UNMSM planifica, diseña, simula y gerencia operaciones mineras subterráneas y superficiales, gestiona estabilidad geomecánica, costos, seguridad laboral, comercialización de minerales, fiscalización y cierre de minas.",
    campo_laboral:
      "Gran, mediana y pequeña minería metálica y no metálica, contratistas mineros y de tunelería, consultoras de planeamiento y geomecánica, proveedores de explosivos y maquinaria pesada, banca de inversión minera y organismos reguladores.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2023 ofrece cobertura integral de toda la cadena minera: perforación y voladura, mecánica de rocas, ventilación, tunelería, software minero I y II, análisis computacional, gerencia minera y gestión social y ambiental.",
  },
  {
    id: "ingenieria-metalurgica",
    codigo: "E.P. 16.4",
    nombre: "Ingeniería Metalúrgica",
    area_id: "area-c",
    facultad_id: "fac-figmmg",
    color_tema: "orange",
    subtitulo: "Concentración de Minerales, Hidro/Pirometalurgia & Ciencia de Materiales",
    pilares: ["Procesamiento y Concentración de Minerales", "Hidro, Piro y Electrometalurgia", "Siderurgia, Materiales, Soldadura y Corrosión"],
    grado: "Bachiller en Ingeniería Metalúrgica",
    titulo: "Ingeniero Metalúrgico",
    duracion: "5 años • 10 ciclos",
    creditos: 215,
    plan_anio: "2023",
    imagen_url: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma ingenieros expertos en transformación de minerales y ciencia de materiales: geometalurgia, preparación mecánica y concentración de minerales, termodinámica metalúrgica, hidrometalurgia, pirometalurgia, electrometalurgia, siderurgia, fundición, soldadura y corrosión.",
    vision:
      "Posicionarse como escuela referente en metalurgia extractiva sostenible, optimización de plantas concentradoras e innovación en materiales metálicos y aleaciones de alto desempeño.",
    perfil_egreso:
      "El Ingeniero Metalúrgico de la FIGMMG-UNMSM diseña, modela y optimiza plantas concentradoras y refinerías, ejecuta ensayos no destructivos y tratamientos térmicos, selecciona aleaciones, previene la corrosión y evalúa proyectos metalúrgicos bajo estándares ambientales.",
    campo_laboral:
      "Plantas concentradoras, fundiciones y refinerías mineras, industria siderúrgica y metalmecánica, laboratorios de ensayos no destructivos y control de calidad, ingeniería de soldadura y corrosión, comercialización de concentrados y consultoría de procesos.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2023 integra geometalurgia, hidrometalurgia, pirometalurgia, electrometalurgia, diseño de planta y optimización de procesos junto a ciencia de materiales, ensayos no destructivos y electivos en biometalurgia y automatización.",
  },
  {
    id: "ingenieria-ambiental",
    codigo: "E.P. 16.6",
    nombre: "Ingeniería Ambiental",
    area_id: "area-c",
    facultad_id: "fac-figmmg",
    color_tema: "emerald",
    subtitulo: "Calidad de Agua, Aire y Suelos, Modelamiento, Economía Circular & EIA",
    pilares: ["Calidad Ambiental y Aguas Residuales", "Modelamiento, Riesgos y Cambio Climático", "EIA, Auditoría, Biotecnología y Economía Circular"],
    grado: "Bachiller en Ingeniería Ambiental",
    titulo: "Ingeniero Ambiental",
    duracion: "5 años • 10 ciclos",
    creditos: 228,
    plan_anio: "2023",
    imagen_url: "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma ingenieros en diagnóstico, prevención y remediación ambiental: química y microbiología ambiental, geomática, calidad de agua, aire y suelos, gestión de residuos municipales y no municipales, ingeniería de aguas residuales, biotecnología ambiental, economía circular y auditoría.",
    vision:
      "Liderar la transición ecológica y la sostenibilidad en el Perú mediante ciencia e ingeniería ambiental de excelencia, formando profesionales comprometidos con ecosistemas resilientes y comunidades sostenibles.",
    perfil_egreso:
      "El Ingeniero Ambiental de la FIGMMG-UNMSM diseña plantas y tecnologías de tratamiento de aguas y residuos, elabora Estudios de Impacto Ambiental (EIA), ejecuta modelamiento ambiental y restauración de ecosistemas, y dirige auditorías y Sistemas Integrados de Gestión.",
    campo_laboral:
      "Consultoras de Estudios de Impacto Ambiental y monitoreo, gerencias ambientales en minería, energía, industria e infraestructura, entidades públicas (MINAM, OEFA, SENACE, ANA), plantas de saneamiento y tratamiento, ONG ambientales y organismos internacionales.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2023 combina química, física, microbiología y modelamiento ambiental con soluciones basadas en la naturaleza, economía circular, biotecnología ambiental, evaluación de impacto y fiscalización ambiental.",
  },
  {
    id: "arquitectura-y-urbanismo",
    codigo: "E.P. 16.7",
    nombre: "Arquitectura y Urbanismo",
    area_id: "area-c",
    facultad_id: "fac-figmmg",
    color_tema: "indigo",
    subtitulo: "Diseño Arquitectónico, Urbanismo Sostenible & Patrimonio",
    pilares: ["Diseño Arquitectónico", "Planificación Urbana", "Arquitectura Bioclimática"],
    grado: "Bachiller en Arquitectura y Urbanismo",
    titulo: "Arquitecto",
    descripcion:
      "Forma arquitectos comprometidos con el diseño habitable, sostenibilidad bioclimática, planificación urbana y preservación patrimonial.",
  },

  // ==================== ÁREA D: CIENCIAS ECONÓMICAS Y DE LA GESTIÓN ====================
  {
    id: "administracion",
    codigo: "E.P. 09.1",
    nombre: "Administración",
    area_id: "area-d",
    facultad_id: "fac-ciencias-administrativas",
    color_tema: "orange",
    subtitulo: "Alta Dirección Estratégica, Finanzas Corporativas, Talento Humano, Marketing & Logística",
    pilares: ["Dirección Estratégica, Prospectiva y Alta Gerencia", "Finanzas Corporativas, Proyectos y Gestión Pública", "Especialidades Electivas en Talento, Marketing y Operaciones"],
    grado: "Bachiller en Administración",
    titulo: "Licenciado en Administración",
    duracion: "5 años • 10 ciclos",
    creditos: 210,
    plan_anio: "2023",
    imagen_url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma directivos y estrategas con sólido dominio en procesos administrativos, economía, finanzas corporativas, investigación de mercados, cadena de valor, derecho empresarial y laboral, prospectiva empresarial, gestión pública, emprendimiento y gerencia general.",
    vision:
      "Ser la escuela líder en ciencias de la gestión en el Perú, formando líderes éticos e innovadores capaces de transformar organizaciones privadas, públicas y emprendimientos con impacto sostenible.",
    perfil_egreso:
      "El Licenciado en Administración de la FCA-UNMSM formula y ejecuta planes estratégicos, dirige finanzas corporativas y proyectos de inversión, optimiza cadenas de suministro, lidera equipos de alto desempeño y diseña estrategias comerciales y de transformación organizacional.",
    campo_laboral:
      "Alta dirección y gerencia general en empresas corporativas y PYMES, banca, mercado de capitales y finanzas, gerencia de talento humano, marketing y branding, operaciones y logística, consultoría estratégica, emprendimiento y gestión pública.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2023 combina un núcleo riguroso en economía, estadística, finanzas y estrategia con rutas electivas profundas en Talento Humano, Finanzas y Proyectos, Marketing y Neuromarketing, y Operaciones y Logística Internacional.",
  },
  {
    id: "administracion-de-turismo",
    codigo: "E.P. 09.2",
    nombre: "Administración de Turismo",
    area_id: "area-d",
    facultad_id: "fac-ciencias-administrativas",
    color_tema: "teal",
    subtitulo: "Gestión de Destinos Turísticos, Hotelería Internacional, Gastronomía & Turismo Sostenible",
    pilares: ["Planificación Estratégica y Gestión de Destinos Sostenibles", "Administración Hotelera, Sistemas GDS y Eventos", "Gastronomía, Patrimonio Cultural y Marketing Turístico"],
    grado: "Bachiller en Administración de Turismo",
    titulo: "Licenciado en Administración de Turismo",
    duracion: "5 años • 10 ciclos",
    creditos: 212,
    plan_anio: "2023",
    imagen_url: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Prepara gestores y estrategas en el sector turismo y hospitalidad integrando economía y legislación turística, patrimonio cultural y natural, marketing digital turístico, inteligencia artificial aplicada a la gestión, auditoría y dirección estratégica de destinos, agencias, congresos y establecimientos de hospedaje.",
    vision:
      "Posicionar al Perú como destino sostenible y competitivo de clase mundial mediante profesionales capaces de gestionar empresas turísticas, hoteleras y proyectos territoriales con visión global.",
    perfil_egreso:
      "El Licenciado en Administración de Turismo de la FCA-UNMSM planifica y gestiona destinos y circuitos turísticos, dirige hoteles, operadores y congresos internacionales, formula proyectos de inversión turística y promueve el patrimonio natural, cultural y gastronómico.",
    campo_laboral:
      "Cadenas hoteleras y resorts, agencias de viajes y operadores turísticos (sistemas GDS), organización de congresos y eventos internacionales, gestión de alimentos y bebidas, MINCETUR, PROMPERÚ, gobiernos locales y consultoría en turismo sostenible.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2023 incorpora cursos en inglés de gestión turística internacional, Inteligencia Artificial para la Administración y tres líneas de especialización práctica en Agencias y Viajes, Hotelería y Hospedaje, y Gastronomía y Enología.",
  },
  {
    id: "administracion-negocios-internacionales",
    codigo: "E.P. 09.3",
    nombre: "Administración de Negocios Internacionales",
    area_id: "area-d",
    facultad_id: "fac-ciencias-administrativas",
    color_tema: "blue",
    subtitulo: "Comercio Exterior, Gestión Aduanera, Logística Global & Finanzas Internacionales",
    pilares: ["Comercio Exterior, Tratados y Gestión Aduanera", "Estrategia de Internacionalización y Agronegocios", "Finanzas Globales, Marketing y Logística Internacional"],
    grado: "Bachiller en Administración de Negocios Internacionales",
    titulo: "Licenciado en Administración de Negocios Internacionales",
    duracion: "5 años • 10 ciclos",
    creditos: 215,
    plan_anio: "2023",
    imagen_url: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma ejecutivos globales en economía e integración internacional, tratados comerciales, clasificación arancelaria y gestión aduanera, logística y distribución física internacional, finanzas corporativas, agronegocios, interculturalidad, inteligencia artificial aplicada y dirección de empresas internacionales.",
    vision:
      "Liderar la inserción competitiva de las empresas peruanas en las cadenas globales de valor, formando estrategas bilingües y éticos en comercio exterior, inversión y cooperación internacional.",
    perfil_egreso:
      "El Licenciado en Administración de Negocios Internacionales de la FCA-UNMSM diseña planes de exportación e internacionalización, negocia contratos y tratados comerciales, gestiona operaciones aduaneras y de carga global, y evalúa inversiones y riesgos financieros internacionales.",
    campo_laboral:
      "Empresas exportadoras, importadoras y agroexportadoras, agencias de aduanas y operadores logísticos internacionales, navieras y puertos, banca de comercio exterior, embajadas y oficinas comerciales (OCEX), organismos multilaterales y consultoría global.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2023 exige dominio de idiomas (acreditación de inglés y una segunda lengua), integra Inteligencia Artificial para Negocios y ofrece menciones electivas en Dirección Financiera Internacional, Marketing Internacional y Logística Global.",
  },
  {
    id: "marketing",
    codigo: "E.P. 09.4",
    nombre: "Marketing",
    area_id: "area-d",
    facultad_id: "fac-ciencias-administrativas",
    color_tema: "orange",
    subtitulo: "Analítica Big Data, Branding, Neuromarketing, Marketing Digital & Inteligencia de Mercados",
    pilares: ["Investigación de Mercados, Big Data y Consumer Insight", "Branding, Neuromarketing, Product Management y Precios", "Especialidades en Marketing Digital/E-Commerce e Inteligencia de Mercados"],
    grado: "Bachiller en Marketing",
    titulo: "Licenciado en Marketing",
    duracion: "5 años • 10 ciclos",
    creditos: 221,
    plan_anio: "2023",
    imagen_url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Combina ciencias del comportamiento (antropología, sociología y psicología cognitiva aplicadas), inteligencia artificial, Big Data, Business Intelligence, CRM, neuromarketing, branding, product management, estrategia de precios y dirección comercial con dos especialidades de vanguardia: Marketing Digital y Comercio Electrónico e Inteligencia de Mercados.",
    vision:
      "Liderar la formación en marketing estratégico y analítico del Perú, graduando profesionales capaces de crear marcas globales, liderar negocios digitales y transformar datos en decisiones comerciales de alto impacto.",
    perfil_egreso:
      "El Licenciado en Marketing de la FCA-UNMSM diseña planes integrales de marketing y modelos de negocio, dirige estrategias de marca y posicionamiento, ejecuta investigación cuantitativa y cualitativa con analítica de datos y lidera equipos de ventas y comercio electrónico.",
    campo_laboral:
      "Gerencias de marketing, producto y marca en consumo masivo, retail, banca y tecnología, agencias digitales (SEO/SEM, Inbound, Content Marketing), consultoras de inteligencia de mercados y consumer insight, comercio electrónico y emprendimiento digital.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2023 integra IA aplicada a los negocios, Big Data, Business Intelligence, Neuromarketing, CRM y SEO/SEM, ofreciendo en los cuatro últimos ciclos dos menciones especializadas en Marketing Digital y Comercio Electrónico o Inteligencia de Mercados.",
  },
  {
    id: "contabilidad",
    codigo: "E.P. 11.1",
    nombre: "Contabilidad",
    area_id: "area-d",
    facultad_id: "fac-ciencias-contables",
    color_tema: "orange",
    subtitulo: "Contabilidad Financiera Internacional, Costos, Auditoría, SQL, Power BI & Programación",
    pilares: ["Contabilidad Financiera, Patrimonial, Sectorial e Internacional", "Costos Estratégicos, Finanzas Corporativas y Auditoría Forense", "Analítica Contable: SQL, Power BI, Programación y Auditoría de TI"],
    grado: "Bachiller en Contabilidad",
    titulo: "Contador Público",
    duracion: "5 años • 10 ciclos",
    creditos: 228,
    plan_anio: "2026",
    imagen_url: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma contadores públicos de nueva generación que combinan el dominio riguroso de las NIIF, contabilidad patrimonial y de sociedades, costos sectoriales, tributación empresarial, finanzas corporativas, auditoría financiera y forense con herramientas tecnológicas de vanguardia como SQL aplicado a la contabilidad, Power BI, programación y auditoría de tecnologías de la información.",
    vision:
      "Consolidar el liderazgo histórico de la FCC-UNMSM formando contadores públicos íntegros, digitales y estratégicos capaces de asegurar la transparencia financiera en organizaciones globales.",
    perfil_egreso:
      "El Contador Público de la FCC-UNMSM prepara, analiza y audita estados financieros bajo estándares internacionales y gubernamentales, lidera sistemas integrados de información contable y BI, gestiona riesgos y sostenibilidad corporativa y asesora decisiones financieras y tributarias.",
    campo_laboral:
      "Firmas globales de auditoría y consultoría (Big Four), gerencias de contabilidad, contraloría y finanzas corporativas, banca y mercado de valores, peritaje contable y auditoría forense, sector público y consultoría independiente.",
    por_que_estudiar:
      "Porque el renovado Plan de Estudios 2026 moderniza la contaduría pública integrando Fundamentos de SQL, Análisis y Reportes con Power BI, Sistemas de Programación Aplicados, Auditoría de TI y Reportes de Sostenibilidad Corporativa desde la formación de pregrado.",
  },
  {
    id: "gestion-tributaria",
    codigo: "E.P. 11.2",
    nombre: "Gestión Tributaria",
    area_id: "area-d",
    facultad_id: "fac-ciencias-contables",
    color_tema: "red",
    subtitulo: "Tributación Internacional, Planeamiento Fiscal, Compliance, Aduanas & IA Tributaria",
    pilares: ["Derecho Tributario, Código Tributario, IGV, Renta y Aduanas", "Tributación Internacional I–III y NIIF con Incidencia Tributaria", "Compliance Tributario, Analítica de Datos e IA Aplicada"],
    grado: "Bachiller en Gestión Tributaria",
    titulo: "Contador Público con mención en Gestión Tributaria",
    duracion: "5 años • 10 ciclos",
    creditos: 228,
    plan_anio: "2026",
    imagen_url: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Especializa profesionales en tributación nacional e internacional sobre una base integral de NIIF Plenas y para PYMES, finanzas corporativas y auditoría, abarcando tres niveles de Tributos y Tributación Internacional, talleres prácticos de Código Tributario, Impuesto a la Renta e IVA, operatividad aduanera, compliance tributario, prevención del delito fiscal y analítica con IA.",
    vision:
      "Ser la escuela referente en gestión fiscal y tributación internacional en el Perú, promoviendo cumplimiento ético, planeamiento estratégico y modernización digital tributaria.",
    perfil_egreso:
      "El especialista en Gestión Tributaria de la FCC-UNMSM diseña planeamiento fiscal lícito para empresas y grupos multinacionales, audita contingencias tributarias y aduaneras, implementa programas de compliance y utiliza analítica de datos e IA para la toma de decisiones fiscales.",
    campo_laboral:
      "Áreas de impuestos y precios de transferencia en firmas consultoras y estudios jurídicos, gerencias tributarias de corporaciones, SUNAT y Tribunal Fiscal, comercio exterior y operatividad aduanera, auditoría forense y asesoría a MYPES.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2026 integra tres niveles de Tributación Internacional, talleres especializados de Código Tributario, Renta e IVA, Compliance Tributario y Prevención del Delito Fiscal, y Analítica de Datos e Inteligencia Artificial aplicadas a la Tributación.",
  },
  {
    id: "auditoria-empresarial-sector-publico",
    codigo: "E.P. 11.3",
    nombre: "Auditoría Empresarial y del Sector Público",
    area_id: "area-d",
    facultad_id: "fac-ciencias-contables",
    color_tema: "indigo",
    subtitulo: "Auditoría Integral y Forense, Control Gubernamental, Auditoría de TI & Analítica con IA",
    pilares: ["Auditoría Financiera, Integral I–II, Interna y de Entidades Financieras", "Auditoría del Sector Público, Sistema Nacional de Control y Forense", "Auditoría de TI, Extracción de Datos e IA en Auditoría"],
    grado: "Bachiller en Auditoría Empresarial y del Sector Público",
    titulo: "Licenciado en Auditoría Empresarial y del Sector Público",
    duracion: "5 años • 10 ciclos",
    creditos: 222,
    plan_anio: "2026",
    imagen_url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma auditores integrales con profundo dominio de las Normas Internacionales de Auditoría y de Información Financiera, control interno y gestión de riesgos, auditoría financiera, tributaria, gubernamental, de entidades financieras y forense, potenciados por extracción y análisis de datos, auditoría de tecnologías de la información e inteligencia artificial aplicada a la auditoría.",
    vision:
      "Consolidarse como el principal semillero nacional de auditores éticos e independientes que fortalezcan el gobierno corporativo, la transparencia y el control gubernamental en el Perú.",
    perfil_egreso:
      "El Licenciado en Auditoría Empresarial y del Sector Público planifica y ejecuta auditorías financieras, integrales, especiales, forenses y de TI, evalúa sistemas de control interno y riesgos, emite informes de aseguramiento y aplica analítica de datos e IA para detectar anomalías y fraudes.",
    campo_laboral:
      "Sociedades de auditoría y consultoras internacionales, Contraloría General de la República y Órganos de Control Institucional (OCI), auditoría interna en banca, seguros y corporaciones, peritaje judicial y auditoría forense, y gobierno corporativo.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2026 incluye una línea especializada de punta —Extracción y Análisis de Datos, Auditoría de TI, Analítica de Datos e Inteligencia Artificial en Auditoría, Auditoría Forense, Auditoría de Entidades Financieras y Prácticas Preprofesionales.",
  },
  {
    id: "presupuesto-finanzas-publicas",
    codigo: "E.P. 11.4",
    nombre: "Presupuesto y Finanzas Públicas",
    area_id: "area-d",
    facultad_id: "fac-ciencias-contables",
    color_tema: "blue",
    subtitulo: "Presupuesto por Resultados, Contabilidad Gubernamental, Contrataciones & Control del Estado",
    pilares: ["Presupuesto del Sector Público, Finanzas y Gobiernos Regionales", "Contabilidad Gubernamental, Control Interno y Sistema Nacional de Control", "Contrataciones del Estado, Auditoría Pública y Gobierno Digital"],
    grado: "Bachiller en Presupuesto y Finanzas Públicas",
    titulo: "Licenciado en Presupuesto y Finanzas Públicas",
    duracion: "5 años • 10 ciclos",
    creditos: 228,
    plan_anio: "2023",
    imagen_url: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma especialistas en administración financiera estatal sobre una sólida base contable, tributaria y financiera, profundizando en presupuesto del sector público, normas contables gubernamentales, auditoría del sector público, sistema nacional de control, contrataciones del Estado, modernización y gobierno digital, presupuesto participativo y evaluación del presupuesto por resultados.",
    vision:
      "Ser la escuela líder en finanzas públicas y gestión presupuestal del Perú, formando profesionales íntegros que impulsen la eficiencia, transparencia y rendición de cuentas en todo el aparato estatal.",
    perfil_egreso:
      "El Licenciado en Presupuesto y Finanzas Públicas de la FCC-UNMSM formula, ejecuta y evalúa presupuestos públicos bajo el enfoque por resultados, audita contrataciones y proyectos de inversión estatal, aplica normas contables gubernamentales y dirige finanzas en gobiernos locales, regionales y ministerios.",
    campo_laboral:
      "Ministerio de Economía y Finanzas (MEF), Contraloría General de la República y Órganos de Control Institucional (OCI), gobiernos regionales y municipalidades, ministerios y organismos autónomos, oficinas de planeamiento y presupuesto, contrataciones públicas y consultoría estatal.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2023 de la FCC une contabilidad financiera, costos y auditoría con dos años finales enteramente especializados en Planeamiento Estatal, Sistema Nacional de Control, Contrataciones del Estado, Gobierno Digital y Evaluaciones al Presupuesto por Resultados.",
  },
  {
    id: "economia",
    codigo: "E.P. 12.1",
    nombre: "Economía",
    area_id: "area-d",
    facultad_id: "fac-ciencias-economicas",
    color_tema: "blue",
    subtitulo: "Teoría Económica, Econometría, Machine Learning, Análisis Económico & Finanzas",
    pilares: ["Microeconomía, Macroeconomía, Juegos e Información y Econometría I–III", "Python, R, Big Data y Machine Learning para Economistas", "Especialidades en Análisis Económico y Finanzas Corporativas"],
    grado: "Bachiller en Economía",
    titulo: "Economista",
    duracion: "5 años • 10 ciclos",
    creditos: 215,
    plan_anio: "2025",
    imagen_url: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma economistas de alto rigor analítico y cuantitativo con cuatro niveles de Matemática para Economía, tres de Estadística, tres de Microeconomía y Macroeconomía, tres de Econometría, Juegos e Información, Programación con Python y R, y Big Data y Machine Learning, con rutas de especialidad en Análisis Económico y en Finanzas.",
    vision:
      "Mantener el liderazgo histórico de San Marcos en ciencia económica, combinando teoría rigurosa, ciencia de datos y compromiso ético para el desarrollo sostenible del Perú y América Latina.",
    perfil_egreso:
      "El Economista de la FCE-UNMSM modela mercados y políticas macroeconómicas con técnicas econométricas y de aprendizaje automático, valoriza activos y proyectos de inversión privados y sociales, gestiona riesgos financieros y diseña estrategias basadas en evidencia empírica.",
    campo_laboral:
      "Banco Central de Reserva del Perú (BCRP), SBS, MEF, organismos reguladores (OSIPTEL, OSINERGMIN, INDECOPI), banca de inversión, mercado de capitales y AFP, consultoras económicas, centros de investigación, organismos multilaterales y ciencia de datos económicos.",
    por_que_estudiar:
      "Porque el renovado Plan de Estudios 2025 incorpora Programación en Python y R, Big Data y Machine Learning para Economistas e Inteligencia Artificial para Economía, junto con dos especialidades completas: Análisis Económico y Finanzas (Renta Fija, Renta Variable, Derivados y Valorización).",
  },
  {
    id: "economia-publica",
    codigo: "E.P. 12.2",
    nombre: "Economía Pública",
    area_id: "area-d",
    facultad_id: "fac-ciencias-economicas",
    color_tema: "indigo",
    subtitulo: "Políticas Públicas, Regulación Económica, Finanzas Públicas & Proyectos Estatales",
    pilares: ["Economía Pública, Política Fiscal, Tributaria y Regulación Económica", "Econometría I–III, Programación y Evaluación de Impacto", "Proyectos Públicos, Contratación Estatal y Prospectiva Estratégica"],
    grado: "Bachiller en Economía Pública",
    titulo: "Economista Público",
    duracion: "5 años • 10 ciclos",
    creditos: 216,
    plan_anio: "2025",
    imagen_url: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Combina el núcleo cuantitativo completo de la ciencia económica (cuatro matemáticas, microeconomía, macroeconomía y econometría I–III) con formación especializada en economía pública, teoría de la regulación, finanzas públicas, política fiscal y tributaria, rol del Estado, contratación pública, proyectos de inversión pública y ética en la gestión estatal.",
    vision:
      "Ser la escuela referente en diseño, regulación y evaluación rigurosa de políticas públicas en el Perú, promoviendo un Estado moderno, eficiente, descentralizado y orientado al bienestar ciudadano.",
    perfil_egreso:
      "El Economista Público de la FCE-UNMSM diseña instrumentos de política económica y fiscal, evalúa el impacto de programas sociales y proyectos de inversión pública, regula mercados y servicios públicos y lidera planeamiento estratégico y presupuestos estatales.",
    campo_laboral:
      "Ministerios (MEF, MIDIS, MINSA, MINEDU), organismos reguladores de servicios públicos e infraestructura, gobiernos regionales y locales, agencias de inversión pública (Invierte.pe, ProInversión), organismos internacionales (BID, Banco Mundial) y consultoría en políticas públicas.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2025 une Econometría avanzada y Programación con cursos clave del sector público —Regulación Económica, Política Fiscal y Tributaria, Proyectos Públicos, Contratación Pública y más de veinte electivos en impacto de políticas, pensiones, gobierno electrónico y finanzas.",
  },
  {
    id: "economia-internacional",
    codigo: "E.P. 12.3",
    nombre: "Economía Internacional",
    area_id: "area-d",
    facultad_id: "fac-ciencias-economicas",
    color_tema: "teal",
    subtitulo: "Comercio Mundial, Finanzas Internacionales, Integración Económica & Ciencia de Datos",
    pilares: ["Comercio Internacional, Política Comercial e Integración Económica", "Finanzas Internacionales, Derivados y Gestión Financiera Global", "Econometría I–III, Python/R y Big Data para Economistas"],
    grado: "Bachiller en Economía Internacional",
    titulo: "Economista Internacional",
    duracion: "5 años • 10 ciclos",
    creditos: 212,
    plan_anio: "2025",
    imagen_url: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Integra rigurosa formación en microeconomía, macroeconomía, econometría I–III, programación en Python y R, y Big Data con dominio avanzado de la teoría del comercio internacional, finanzas internacionales, relaciones internacionales, desarrollo de productos globales, contratos, derivados financieros y política económica internacional.",
    vision:
      "Formar economistas internacionales de excelencia capaces de liderar la integración comercial, la estrategia financiera global y la competitividad exportadora del Perú en la economía mundial.",
    perfil_egreso:
      "El Economista Internacional de la FCE-UNMSM analiza coyuntura global, tipos de cambio y balanza de pagos, formula estrategias de internacionalización y política comercial, gestiona portafolios y financiamiento internacional y negocia acuerdos de integración económica.",
    campo_laboral:
      "Banca internacional y tesorería corporativa, Ministerio de Comercio Exterior y Turismo (MINCETUR), Cancillería y organismos multilaterales (OMC, BID, CAF, FMI), empresas multinacionales y exportadoras, consultoría de comercio exterior y mercados financieros globales.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2025 combina la solidez cuantitativa de San Marcos (Econometría I–III, Python/R, Big Data y Machine Learning) con especialización integral en Finanzas Internacionales, Relaciones Internacionales, Derivados Financieros, Integración Económica y Política Comercial.",
  },

  // ==================== ÁREA E: HUMANIDADES Y CIENCIAS JURÍDICAS Y SOCIALES ====================
  {
    id: "derecho",
    codigo: "E.P. 02.1",
    nombre: "Derecho",
    area_id: "area-e",
    facultad_id: "fac-derecho-ciencia-politica",
    color_tema: "red",
    subtitulo: "Ciencias Jurídicas, Derecho Constitucional, Civil, Penal, Corporativo & Litigación",
    pilares: ["Derecho Civil, Procesal y Litigación Oral", "Derecho Penal, Constitucional y Administrativo", "Derecho Corporativo, Tributario e Internacional"],
    grado: "Bachiller en Derecho",
    titulo: "Abogado",
    duracion: "6 años • 12 ciclos",
    creditos: 240,
    plan_anio: "2024",
    imagen_url: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "La facultad jurídica más antigua de América forma abogados, juristas y magistrados con dominio integral del Derecho Civil, Penal, Constitucional, Procesal, Laboral, Administrativo, Mercantil, Tributario, Internacional y técnicas de litigación oral.",
    vision:
      "Mantener el liderazgo histórico en el pensamiento jurídico peruano y latinoamericano, formando juristas íntegros comprometidos con la justicia, los derechos humanos y la transformación digital del derecho.",
    perfil_egreso:
      "El Abogado de la UNMSM interpreta y aplica el ordenamiento jurídico nacional e internacional, conduce litigación estratégica y arbitraje, asesora operaciones societarias, bancarias y tributarias, y formula investigación jurídica rigurosa.",
    campo_laboral:
      "Poder Judicial, Ministerio Público y Tribunal Constitucional, estudios jurídicos corporativos y boutiques legales, gerencias legales de empresas y bancos, arbitraje nacional e internacional, administración pública y academia.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2024 de 12 ciclos ofrece formación exhaustiva en todas las ramas troncales del derecho, cuatro niveles de idiomas y electivos de vanguardia en Blockchain, Inteligencia Artificial y Derecho, Tributación Digital y Litigación Estratégica.",
  },
  {
    id: "ciencia-politica",
    codigo: "E.P. 02.2",
    nombre: "Ciencia Política",
    area_id: "area-e",
    facultad_id: "fac-derecho-ciencia-politica",
    color_tema: "indigo",
    subtitulo: "Políticas Públicas, Gobernabilidad, Política Comparada & Geopolítica",
    pilares: ["Políticas Públicas y Gestión del Estado", "Análisis Político, Electoral y Comparado", "Relaciones Internacionales y Geopolítica"],
    grado: "Bachiller en Ciencia Política",
    titulo: "Licenciado en Ciencia Política",
    duracion: "5 años • 10 ciclos",
    creditos: 215,
    plan_anio: "2024",
    imagen_url: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma politólogos con sólida base teórica y cuantitativa en teoría del Estado y del poder, metodología cualitativa y cuantitativa, políticas públicas, partidos y sistemas electorales, política comparada, comunicación política, relaciones internacionales y geopolítica.",
    vision:
      "Ser la escuela referente en investigación política y diseño de políticas públicas en el Perú, aportando análisis riguroso para fortalecer la democracia y la modernización del Estado.",
    perfil_egreso:
      "El Politólogo de la FDCP-UNMSM diseña, implementa y evalúa políticas públicas, dirige análisis electoral y de opinión pública, asesora instituciones estatales y parlamentos, y aplica estadística, programación y planeamiento estratégico al sector público.",
    campo_laboral:
      "Ministerios, Congreso, gobiernos regionales y locales, organismos electorales (JNE/ONPE), consultoras de asuntos públicos y riesgo político, encuestadoras, organismos internacionales, think tanks y periodismo político.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2024 integra teoría política clásica y contemporánea, estadística y programación aplicada a la ciencia política, gobierno digital, planeamiento estratégico y cuatro talleres progresivos de tesis.",
  },
  {
    id: "literatura",
    codigo: "E.P. 03.1",
    nombre: "Literatura",
    area_id: "area-e",
    facultad_id: "fac-letras-ciencias-humanas",
    color_tema: "purple",
    subtitulo: "Teoría y Crítica Literaria, Literaturas Peruana y Quechua, Edición & Gestión Cultural",
    pilares: ["Teoría, Semiótica e Interpretación Literaria", "Literatura Peruana, Quechua, Oral e Hispanoamericana", "Edición Crítica, Creación y Gestión Cultural"],
    grado: "Bachiller en Literatura",
    titulo: "Licenciado en Literatura",
    duracion: "5 años • 10 ciclos",
    creditos: 204,
    plan_anio: "2023",
    imagen_url: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma investigadores, críticos literarios, editores y gestores culturales con dominio profundo de la teoría literaria, semiótica, retórica, literatura occidental, española, hispanoamericana y peruana —incluyendo literatura quechua y tradiciones orales y étnicas del Perú.",
    vision:
      "Mantener el prestigio internacional de la tradición literaria sanmarquina, impulsando investigación crítica de alto nivel, rescate de literaturas originarias e innovación editorial y cultural.",
    perfil_egreso:
      "El Licenciado en Literatura de la FLCH-UNMSM analiza e interpreta discursos literarios y culturales con rigor teórico, dirige proyectos editoriales y ediciones críticas, diseña programas de gestión cultural y desarrolla investigación académica y creación literaria.",
    campo_laboral:
      "Investigación y docencia universitaria, industria editorial (edición, corrección y curaduría de catálogos), gestión cultural en instituciones públicas y privadas, crítica literaria y cinematográfica, periodismo cultural y guionismo.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2023 une una formación clásica en teoría, semiótica y literatura universal con el estudio pionero de Literatura Quechua y Oralidades del Perú, talleres editoriales, práctica preprofesional y electivos en estudios culturales, cine, género y cibernética.",
  },
  {
    id: "filosofia",
    codigo: "E.P. 03.2",
    nombre: "Filosofía",
    area_id: "area-e",
    facultad_id: "fac-letras-ciencias-humanas",
    color_tema: "purple",
    subtitulo: "Epistemología, Lógica, Ética, Seminarios Clásicos & Pensamiento Peruano",
    pilares: ["Lógica, Epistemología y Filosofía de la Ciencia", "Ética, Estética y Filosofía Política", "Historia de la Filosofía y Pensamiento Peruano"],
    grado: "Bachiller en Filosofía",
    titulo: "Licenciado en Filosofía",
    duracion: "5 años • 10 ciclos",
    creditos: 205,
    plan_anio: "2023",
    imagen_url: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma investigadores y pensadores con formación rigurosa en lógica, epistemología, ontología, ética, estética, filosofía política, seminarios de autores clásicos y modernos (Platón, Aristóteles, Kant, Hegel, Marx, Fenomenología y Filosofía Analítica) y pensamiento latinoamericano y peruano.",
    vision:
      "Consolidar la tradición filosófica sanmarquina como núcleo de investigación crítica, diálogo interdisciplinario con la ciencia y aporte ético-político para la sociedad contemporánea.",
    perfil_egreso:
      "El Licenciado en Filosofía de la FLCH-UNMSM analiza argumentos complejos con rigor lógico, investiga problemas epistemológicos, bioéticos y culturales, traduce fuentes clásicas (griego/latín) y produce investigación académica, editorial y docente.",
    campo_laboral:
      "Docencia e investigación universitaria, comités de bioética y ética aplicada en salud y tecnología, gestión cultural y editorial, consultoría en pensamiento crítico y políticas educativas, medios y divulgación humanística.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2023 combina seminarios profundos de filósofos fundamentales, lenguas clásicas opcionales (griego y latín) y una amplísima oferta electiva en filosofía de la mente, de la matemática, de la tecnología, bioética y pensamiento andino.",
  },
  {
    id: "linguistica",
    codigo: "E.P. 03.3",
    nombre: "Lingüística",
    area_id: "area-e",
    facultad_id: "fac-letras-ciencias-humanas",
    color_tema: "indigo",
    subtitulo: "Fonología, Sintaxis, Lenguas Andinas y Amazónicas & Lingüística Computacional",
    pilares: ["Fonética, Fonología, Morfología y Sintaxis", "Lenguas Andinas, Amazónicas e Interculturalidad", "Lingüística Aplicada, Forense y Computacional"],
    grado: "Bachiller en Lingüística",
    titulo: "Licenciado en Lingüística",
    duracion: "5 años • 10 ciclos",
    creditos: 205,
    plan_anio: "2023",
    imagen_url: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Estudia científicamente la estructura y diversidad del lenguaje humano: fonética, fonología, morfología, sintaxis, semántica, pragmática, dialectología, sociolingüística, psicolingüística, gramática de lenguas andinas y amazónicas, y política lingüística.",
    vision:
      "Liderar la investigación lingüística del Perú y Sudamérica, impulsando la documentación y revitalización de lenguas originarias así como la innovación en lingüística computacional y educación intercultural.",
    perfil_egreso:
      "El Licenciado en Lingüística de la FLCH-UNMSM realiza trabajo de campo descriptivo y lexicográfico, diseña políticas de planificación lingüística y educación intercultural bilingüe, y aplica el análisis lingüístico a la edición, la terapia del lenguaje, la lingüística forense y el procesamiento computacional.",
    campo_laboral:
      "Investigación lingüística y documentación de lenguas originarias, Ministerio de Educación y Cultura (EIB y políticas lingüísticas), industria editorial y corrección de estilo, tecnología del lenguaje (NLP/IA), peritaje lingüístico forense y docencia.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2023 integra teoría lingüística formal, trabajo de campo y gramáticas de lenguas andinas y amazónicas con electivos de alta especialización como Lingüística Computacional, Lingüística Forense, Biolingüística y Terapia del Lenguaje.",
  },
  {
    id: "comunicacion-social",
    codigo: "E.P. 03.4",
    nombre: "Comunicación Social",
    area_id: "area-e",
    facultad_id: "fac-letras-ciencias-humanas",
    color_tema: "red",
    subtitulo: "Periodismo, Producción Audiovisual, Plataformas Digitales & Comunicación Estratégica",
    pilares: ["Periodismo Informativo, Interpretativo y Redacción", "Producción Audiovisual, Fotografía e Infografía", "Comunicación Organizacional, Digital y Marketing Social"],
    grado: "Bachiller en Comunicación Social",
    titulo: "Licenciado en Comunicación Social",
    duracion: "5 años • 10 ciclos",
    creditos: 205,
    plan_anio: "2023",
    imagen_url: "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma comunicadores sociales críticos y versátiles con sólida base en epistemología, teorías y semiótica de la comunicación, fotografía, sonido, redacción periodística, gestión de plataformas digitales, comunicación visual, intercultural, educativa y organizacional.",
    vision:
      "Liderar la formación en comunicación democrática, periodismo ético y narrativa multimedia en el Perú, combinando pensamiento crítico con dominio tecnológico y compromiso social.",
    perfil_egreso:
      "El Licenciado en Comunicación Social de la FLCH-UNMSM produce contenidos periodísticos, sonoros, fotográficos y transmedia de alto impacto, gestiona estrategias de comunicación organizacional y digital, investiga audiencias y combate la desinformación con rigor ético.",
    campo_laboral:
      "Medios de comunicación escritos, digitales, radiales y televisivos, agencias de comunicación estratégica y marketing digital, oficinas de prensa y relaciones públicas, productoras audiovisuales, organizaciones sociales, consultoría política e investigación.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2023 combina competencias digitales contra la desinformación, talleres intensivos de fotografía, periodismo, sonido e infografía, investigación aplicada y rutas especializadas en periodismo, producción audiovisual y comunicación organizacional.",
  },
  {
    id: "arte",
    codigo: "E.P. 03.5",
    nombre: "Arte",
    area_id: "area-e",
    facultad_id: "fac-letras-ciencias-humanas",
    color_tema: "purple",
    subtitulo: "Historia del Arte Peruano y Universal, Curaduría, Museología & Gestión Cultural",
    pilares: ["Historia del Arte y Arquitectura del Perú y América", "Teoría, Historiografía y Crítica de Arte", "Gestión Cultural, Curaduría y Museología"],
    grado: "Bachiller en Arte",
    titulo: "Licenciado en Arte",
    duracion: "5 años • 10 ciclos",
    creditos: 205,
    plan_anio: "2023",
    imagen_url: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma historiadores del arte, curadores, críticos y gestores culturales con dominio del arte universal, latinoamericano y peruano —desde las culturas prehispánicas y el virreinato hasta el arte popular y contemporáneo—, integrando arquitectura, música, historiografía y gestión de galerías.",
    vision:
      "Ser la escuela referente en investigación, puesta en valor y difusión del patrimonio artístico peruano y latinoamericano, articulando academia, museos, curaduría y repositorios digitales.",
    perfil_egreso:
      "El Licenciado en Arte de la FLCH-UNMSM investiga y cataloga bienes artísticos e históricos, diseña exposiciones curatoriales y proyectos museológicos, ejerce crítica especializada y gestiona instituciones, galerías y políticas del patrimonio cultural.",
    campo_laboral:
      "Museos, galerías y centros culturales, Ministerio de Cultura y direcciones de patrimonio, curaduría y mediación cultural, tasación y peritaje de obras de arte, crítica artística y editorial, turismo cultural y docencia universitaria.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2023 ofrece un recorrido riguroso por toda la historia del arte y arquitectura del Perú, América y el mundo, junto con gestión cultural y de galerías, prácticas preprofesionales y electivos especializados en curaduría, museología, peritaje y repositorios digitales.",
  },
  {
    id: "bibliotecologia-ciencias-informacion",
    codigo: "E.P. 03.6",
    nombre: "Bibliotecología y Ciencias de la Información",
    area_id: "area-e",
    facultad_id: "fac-letras-ciencias-humanas",
    color_tema: "blue",
    subtitulo: "Arquitectura de Información, Repositorios Digitales, Bibliometría & Analítica de Datos",
    pilares: ["Arquitectura de Información, Metadatos y Ontologías", "Repositorios Digitales, Archivos y Preservación", "Bibliometría, Ciencia de Datos y Gestión del Conocimiento"],
    grado: "Bachiller en Bibliotecología y Ciencias de la Información",
    titulo: "Licenciado en Bibliotecología y Ciencias de la Información",
    duracion: "5 años • 10 ciclos",
    creditos: 205,
    plan_anio: "2023",
    imagen_url: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma especialistas en organización, preservación, gobierno y análisis estratégico de la información y el conocimiento, integrando arquitectura de información, bases de datos, procesos archivísticos, repositorios digitales, taxonomías, ontologías, bibliometría y ciencia de datos.",
    vision:
      "Liderar la transformación digital del conocimiento en el Perú, impulsando bibliotecas modernas, ciencia abierta, preservación documental e inteligencia informacional para organizaciones públicas y privadas.",
    perfil_egreso:
      "El Licenciado en Bibliotecología y Ciencias de la Información de la FLCH-UNMSM diseña arquitecturas y sistemas de información, dirige repositorios institucionales y archivos digitales, evalúa producción científica mediante bibliometría y gestiona proyectos de conocimiento e innovación.",
    campo_laboral:
      "Universidades y centros de investigación (repositorios, revistas indexadas y bibliometría), Biblioteca Nacional y sistemas de archivos, empresas tecnológicas (arquitectura de información, taxonomías y gobierno de datos), banca, sector público y gestión editorial científica.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2023 moderniza la profesión integrando Bases de Datos, Ciencia y Analítica de Datos, Preservación Digital, Taxonomías y Ontologías, Propiedad Intelectual, Humanidades Digitales y una sólida formación práctica.",
  },
  {
    id: "danza",
    codigo: "E.P. 03.7",
    nombre: "Danza",
    area_id: "area-e",
    facultad_id: "fac-letras-ciencias-humanas",
    color_tema: "purple",
    subtitulo: "Danza Clásica, Contemporánea, Tradiciones del Perú, Coreografía & Investigación Escénica",
    pilares: ["Técnica Escénica: Danza Clásica y Contemporánea", "Danzas Tradicionales del Perú e Historia Escénica", "Improvisación, Composición Coreográfica y Gestión"],
    grado: "Bachiller en Danza",
    titulo: "Licenciado en Danza",
    duracion: "5 años • 10 ciclos",
    creditos: 205,
    plan_anio: "2023",
    imagen_url: "https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Integra entrenamiento corporal profesional en ocho niveles de Danza Clásica y ocho niveles de Danza Contemporánea con anatomía y kinesiología aplicada, danzas tradicionales del Perú, música, improvisación, composición coreográfica, metodología pedagógica y gestión escénica.",
    vision:
      "Consolidar una escuela universitaria de excelencia en artes del movimiento que articule creación coreográfica contemporánea, investigación de las danzas tradicionales peruanas y formación pedagógica de alto nivel.",
    perfil_egreso:
      "El Licenciado en Danza de la FLCH-UNMSM se desempeña como intérprete profesional, creador coreográfico, investigador del patrimonio dancístico peruano y latinoamericano, docente especializado y productor de proyectos escénicos y culturales.",
    campo_laboral:
      "Compañías y elencos de danza clásica, contemporánea y folklórica, dirección y composición coreográfica, centros culturales y teatros, producción y gestión de espectáculos, investigación cultural, danza comunitaria y docencia artística.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2023 combina progresión técnica continua en danza clásica y contemporánea con Kinesiología del Movimiento, Composición Coreográfica I–III, Danzas Tradicionales del Perú, Gestión y Producción Escénica y prácticas preprofesionales.",
  },
  {
    id: "conservacion-y-restauracion",
    codigo: "E.P. 03.8",
    nombre: "Conservación y Restauración",
    area_id: "area-e",
    facultad_id: "fac-letras-ciencias-humanas",
    color_tema: "orange",
    subtitulo: "Restauración Científica de Bienes Culturales, Química Aplicada & Conservación Preventiva",
    pilares: ["Talleres de Restauración: Cerámica, Textiles, Metales y Papel", "Pintura Mural, Caballete, Escultura Policromada y Pétreos", "Química, Física, Técnicas Analíticas y Conservación Preventiva"],
    grado: "Bachiller en Conservación y Restauración",
    titulo: "Licenciado en Conservación y Restauración",
    duracion: "5 años • 10 ciclos",
    creditos: 205,
    plan_anio: "2023",
    imagen_url: "https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Carrera interdisciplinaria que une las ciencias naturales (química, física, biología y técnicas analíticas) con las humanidades y talleres especializados para diagnosticar, conservar preventivamente y restaurar científicamente cerámica, textiles, metales, papel, pintura mural, pintura de caballete y escultura policromada.",
    vision:
      "Ser el referente nacional en conservación científica y salvaguarda del patrimonio cultural mueble e histórico del Perú, aplicando estándares internacionales de intervención y arqueometría.",
    perfil_egreso:
      "El Licenciado en Conservación y Restauración de la FLCH-UNMSM diagnostica el deterioro material de bienes patrimoniales mediante análisis físico-químicos y herramientas digitales, ejecuta intervenciones éticas de restauración y diseña planes integrales de conservación preventiva.",
    campo_laboral:
      "Museos nacionales y privados, sitios arqueológicos e históricos, Ministerio de Cultura, archivos y bibliotecas patrimoniales, iglesias y colecciones de arte virreinal, laboratorios de conservación científica y consultoría patrimonial.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2023 integra laboratorios de Química y Física aplicadas con ocho talleres especializados en materiales reales del patrimonio peruano y tres niveles progresivos de Prácticas Pre-Profesionales.",
  },
  {
    id: "lenguas-traduccion-e-interpretacion",
    codigo: "E.P. 03.9",
    nombre: "Lenguas, Traducción e Interpretación",
    area_id: "area-e",
    facultad_id: "fac-letras-ciencias-humanas",
    color_tema: "indigo",
    subtitulo: "Traducción Especializada, Interpretación, Lenguas Extranjeras & Lenguas Originarias",
    pilares: ["Talleres de Traducción General, Técnica y Jurídica", "Interpretación Profesional e Interculturalidad", "Lenguas Extranjeras (Inglés/Francés/Portugués) y Originarias (Quechua/Asháninka)"],
    grado: "Bachiller en Lenguas, Traducción e Interpretación",
    titulo: "Licenciado en Lenguas, Traducción e Interpretación",
    duracion: "5 años • 10 ciclos",
    creditos: 214,
    plan_anio: "2023",
    imagen_url: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma traductores e intérpretes interculturales con dominio avanzado de lenguas extranjeras (inglés, portugués o francés) y lenguas originarias del Perú (quechua o asháninka), gramática contrastiva, semántica aplicada, herramientas digitales de traducción, traducción técnica, jurídica y mediación orientada a la solución de conflictos.",
    vision:
      "Formar profesionales plurilingües líderes en mediación lingüística e intercultural, conectando al Perú con el mundo y garantizando derechos lingüísticos en el país mediante excelencia técnica y tecnológica.",
    perfil_egreso:
      "El Licenciado en Lenguas, Traducción e Interpretación de la FLCH-UNMSM realiza traducciones especializadas (técnicas, jurídicas, culturales y editoriales), conduce interpretación profesional en contextos institucionales y diplomáticos, y domina herramientas CAT y tecnologías digitales del lenguaje.",
    campo_laboral:
      "Organismos internacionales, embajadas y ministerios, poder judicial y traducción jurídica o en lenguas originarias, agencias globales de traducción y localización, industria editorial y audiovisual, comercio exterior y enseñanza de idiomas.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2023 ofrece una propuesta única en el país: seis niveles de lengua extranjera junto con ruta optativa de seis niveles en Quechua o Asháninka, cinco talleres de traducción, cuatro de interpretación, herramientas digitales y dos ciclos de prácticas preprofesionales.",
  },
  {
    id: "historia",
    codigo: "E.P. 15.1",
    nombre: "Historia",
    area_id: "area-e",
    facultad_id: "fac-ciencias-sociales",
    color_tema: "orange",
    subtitulo: "Historia del Perú, América y el Mundo, Paleografía, Archivística & Historiografía",
    pilares: ["Historia Prehispánica, Virreinal, Republicana y Mundial", "Seminarios de Fuentes, Paleografía, Diplomática y Archivística", "Historia Social, Política, Económica y Patrimonio Histórico"],
    grado: "Bachiller en Historia",
    titulo: "Licenciado en Historia",
    duracion: "5 años • 10 ciclos",
    creditos: 210,
    plan_anio: "2024",
    imagen_url: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma historiadores investigadores con dominio crítico de la historia universal, americana y peruana —desde el Perú Prehispánico y Virreinal hasta la República y el mundo contemporáneo—, respaldado por paleografía, archivística y gestión documental, seminarios de fuentes, metodología cuantitativa y cualitativa, y tres seminarios progresivos de tesis.",
    vision:
      "Mantener el prestigio de la escuela histórica sanmarquina como referente latinoamericano en investigación de archivos, memoria nacional, historiografía y puesta en valor del patrimonio documental.",
    perfil_egreso:
      "El Licenciado en Historia de la FCS-UNMSM investiga procesos históricos con rigor paleográfico y documental, dirige archivos históricos y proyectos de gestión patrimonial, analiza fenómenos políticos, económicos y culturales y ejerce docencia e investigación especializada.",
    campo_laboral:
      "Archivo General de la Nación y archivos institucionales, museos, Ministerio de Cultura y proyectos de patrimonio histórico, centros de investigación y docencia universitaria, industria editorial y documental, asesoría cultural y políticas de memoria.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2024 combina cobertura cronológica íntegra con herramientas técnicas como Paleografía, Archivística, Seminarios de Fuentes Prehispánicas, Coloniales y Republicanas, Informática para Historiadores y Prácticas Preprofesionales.",
  },
  {
    id: "sociologia",
    codigo: "E.P. 15.2",
    nombre: "Sociología",
    area_id: "area-e",
    facultad_id: "fac-ciencias-sociales",
    color_tema: "indigo",
    subtitulo: "Teoría Sociológica, Investigación Cuantitativa y Cualitativa, Políticas Públicas & Era Digital",
    pilares: ["Teoría Sociológica I–IV y Pensamiento Latinoamericano", "Métodos, Estadística Sociológica y Talleres de Investigación I–III", "Sociología Política, Urbana, Rural, Digital y Planificación Social"],
    grado: "Bachiller en Sociología",
    titulo: "Licenciado en Sociología",
    duracion: "5 años • 10 ciclos",
    creditos: 216,
    plan_anio: "2024",
    imagen_url: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Analiza científicamente la estructura social, las relaciones en la era digital, los conflictos sociales, el mundo del trabajo, lo urbano y lo rural, el género y la interculturalidad, articulando cuatro niveles de Teoría Sociológica, estadística sociológica, tres talleres de investigación, planificación social y dos ciclos de Prácticas Preprofesionales.",
    vision:
      "Ser la escuela líder en investigación sociológica e intervención social en el Perú, generando conocimiento crítico y evidencia empírica para el desarrollo equitativo y democrático.",
    perfil_egreso:
      "El Licenciado en Sociología de la FCS-UNMSM diseña investigaciones sociales mixtas, analiza opinión pública y conflictos socioambientales, formula y evalúa políticas y proyectos sociales y asesora gobiernos, empresas y organismos de cooperación.",
    campo_laboral:
      "Ministerios, gobiernos regionales y locales (planificación social y políticas públicas), consultoras de investigación social y estudios de mercado, organismos internacionales y ONG, relaciones comunitarias y sostenibilidad corporativa, y docencia universitaria.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2024 actualiza la formación con Relaciones Sociales en la Era Digital, Estadística para el Análisis Sociológico, electivos en Quechua y Lenguas Extranjeras I–IV, Políticas Públicas y dos semestres de Prácticas Preprofesionales.",
  },
  {
    id: "antropologia",
    codigo: "E.P. 15.3",
    nombre: "Antropología",
    area_id: "area-e",
    facultad_id: "fac-ciencias-sociales",
    color_tema: "teal",
    subtitulo: "Etnografía, Antropología Andina, Amazónica y Urbana, Interculturalidad & Ecología Política",
    pilares: ["Antropología Andina, Amazónica, Urbana y Latinoamericana", "Métodos Etnográficos, Escritura, Trabajo de Campo y Tesis I–III", "Interculturalidad, Ecología Política y Políticas Públicas"],
    grado: "Bachiller en Antropología",
    titulo: "Licenciado en Antropología",
    duracion: "5 años • 10 ciclos",
    creditos: 214,
    plan_anio: "2024",
    imagen_url: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Estudia la diversidad cultural, simbólica, política y ecológica de las sociedades peruanas y latinoamericanas a través de antropología andina, amazónica y urbana, escritura etnográfica, lengua y cultura, ecología política, etnografías del capitalismo contemporáneo, sistematización de trabajo de campo y proyectos interculturales.",
    vision:
      "Consolidarse como escuela referente en antropología andina, amazónica y urbana en América Latina, promoviendo diálogo intercultural, derechos colectivos y políticas públicas inclusivas.",
    perfil_egreso:
      "El Licenciado en Antropología de la FCS-UNMSM realiza investigación etnográfica y trabajo de campo multisituado, gestiona proyectos de desarrollo e interculturalidad, media en conflictos socioambientales y asesora en patrimonio cultural material e inmaterial.",
    campo_laboral:
      "Ministerio de Cultura y programas de interculturalidad, gestión social y relaciones comunitarias en industrias extractivas e infraestructura, ONG y cooperación internacional, museos y patrimonio inmaterial, peritaje antropológico, consultoría e investigación.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2024 reúne la tradición etnográfica sanmarquina con temas contemporáneos —Ecología Política, Antropología Visual, Jurídica, Forense, de la Salud y Multisituada— y tres talleres progresivos de tesis más sistematización de campo.",
  },
  {
    id: "arqueologia",
    codigo: "E.P. 15.4",
    nombre: "Arqueología",
    area_id: "area-e",
    facultad_id: "fac-ciencias-sociales",
    color_tema: "orange",
    subtitulo: "Arqueología Andino-Amazónica, Arqueometría, Bioantropología & Gestión del Patrimonio",
    pilares: ["Arqueología Andino-Amazónica I–VI y Tecnologías Ancestrales", "Análisis Lítico, Cerámico, Textil, Orgánico, Metalúrgico y Arqueometría", "Gestión del Patrimonio, Museografía y Arqueología de Contrato"],
    grado: "Bachiller en Arqueología",
    titulo: "Licenciado en Arqueología",
    duracion: "5 años • 10 ciclos",
    creditos: 208,
    plan_anio: "2025",
    imagen_url: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma arqueólogos científicos con sólida base en geología del Cuaternario, biología aplicada y análisis cuantitativo, seis ciclos consecutivos de Arqueología Andino-Amazónica, laboratorios de material lítico, cerámico, textil, orgánico y metalurgia andina, arqueometría, bioantropología, museografía, arqueología de contrato y conservación preventiva.",
    vision:
      "Liderar la investigación científica, conservación y puesta en valor del extraordinario patrimonio arqueológico del Perú y los Andes con estándares internacionales.",
    perfil_egreso:
      "El Licenciado en Arqueología de la FCS-UNMSM dirige excavaciones y prospecciones científicas, realiza análisis de materiales culturales y bioantropológicos, aplica modelamiento espacial y arqueometría, ejecuta proyectos de arqueología de contrato y gestiona museos y sitios patrimoniales.",
    campo_laboral:
      "Proyectos de investigación arqueológica nacionales e internacionales, Ministerio de Cultura y complejos monumentales, arqueología de contrato y rescate en obras de infraestructura y minería, museos y laboratorios de conservación, y turismo patrimonial.",
    por_que_estudiar:
      "Porque el renovado Plan de Estudios 2025 integra seis niveles de Arqueología Andino-Amazónica con Arqueometría, Modelamiento Espacial, Metalurgia Andina, Arqueología de Contrato y talleres electivos en Arqueoastronomía, Fotografía y Topografía Arqueológica.",
  },
  {
    id: "trabajo-social",
    codigo: "E.P. 15.5",
    nombre: "Trabajo Social",
    area_id: "area-e",
    facultad_id: "fac-ciencias-sociales",
    color_tema: "purple",
    subtitulo: "Bienestar Social, Políticas Públicas, Familias, Derechos Humanos & Práctica Intensiva I–VI",
    pilares: ["Metodología del Trabajo Social, Familias y Promoción Social", "Políticas Públicas, Gestión Social y Derechos Humanos", "Seis Semestres Continuos de Práctica Preprofesional (I–VI)"],
    grado: "Bachiller en Trabajo Social",
    titulo: "Licenciado en Trabajo Social",
    duracion: "5 años • 10 ciclos",
    creditos: 220,
    plan_anio: "2024",
    imagen_url: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma profesionales especializados en intervención social con familias, comunidades e instituciones, articulando estado y bienestar social, derecho de familia y laboral, políticas sociales, gerencia y proyectos sociales, sistematización de experiencias y una formación práctica incomparable de seis semestres consecutivos de Práctica Preprofesional del 5.º al 10.º ciclo.",
    vision:
      "Ser referente nacional en formación ética y técnica en trabajo social, contribuyendo a la justicia social, la protección de derechos y la gestión efectiva del bienestar humano.",
    perfil_egreso:
      "El Licenciado en Trabajo Social de la FCS-UNMSM diagnostica problemáticas sociales complejas, diseña y gerencia programas de bienestar laboral, salud pública y protección familiar, media conflictos sociales y sistematiza intervenciones con enfoque de derechos y género.",
    campo_laboral:
      "Áreas de bienestar social y gestión del talento humano en empresas, hospitales y redes de salud pública (EsSalud, MINSA), programas sociales del Estado (MIDIS, MIMP, Poder Judicial, DEMUNA), municipalidades, ONG y responsabilidad social empresarial.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2024 ofrece seis ciclos ininterrumpidos de Práctica Preprofesional real junto con tres Seminarios de Investigación, Gerencia Social, Derecho de Familia y electivos en Salud Pública, Gerontología, Discapacidad y Mediación Social.",
  },
  {
    id: "geografia",
    codigo: "E.P. 15.6",
    nombre: "Geografía",
    area_id: "area-e",
    facultad_id: "fac-ciencias-sociales",
    color_tema: "emerald",
    subtitulo: "Geomática, Teledetección, SIG, Ordenamiento Territorial, Cuencas & Gestión de Riesgos",
    pilares: ["Geografía Física, Humana, Económica, Urbana y Rural", "Cartografía, Teledetección, SIG y Talleres de Geomática I–II", "Ordenamiento Territorial, Cuencas y Gestión de Riesgo de Desastres"],
    grado: "Bachiller en Geografía",
    titulo: "Licenciado en Geografía",
    duracion: "5 años • 10 ciclos",
    creditos: 210,
    plan_anio: "2023",
    imagen_url: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Integra geografía física y humana, geología, hidrología, meteorología, climatología y biogeografía con herramientas tecnológicas de análisis espacial —topografía, cartografía general, teledetección satelital, Sistemas de Información Geográfica (SIG) y dos talleres de Geomática— aplicadas a catastro, cuencas hidrográficas, gestión de riesgos y ordenamiento territorial.",
    vision:
      "Liderar la ciencia geográfica y la planificación territorial sostenible en el Perú, formando profesionales que articulen conocimiento físico-ambiental, análisis espacial digital y gobernanza territorial.",
    perfil_egreso:
      "El Licenciado en Geografía de la FCS-UNMSM elabora planes de ordenamiento territorial, demarcación y planificación urbana y rural, ejecuta análisis espacial con SIG y teledetección, evalúa recursos naturales e impactos ambientales y diseña planes de gestión de riesgos de desastres.",
    campo_laboral:
      "Gobiernos regionales y municipalidades (planificación urbana, catastro y demarcación), ministerios y organismos técnicos (MINAM, CENEPRED, ANA, IGN, Vivienda), consultoras de SIG, teledetección y EIA, manejo de cuencas y proyectos de desarrollo regional.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2023 combina base sólida en ciencias de la Tierra y análisis socioeconómico con Talleres de Geomática I y II, Planificación Urbana, Ordenamiento Territorial, Desarrollo Regional y Prácticas Preprofesionales.",
  },
  {
    id: "educacion-inicial",
    codigo: "E.P. 06.1",
    nombre: "Educación Inicial",
    area_id: "area-e",
    facultad_id: "fac-educacion",
    color_tema: "purple",
    subtitulo: "Primera Infancia (0 a 6 años), Atención Temprana, Neurociencia & Práctica Preprofesional",
    pilares: ["Desarrollo Infantil, Neurociencia y Atención Temprana", "Didáctica Integral, Psicomotricidad y Expresión Artística", "Inclusión, Educación Intercultural y Prácticas I–IV"],
    grado: "Bachiller en Educación",
    titulo: "Licenciado en Educación Inicial",
    duracion: "5 años • 10 ciclos",
    creditos: 220,
    plan_anio: "2023",
    imagen_url: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Forma docentes especialistas en el desarrollo integral de la primera infancia (0 a 6 años), integrando neurociencia del aprendizaje, atención temprana I y II, educación psicomotriz, didáctica de la comunicación, matemática, ciencia, música y artes plásticas, inclusión educativa, diez niveles de inglés y cuatro semestres progresivos de práctica preprofesional.",
    vision:
      "Ser referente en formación docente para la primera infancia, promoviendo modelos pedagógicos inclusivos, afectivos y basados en evidencia neuroeducativa en beneficio de la niñez peruana.",
    perfil_egreso:
      "El Licenciado en Educación Inicial diseña y evalúa propuestas curriculares para los ciclos I y II de la educación inicial, aplica programas de atención temprana y psicomotricidad, atiende habilidades diferentes y trabaja articuladamente con familias y comunidades.",
    campo_laboral:
      "Instituciones educativas iniciales y cunas públicas y privadas, centros de estimulación y atención temprana, dirección y coordinación pedagógica, diseño de materiales y programas infantiles, ONG educativas, MINEDU y consultoría en primera infancia.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2023 articula formación humanística y científica con atención temprana, educación inclusiva (lenguaje de señas y Braille como electivos), diez niveles de inglés y cuatro ciclos intensivos de Práctica Preprofesional en aulas reales.",
  },
  {
    id: "educacion-primaria",
    codigo: "E.P. 06.2",
    nombre: "Educación Primaria",
    area_id: "area-e",
    facultad_id: "fac-educacion",
    color_tema: "purple",
    subtitulo: "Didácticas Especializadas, Innovación Pedagógica, Interculturalidad & Práctica Intensiva",
    pilares: ["Didácticas de Lectoescritura, Matemática, Ciencia y Ciudadanía", "Interculturalidad, Lenguas Originarias y Habilidades Diferenciadas", "Gestión Escolar, Investigación y Práctica Pedagógica Progresiva"],
    grado: "Bachiller en Educación",
    titulo: "Licenciado en Educación Primaria",
    duracion: "5 años • 10 ciclos",
    creditos: 228,
    plan_anio: "2025",
    imagen_url: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Prepara docentes integrales para la educación básica regular mediante didácticas especializadas en lectura y escritura, números, geometría, estadística, indagación científica, historia, geografía y artes integradas, fortalecidas con TIC educativas, educación inclusiva, talleres de lenguas originarias (Quechua y Aimara) y prácticas pedagógicas desde el cuarto ciclo.",
    vision:
      "Liderar la transformación de la escuela primaria peruana con maestros investigadores, éticos e innovadores que garanticen aprendizajes significativos, equitativos e interculturales.",
    perfil_egreso:
      "El Licenciado en Educación Primaria planifica, ejecuta y evalúa experiencias de aprendizaje interdisciplinarias, dirige instituciones educativas bajo estándares de calidad y acreditación, promueve la inclusión y desarrolla proyectos de investigación e innovación pedagógica.",
    campo_laboral:
      "Instituciones educativas de nivel primario públicas y privadas, dirección y gestión escolar, diseño curricular y editorial educativo, proyectos de educación intercultural bilingüe, acompañamiento pedagógico en UGEL/DRE/MINEDU e investigación educativa.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2021-2025 ofrece una ruta continua de prácticas en aula desde el 4.º hasta el 10.º ciclo (Diagnóstico, Observación, Proyectos, Ayudantía, Práctica Inicial, Intermedia e Intensiva), además de electivos en Quechua, Aimara y literatura infantil andina.",
  },
  {
    id: "educacion-secundaria",
    codigo: "E.P. 06.3",
    nombre: "Educación Secundaria",
    area_id: "area-e",
    facultad_id: "fac-educacion",
    color_tema: "indigo",
    subtitulo: "Especialidades en Ciencias, Matemática, Lengua, Historia e Idiomas",
    pilares: ["Didáctica por Especialidad", "Tecnología Educativa", "Investigación Pedagógica"],
    grado: "Bachiller en Educación",
    titulo: "Licenciado en Educación Secundaria",
    descripcion:
      "Forma docentes especialistas en ciencias exactas, humanidades, idiomas y tecnologías digitales para educación media.",
  },
  {
    id: "educacion-fisica",
    codigo: "E.P. 06.4",
    nombre: "Educación Física",
    area_id: "area-e",
    facultad_id: "fac-educacion",
    color_tema: "emerald",
    subtitulo: "Ciencias de la Motricidad, Fisiología del Esfuerzo, Entrenamiento Deportivo & Pedagogía",
    pilares: ["Anatomía Funcional, Fisiología del Esfuerzo y Biomecánica", "Metodología de Deportes: Gimnasia, Natación, Atletismo, Vóley, Básquet y Fútbol", "Entrenamiento Deportivo, Inclusión, Gestión y Prácticas I–IV"],
    grado: "Bachiller en Educación Física",
    titulo: "Licenciado en Educación Física",
    duracion: "5 años • 10 ciclos",
    creditos: 208,
    plan_anio: "2025",
    imagen_url: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1000&q=80",
    descripcion:
      "Integra ciencias biológicas del movimiento (anatomía funcional, fisiología del esfuerzo, bioquímica, nutrición, biomecánica deportiva y cineantropometría) con neurociencia del aprendizaje, metodología de seis disciplinas deportivas, actividad física inclusiva y del adulto mayor, entrenamiento y gestión de proyectos deportivos.",
    vision:
      "Consolidarse como la escuela referente en ciencias de la actividad física, la educación corporal y el entrenamiento deportivo en el Perú, promoviendo salud, rendimiento e inclusión a lo largo de la vida.",
    perfil_egreso:
      "El Licenciado en Educación Física de la FE-UNMSM enseña y evalúa educación física escolar, planifica programas de entrenamiento y preparación física, atiende actividad física adaptada para personas con discapacidad y adultos mayores, y gestiona proyectos e instituciones deportivas.",
    campo_laboral:
      "Instituciones educativas públicas y privadas, clubes, federaciones y selecciones deportivas (preparación física y metodología), centros de acondicionamiento y salud, programas municipales y del IPD, recreación, rehabilitación deportiva y gestión de eventos.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2025 combina rigor biomédico y pedagógico con progresión de dos niveles en Gimnasia, Natación, Atletismo, Voleibol, Baloncesto y Fútbol, talleres prácticos de fitness, musculación y psicomotricidad, y cuatro ciclos de Práctica Preprofesional.",
  },
];

export const OTRAS_CARRERAS_UNMSM: Carrera[] =
  OTRAS_ESCUELAS_UNMSM_SPEC.map(buildCarreraUnmsm);

export function obtenerTemaPorColor(color?: ColorTemaUnmsm): TemaCarreraConfig {
  return TEMAS_POR_COLOR[color || "blue"] || TEMAS_POR_COLOR.blue;
}

export function resolverAreaIdDeCarrera(
  carrera: Partial<Carrera>,
  facultades: FacultadUnmsm[] = FACULTADES_UNMSM_INICIALES
): string {
  if (carrera.area_id) return carrera.area_id;
  if (carrera.facultad_id) {
    const fac = facultades.find((f) => f.id === carrera.facultad_id);
    if (fac) return fac.area_id;
  }
  const fcmIds = new Set([
    "computacion-cientifica",
    "matematica",
    "estadistica",
    "investigacion-operativa",
  ]);
  if (carrera.id && fcmIds.has(carrera.id)) return "area-b";
  const match = OTRAS_CARRERAS_UNMSM.find((c) => c.id === carrera.id);
  return match?.area_id || "area-b";
}

export function resolverFacultadIdDeCarrera(carrera: Partial<Carrera>): string {
  if (carrera.facultad_id) return carrera.facultad_id;
  const fcmIds = new Set([
    "computacion-cientifica",
    "matematica",
    "estadistica",
    "investigacion-operativa",
  ]);
  if (carrera.id && fcmIds.has(carrera.id)) return "fac-ciencias-matematicas";
  const match = OTRAS_CARRERAS_UNMSM.find((c) => c.id === carrera.id);
  return match?.facultad_id || "fac-ciencias-matematicas";
}

/**
 * Fusiona las carreras guardadas en Supabase/localStorage con el catálogo completo UNMSM:
 * - Mantiene intactas las personalizaciones de las 4 escuelas de la FCM y de cualquier carrera editada.
 * - Agrega automáticamente las demás escuelas oficiales de la UNMSM cuando el storage aún tenía solo las 4 de FCM.
 */
export function fusionarCarrerasConCatalogoUnmsm(
  carrerasFcmBase: Carrera[],
  carrerasGuardadas?: Carrera[] | null,
  respetarEliminaciones = false
): Carrera[] {
  const catalogoBase: Carrera[] = [
    ...carrerasFcmBase.map((c) => ({
      ...c,
      area_id: c.area_id || "area-b",
      facultad_id: c.facultad_id || "fac-ciencias-matematicas",
    })),
    ...OTRAS_CARRERAS_UNMSM,
  ];

  if (!Array.isArray(carrerasGuardadas) || carrerasGuardadas.length === 0) {
    return catalogoBase;
  }

  // Si el admin ya guardó conscientemente una lista ampliada (> 10 carreras) o eliminaciones explícitas,
  // respetamos sus ediciones y añadimos automáticamente escuelas nuevas del catálogo oficial si aún no existían
  // (y enriquecemos fichas que todavía conservaban la plantilla genérica inicial).
  if (respetarEliminaciones || carrerasGuardadas.length > 10) {
    const baseMap = new Map(catalogoBase.map((b) => [b.id, b]));
    const normalizadas: Carrera[] = carrerasGuardadas.map((c) => {
      const base = baseMap.get(c.id);
      const esGenerica =
        (typeof c.perfil_egreso === "string" &&
          c.perfil_egreso.includes("integra rigurosa formación científica, ética profesional y dominio técnico para liderar proyectos e investigación")) ||
        (typeof c.descripcion === "string" && /^Plan de Estudios 202\d \(/.test(c.descripcion)) ||
        (typeof c.por_que_estudiar === "string" &&
          /(Carrera estratégica de 220 créditos|Plan de 226 créditos|Malla renovada 2026 de 218 créditos|Cuenta con un plan actualizado \(213 créditos)/.test(
            c.por_que_estudiar
          ));
      if (base && esGenerica) {
        return {
          ...c,
          descripcion: base.descripcion,
          perfil_egreso: base.perfil_egreso,
          vision_carrera: base.vision_carrera,
          campo_laboral: base.campo_laboral,
          por_que_estudiar: base.por_que_estudiar,
          subtitulo_bento: base.subtitulo_bento,
          pilares_bento: base.pilares_bento,
          creditos_bento: base.creditos_bento,
          duracion_bento: base.duracion_bento,
          plan_estudios_anio: base.plan_estudios_anio,
          imagen_referencial_url:
            !c.imagen_referencial_url || Object.values(IMAGENES_AREA_DEFAULT).includes(c.imagen_referencial_url)
              ? base.imagen_referencial_url
              : c.imagen_referencial_url,
          area_id: resolverAreaIdDeCarrera(c),
          facultad_id: resolverFacultadIdDeCarrera(c),
        };
      }
      return {
        ...c,
        plan_estudios_anio: c.plan_estudios_anio || base?.plan_estudios_anio,
        area_id: resolverAreaIdDeCarrera(c),
        facultad_id: resolverFacultadIdDeCarrera(c),
      };
    });

    if (!respetarEliminaciones) {
      const existentes = new Set(normalizadas.map((c) => c.id));
      for (const base of catalogoBase) {
        if (!existentes.has(base.id)) {
          normalizadas.push(base);
        }
      }
    }
    return normalizadas;
  }

  // Si en Supabase todavía estaban solo las 4 escuelas legadas de la FCM, conservamos sus ediciones exactas
  // y añadimos todas las demás escuelas oficiales de la UNMSM.
  const guardadasMap = new Map(carrerasGuardadas.map((c) => [c.id, c]));
  const resultado: Carrera[] = [];

  for (const base of catalogoBase) {
    const custom = guardadasMap.get(base.id);
    if (custom) {
      resultado.push({
        ...base,
        ...custom,
        area_id: custom.area_id || base.area_id,
        facultad_id: custom.facultad_id || base.facultad_id,
        color_tema: custom.color_tema || base.color_tema,
      });
      guardadasMap.delete(base.id);
    } else {
      resultado.push(base);
    }
  }

  // Incluir cualquier carrera extra creada manualmente por el admin
  for (const extra of guardadasMap.values()) {
    resultado.push({
      ...extra,
      area_id: resolverAreaIdDeCarrera(extra),
      facultad_id: resolverFacultadIdDeCarrera(extra),
    });
  }

  return resultado;
}
