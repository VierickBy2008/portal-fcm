import {
  CalendarioSemestralConfig,
  AsistenteIAConfig,
  AccesibilidadConfig,
  CarreraId,
  HeroBentoConfig,
  HeroHarvardConfig,
  HeroAcademicoConfig,
  TutoriasIAConfig,
} from "@/app/types/portal";
import { HERO_BG_DEFAULT } from "@/app/data/portalInitialData";

export const HERO_CONFIG_BENTO_INICIAL: HeroBentoConfig = {
  hero_bg_url: HERO_BG_DEFAULT,
  hero_blur: 1,
  hero_overlay_opacity: 45,
  hero_overlay_color: "#0f172a",
  subtitulo_superior: "MATHUB • Ecosistema Académico Universitario",
  titulo_principal:
    "MATHUB — Áreas Académicas, Facultades y Escuelas Profesionales",
};

export const HERO_CONFIG_HARVARD_INICIAL: HeroHarvardConfig = {
  hero_bg_url:
    "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=85",
  hero_blur: 1,
  hero_overlay_opacity: 72,
  hero_overlay_color: "#1a0508",
  lema_institucional: "MATHUB • COMUNIDAD ACADÉMICA E INVESTIGACIÓN",
  subtitulo_escuela: "MATHUB • Campus Digital Universitario",
  titulo_editorial:
    "Excelencia Académica e Investigación en las 5 Áreas y 20 Facultades en MATHUB",
  cita_decanato:
    "Formando profesionales, científicos y humanistas con rigor académico y acceso abierto al conocimiento.",
};

export const HERO_CONFIG_ACADEMICO_INICIAL: HeroAcademicoConfig = {
  hero_bg_url: HERO_BG_DEFAULT,
  hero_blur: 1,
  hero_overlay_opacity: 55,
  hero_overlay_color: "#001833",
  color_acento_principal: "#8B1515",
  etiqueta_campus: "PLATAFORMA ACADÉMICA Y CIENTÍFICA • MATHUB",
  titulo_principal:
    "MATHUB — Comunidad Académica y Campus Digital 2026",
  descripcion_campus:
    "Ecosistema universitario que integra las 5 áreas académicas (A, B, C, D y E), sus 20 facultades, escuelas profesionales, plana docente y acceso abierto al conocimiento.",
  titulo_tablero: "Estructura Académica UNMSM",
  estado_tablero: "Plan Curricular 2026",
  metricas_personalizadas: [
    { valor: "5 Áreas", label: "Áreas Académicas (A–E)" },
    { valor: "20", label: "Facultades Oficiales" },
    { valor: "65+", label: "Escuelas Profesionales" },
    { valor: "54,000+", label: "Tesis Indexadas IA" },
  ],
  metrica_1_valor: "5 Áreas",
  metrica_1_label: "Áreas Académicas (A–E)",
  metrica_2_valor: "20",
  metrica_2_label: "Facultades Oficiales",
  metrica_3_valor: "65+",
  metrica_3_label: "Escuelas Profesionales",
  metrica_4_valor: "54,000+",
  metrica_4_label: "Tesis Indexadas IA",
  noticia_principal_id: "",
  noticia_secundaria_1_id: "",
  noticia_secundaria_2_id: "",
};

const BENTO_FALLBACK_GENERICO = {
  subtitulo: "Formación Profesional, Investigación & Excelencia Sanmarquina",
  pilares: ["Investigación Científica", "Formación Profesional", "Impacto Nacional"],
  creditos: 210,
  duracion: "5 años • 10 ciclos",
};

const BENTO_ESPECIALIZACIONES_BASE: Record<
  string,
  {
    subtitulo: string;
    pilares: string[];
    creditos: number;
    duracion: string;
  }
> = {
  "computacion-cientifica": {
    subtitulo: "Ingeniería de Software, Inteligencia Artificial & HPC",
    pilares: ["Inteligencia Artificial", "Ciberseguridad", "Software de Alto Rendimiento"],
    creditos: 220,
    duracion: "5 años • 10 ciclos",
  },
  matematica: {
    subtitulo: "Rigor Científico, Abstracción & Modelado Teórico",
    pilares: ["Matemática Pura", "Análisis y Ecuaciones", "Modelado y Computación"],
    creditos: 220,
    duracion: "5 años • 10 ciclos",
  },
  estadistica: {
    subtitulo: "Ciencia de Datos, Inferencia & Modelado Predictivo",
    pilares: ["Ciencia de Datos & Big Data", "Bioestadística y Epidemiología", "Econometría, Calidad y Finanzas"],
    creditos: 231,
    duracion: "5 años • 10 ciclos",
  },
  "investigacion-operativa": {
    subtitulo: "Optimización Matemática, Logística & Toma de Decisiones",
    pilares: ["Transporte y Logística (STGL)", "Finanzas y Riesgos (SFR)", "Gestión de Calidad (SGECBP)"],
    creditos: 220,
    duracion: "5 años • 10 ciclos",
  },
};

export const BENTO_ESPECIALIZACIONES_DEFAULT: Record<
  CarreraId,
  {
    subtitulo: string;
    pilares: string[];
    creditos: number;
    duracion: string;
  }
> = new Proxy(BENTO_ESPECIALIZACIONES_BASE, {
  get(target, prop) {
    if (typeof prop === "string") {
      return target[prop] || BENTO_FALLBACK_GENERICO;
    }
    return BENTO_FALLBACK_GENERICO;
  },
});

export const CALENDARIO_SEMESTRAL_INICIAL: CalendarioSemestralConfig = {
  titulo: "RÉGIMEN SEMESTRAL — CRONOGRAMA ACADÉMICO OFICIAL 2026",
  subtitulo: "Programación oficial de actividades académicas y administrativas para los semestres 2026-I y 2026-II (SUM - UNMSM)",
  semestre_activo_default: "ambos",
  actividades: [
    // ==================== SEMESTRE 2026-I (18 ACTIVIDADES) ====================
    {
      id: "cal-2026-1-01",
      semestre: "2026-I",
      actividad: "Programación de asignaturas primer y segundo semestre",
      fecha: "Lunes 02 de febrero al viernes 13 de marzo",
      categoria: "tramite",
      destacado: false,
    },
    {
      id: "cal-2026-1-02",
      semestre: "2026-I",
      actividad: "Reactualización de matrícula / reserva de matrícula",
      fecha: "Hasta el miércoles 04 de marzo (*)",
      categoria: "tramite",
      destacado: false,
    },
    {
      id: "cal-2026-1-03",
      semestre: "2026-I",
      actividad: "Pre matrícula - Cursos habilitados para matrícula",
      fecha: "Miércoles 11 y jueves 12 de marzo",
      categoria: "matricula",
      destacado: false,
    },
    {
      id: "cal-2026-1-04",
      semestre: "2026-I",
      actividad: "Matrícula regular",
      fecha: "Lunes 16 al martes 20 de marzo",
      categoria: "matricula",
      destacado: true,
    },
    {
      id: "cal-2026-1-05",
      semestre: "2026-I",
      actividad: "Rectificación de matrícula / Matrícula extemporánea",
      fecha: "Lunes 13 al viernes 17 de abril",
      categoria: "matricula",
      destacado: false,
    },
    {
      id: "cal-2026-1-06",
      semestre: "2026-I",
      actividad: "Registro de fórmulas y generación de evaluaciones",
      fecha: "Lunes 04 al viernes 08 de mayo (**)",
      categoria: "evaluacion",
      destacado: false,
    },
    {
      id: "cal-2026-1-07",
      semestre: "2026-I",
      actividad: "Primera evaluación del desempeño docente por estudiantes",
      fecha: "Lunes 11 al viernes 15 de mayo (***)",
      categoria: "evaluacion",
      destacado: false,
    },
    {
      id: "cal-2026-1-08",
      semestre: "2026-I",
      actividad: "Evaluación Parcial",
      fecha: "Lunes 18 al viernes 22 de mayo",
      categoria: "evaluacion",
      destacado: true,
    },
    {
      id: "cal-2026-1-09",
      semestre: "2026-I",
      actividad: "Anulación de matrícula",
      fecha: "Lunes 01 y martes 02 de junio",
      categoria: "tramite",
      destacado: false,
    },
    {
      id: "cal-2026-1-10",
      semestre: "2026-I",
      actividad: "Convalidación de asignaturas",
      fecha: "Hasta 45 días después de la fecha de ingreso.",
      categoria: "tramite",
      destacado: false,
    },
    {
      id: "cal-2026-1-11",
      semestre: "2026-I",
      actividad: "Clases",
      fecha: "Inicio: Lunes 30 de marzo / Término: sábado 18 de julio",
      categoria: "clases",
      destacado: true,
    },
    {
      id: "cal-2026-1-12",
      semestre: "2026-I",
      actividad: "Segunda evaluación del desempeño docente por estudiantes",
      fecha: "Lunes 06 al viernes 10 de julio (***)",
      categoria: "evaluacion",
      destacado: false,
    },
    {
      id: "cal-2026-1-13",
      semestre: "2026-I",
      actividad: "Evaluación Final",
      fecha: "Lunes 13 al viernes 17 de julio",
      categoria: "evaluacion",
      destacado: true,
    },
    {
      id: "cal-2026-1-14",
      semestre: "2026-I",
      actividad: "Sustitutorios / Rezagados / Aplazados",
      fecha: "Lunes 20 y martes 21 de julio",
      categoria: "evaluacion",
      destacado: false,
    },
    {
      id: "cal-2026-1-15",
      semestre: "2026-I",
      actividad: "Ingreso de notas",
      fecha: "Miércoles 22 al viernes 24 de julio",
      categoria: "actas",
      destacado: false,
    },
    {
      id: "cal-2026-1-16",
      semestre: "2026-I",
      actividad: "Cierre de actas",
      fecha: "Lunes 27 de julio",
      categoria: "actas",
      destacado: false,
    },
    {
      id: "cal-2026-1-17",
      semestre: "2026-I",
      actividad: "Examen de aplazados",
      fecha: "Jueves 30 de julio",
      categoria: "evaluacion",
      destacado: false,
    },
    {
      id: "cal-2026-1-18",
      semestre: "2026-I",
      actividad: "Ingreso de notas de examen de aplazados",
      fecha: "Viernes 31 de julio",
      categoria: "actas",
      destacado: false,
    },

    // ==================== SEMESTRE 2026-II (17 ACTIVIDADES) ====================
    {
      id: "cal-2026-2-01",
      semestre: "2026-II",
      actividad: "Reactualización de matrícula y reserva de matrícula",
      fecha: "Hasta el lunes 03 de agosto (*)",
      categoria: "tramite",
      destacado: false,
    },
    {
      id: "cal-2026-2-02",
      semestre: "2026-II",
      actividad: "Pre matrícula - Cursos habilitados para matrícula",
      fecha: "Miércoles 05 y viernes 07 de agosto",
      categoria: "matricula",
      destacado: false,
    },
    {
      id: "cal-2026-2-03",
      semestre: "2026-II",
      actividad: "Matrícula regular",
      fecha: "Lunes 10 al viernes 14 de agosto",
      categoria: "matricula",
      destacado: true,
    },
    {
      id: "cal-2026-2-04",
      semestre: "2026-II",
      actividad: "Rectificación de matrícula / Matrícula extemporánea",
      fecha: "Lunes 07 al viernes 11 de setiembre",
      categoria: "matricula",
      destacado: false,
    },
    {
      id: "cal-2026-2-05",
      semestre: "2026-II",
      actividad: "Registro de fórmulas y generación de evaluaciones",
      fecha: "Lunes 14 al viernes 18 de setiembre (**)",
      categoria: "evaluacion",
      destacado: false,
    },
    {
      id: "cal-2026-2-06",
      semestre: "2026-II",
      actividad: "Primera evaluación del desempeño docente por estudiantes",
      fecha: "Lunes 05 al viernes 09 de octubre (***)",
      categoria: "evaluacion",
      destacado: false,
    },
    {
      id: "cal-2026-2-07",
      semestre: "2026-II",
      actividad: "Evaluación Parcial",
      fecha: "Lunes 12 al sábado 17 de octubre",
      categoria: "evaluacion",
      destacado: true,
    },
    {
      id: "cal-2026-2-08",
      semestre: "2026-II",
      actividad: "Anulación de matrícula",
      fecha: "Miércoles 28 y jueves 29 de octubre",
      categoria: "tramite",
      destacado: false,
    },
    {
      id: "cal-2026-2-09",
      semestre: "2026-II",
      actividad: "Clases",
      fecha: "Inicio: Lunes 24 de agosto / Término: sábado 12 de diciembre",
      categoria: "clases",
      destacado: true,
    },
    {
      id: "cal-2026-2-10",
      semestre: "2026-II",
      actividad: "Segunda evaluación del desempeño docente por estudiantes",
      fecha: "Lunes 30 de noviembre al viernes 04 de diciembre (***)",
      categoria: "evaluacion",
      destacado: false,
    },
    {
      id: "cal-2026-2-11",
      semestre: "2026-II",
      actividad: "Evaluación Final",
      fecha: "Lunes 07 al sábado 12 de diciembre",
      categoria: "evaluacion",
      destacado: true,
    },
    {
      id: "cal-2026-2-12",
      semestre: "2026-II",
      actividad: "Sustitutorios / Rezagados / Aplazados",
      fecha: "Lunes 14 al Miércoles 16 de diciembre",
      categoria: "evaluacion",
      destacado: false,
    },
    {
      id: "cal-2026-2-13",
      semestre: "2026-II",
      actividad: "Ingreso de notas",
      fecha: "Jueves 17 y viernes 18 de diciembre",
      categoria: "actas",
      destacado: false,
    },
    {
      id: "cal-2026-2-14",
      semestre: "2026-II",
      actividad: "Cierre de actas",
      fecha: "Hasta el lunes 21 de diciembre",
      categoria: "actas",
      destacado: false,
    },
    {
      id: "cal-2026-2-15",
      semestre: "2026-II",
      actividad: "Examen de aplazados",
      fecha: "Martes 22 de diciembre",
      categoria: "evaluacion",
      destacado: false,
    },
    {
      id: "cal-2026-2-16",
      semestre: "2026-II",
      actividad: "Ingreso de notas de examen de aplazados",
      fecha: "Miércoles 23 de diciembre",
      categoria: "actas",
      destacado: false,
    },
    {
      id: "cal-2026-2-17",
      semestre: "2026-II",
      actividad: "Internado para el área de Ciencias de la Salud",
      fecha: "Hasta el miércoles 31 de marzo de 2027",
      categoria: "tramite",
      destacado: false,
    },
  ],
  nota_pie_1:
    "(*) Fecha límite para presentar al SUM la resolución de decanato que autorice Reactualización de matrícula o Reserva de Matrícula. Cada Facultad tiene la autonomía de establecer los plazos previos para que el estudiante presente su solicitud y documentos con la debida antelación.",
  nota_pie_2: "(**) Posterior al proceso de Rectificación de Matrícula",
  nota_pie_3:
    "(***) Semestral, al segundo y cuarto mes de iniciado el semestre académico; según artículo 6° del Reglamento de Evaluación del desempeño docente por estudiantes.",
};

export const ASISTENTE_IA_INICIAL: AsistenteIAConfig = {
  habilitado: true,
  nombre_bot: "Asistente IA • MATHUB",
  subtitulo_bot: "Orientador Universitario del Perú • 24/7",
  mensaje_bienvenida:
    "¡Hola! Soy el Asistente IA de MATHUB. Puedo ayudarte a explorar las 75 carreras organizadas en 5 áreas académicas, comparar planes de estudio, modalidades y pósters en 22 universidades licenciadas del Perú, revisar mallas curriculares verificadas, buscar tesis y recursos, o consultar el calendario académico 2026.",
  preguntas_rapidas: [
    "¿Qué universidades puedo comparar?",
    "¿Cómo descargo el póster de una malla?",
    "¿Cuáles son las 5 áreas académicas?",
    "¿Dónde busco tesis y recursos?",
    "¿Cuándo es la matrícula 2026-I y 2026-II?",
  ],
  faqs: [
    {
      id: "faq-1",
      pregunta: "¿Qué universidades licenciadas del Perú puedo comparar en MATHUB?",
      palabras_clave: "universidades, comparar, peru, sunedu, pucp, ulima, uni, upch, up, upc, utec, unalm, usil, unsa, unt, ucv, utp, upn, usmp, urp, continental, esan, unfv, unac, unsaac, unmsm",
      respuesta:
        "MATHUB reúne información verificada de 22 universidades licenciadas por SUNEDU (públicas y privadas), mostrando enfoques, tipo de gestión, modalidades (presencial, semipresencial y virtual), campus y enlace oficial. Además, ya cuenta con mallas interactivas y pósters A3 verificados en 12 de ellas (UNMSM, UNSA, PUCP, ESAN, ULima, UTP, UNI, UPC, UNAC, URP, USMP y UNSAAC).",
      categoria: "General",
    },
    {
      id: "faq-2",
      pregunta: "¿Cómo exploro las 5 áreas académicas y las 75 carreras?",
      palabras_clave: "areas, carreras, area a, area b, area c, area d, area e, explorar, facultades",
      respuesta:
        "En MATHUB la navegación va directamente de Área → Carrera (sin nivel intermedio de facultades): Área A (Ciencias de la Salud, 12), Área B (Ciencias Básicas, 12), Área C (Ingeniería, 19), Área D (Ciencias Económicas y de la Gestión, 11) y Área E (Humanidades y Ciencias Jurídicas y Sociales, 21). Dentro de cada carrera puedes filtrar y comparar por universidad.",
      categoria: "Mallas y Cursos",
    },
    {
      id: "faq-3",
      pregunta: "¿Cómo veo la malla interactiva y descargo el póster A3 de una carrera?",
      palabras_clave: "poster, malla, descargar, pdf, a3, prerrequisitos, acordeon, roadmap, computer modern",
      respuesta:
        "Ingresa a cualquier carrera (/carreras/[id]) y selecciona la pestaña de la universidad que desees comparar. Si la universidad tiene su plan oficial verificado en MATHUB, podrás alternar entre Vista Acordeón y Vista Columnas / Roadmap, iluminar prerrequisitos con hover o clic, exportar el plan en PDF A4 y abrir su Póster Curricular A3 Horizontal con flechas SVG de prerrequisitos y gráficos analíticos.",
      categoria: "Mallas y Cursos",
    },
    {
      id: "faq-4",
      pregunta: "¿Dónde encuentro el repositorio de tesis y recursos académicos?",
      palabras_clave: "tesis, recursos, repositorio, silabos, examenes, apuntes, papers, investigar",
      respuesta:
        "MATHUB separa el contenido académico en módulos dedicados: /tesis (buscador de tesis nacionales e internacionales verificadas), /recursos (artículos, guías y material de investigación) y /repositorio (sílabos, exámenes pasados y apuntes comunitarios organizados por carrera y ciclo).",
      categoria: "General",
    },
    {
      id: "faq-5",
      pregunta: "¿Cuáles son las fechas de matrícula y clases en el Semestre 2026-I?",
      palabras_clave: "matricula 2026-i, clases 2026-i, inicio clases, parciales, finales, primer semestre, calendario, cronograma",
      respuesta:
        "Según el calendario de referencia 2026 (UNMSM / SUM): en 2026-I la Pre-matrícula es el 11 y 12 de marzo, la Matrícula Regular del 16 al 20 de marzo y las clases van del 30 de marzo al 18 de julio (Parciales: 18 al 22 de mayo; Finales: 13 al 17 de julio). En 2026-II la Matrícula Regular es del 10 al 14 de agosto y las clases del 24 de agosto al 12 de diciembre.",
      categoria: "Matrícula",
      enlace_accion: "https://sum.unmsm.edu.pe/alumnoWebSum/login",
      texto_enlace: "Ir al Portal SUM UNMSM",
    },
    {
      id: "faq-6",
      pregunta: "¿Cómo funcionan las modalidades y costos en cada universidad?",
      palabras_clave: "pensiones, costos, precios, mensualidad, modalidad, virtual, semipresencial, presencial, admision",
      respuesta:
        "En la Ficha Verificada de cada universidad dentro de /carreras/[id] mostramos sus modalidades vigentes (presencial, semipresencial o a distancia), sedes/campus y estado de licenciamiento SUNEDU. Para pensiones, escalas y cronogramas de admisión exactos, te enlazamos directamente al portal oficial de cada universidad para evitar datos desactualizados.",
      categoria: "Trámites y Grados",
    },
  ],
};

export const TUTORIAS_IA_INICIAL: TutoriasIAConfig = {
  acceso_publico_habilitado: false,
  mensaje_restriccion:
    "El Sistema Automatizado de Tutorías Académicas con IA se encuentra en fase de integración y homologación oficial con la base de datos de matrículas del Sistema Único de Matrícula (SUM) y los registros de carga lectiva del Decanato de la FCM. Una vez habilitado, el ingreso será exclusivo con correo institucional (@unmsm.edu.pe).",
  semestre_activo: "2026-I",
  requiere_correo_institucional: true,
  dominio_autorizado: "@unmsm.edu.pe",
  disponibilidades: [
    {
      docente_id: "doc-cc-1",
      habilitado_tutoria: true,
      cupos_semanales: 6,
      temas_especialidad: [
        "Inteligencia Artificial",
        "Análisis Numérico y HPC",
        "Algoritmos Paralelos y C++",
      ],
      franjas: [
        {
          id: "fr-cc1-1",
          dia: "Lunes",
          hora_inicio: "10:00",
          hora_fin: "12:00",
          modalidad: "Presencial (Cubículo FCM)",
          ubicacion_detalle: "Cubículo Docente 204 - 2.º Piso Pabellón FCM",
        },
        {
          id: "fr-cc1-2",
          dia: "Miércoles",
          hora_inicio: "14:00",
          hora_fin: "16:00",
          modalidad: "Virtual (Google Meet)",
          ubicacion_detalle: "Sala Institucional Google Meet (UNMSM)",
        },
      ],
    },
    {
      docente_id: "doc-cc-2",
      habilitado_tutoria: true,
      cupos_semanales: 5,
      temas_especialidad: [
        "Estructuras Discretas y Grafos",
        "Ingeniería de Software Científico",
        "Ciberseguridad y Criptografía",
      ],
      franjas: [
        {
          id: "fr-cc2-1",
          dia: "Martes",
          hora_inicio: "10:00",
          hora_fin: "12:00",
          modalidad: "Virtual (Google Meet)",
          ubicacion_detalle: "Sala Institucional Google Meet (UNMSM)",
        },
        {
          id: "fr-cc2-2",
          dia: "Jueves",
          hora_inicio: "16:00",
          hora_fin: "18:00",
          modalidad: "Presencial (Cubículo FCM)",
          ubicacion_detalle: "Laboratorio SECOMAT / Cubículo 208 FCM",
        },
      ],
    },
    {
      docente_id: "doc-mat-1",
      habilitado_tutoria: true,
      cupos_semanales: 6,
      temas_especialidad: [
        "Análisis Real y Funcional",
        "Ecuaciones Diferenciales Parciales",
        "Topología y Medida de Lebesgue",
      ],
      franjas: [
        {
          id: "fr-mat1-1",
          dia: "Lunes",
          hora_inicio: "14:00",
          hora_fin: "16:00",
          modalidad: "Presencial (Cubículo FCM)",
          ubicacion_detalle: "Cubículo de Investigación Matemática 302 - FCM",
        },
        {
          id: "fr-mat1-2",
          dia: "Viernes",
          hora_inicio: "10:00",
          hora_fin: "12:00",
          modalidad: "Virtual (Google Meet)",
          ubicacion_detalle: "Sala Institucional Google Meet (UNMSM)",
        },
      ],
    },
    {
      docente_id: "doc-est-1",
      habilitado_tutoria: true,
      cupos_semanales: 5,
      temas_especialidad: [
        "Inferencia Estadística Paramétrica",
        "Modelos Lineales y Ciencia de Datos en R/Python",
        "Bioestadística y Muestreo",
      ],
      franjas: [
        {
          id: "fr-est1-1",
          dia: "Miércoles",
          hora_inicio: "10:00",
          hora_fin: "12:00",
          modalidad: "Presencial (Cubículo FCM)",
          ubicacion_detalle: "Departamento de Estadística - Cubículo 212 FCM",
        },
        {
          id: "fr-est1-2",
          dia: "Jueves",
          hora_inicio: "14:00",
          hora_fin: "16:00",
          modalidad: "Virtual (Google Meet)",
          ubicacion_detalle: "Sala Institucional Google Meet (UNMSM)",
        },
      ],
    },
    {
      docente_id: "doc-io-1",
      habilitado_tutoria: true,
      cupos_semanales: 6,
      temas_especialidad: [
        "Programación Lineal y Entera (Gurobi / Pyomo)",
        "Optimización de Redes y Logística",
        "Procesos Estocásticos y Simulación",
      ],
      franjas: [
        {
          id: "fr-io1-1",
          dia: "Martes",
          hora_inicio: "14:00",
          hora_fin: "16:00",
          modalidad: "Presencial (Cubículo FCM)",
          ubicacion_detalle: "Departamento de Investigación Operativa - Cubículo 115 FCM",
        },
        {
          id: "fr-io1-2",
          dia: "Viernes",
          hora_inicio: "16:00",
          hora_fin: "18:00",
          modalidad: "Virtual (Google Meet)",
          ubicacion_detalle: "Sala Institucional Google Meet (UNMSM)",
        },
      ],
    },
  ],
  solicitudes: [
    {
      id: "tut-2026-001",
      estudiante_nombre: "Sebastián Borja Ramos",
      estudiante_correo: "sebastian.borja@unmsm.edu.pe",
      codigo_estudiante: "22140145",
      carrera_id: "computacion-cientifica",
      ciclo: 5,
      curso_id: "cc-301",
      curso_nombre: "ANÁLISIS NUMÉRICO I",
      docente_id: "doc-cc-1",
      docente_nombre: "Dr. Alfonso Pérez Salvatierra",
      dia: "Miércoles",
      bloque_horario: "14:00 - 16:00",
      modalidad: "Virtual (Google Meet)",
      motivo_consulta:
        "Revisión de estabilidad numérica en métodos iterativos de Jacobi y Gauss-Seidel para matrices dispersas.",
      estado: "confirmada",
      fecha_solicitud: "2026-03-18",
      puntaje_match_ia: 98,
    },
    {
      id: "tut-2026-002",
      estudiante_nombre: "Valeria Quispe Mendoza",
      estudiante_correo: "valeria.quispe2@unmsm.edu.pe",
      codigo_estudiante: "23140082",
      carrera_id: "matematica",
      ciclo: 5,
      curso_id: "mat-502",
      curso_nombre: "ANÁLISIS REAL II",
      docente_id: "doc-mat-1",
      docente_nombre: "Dr. Eugenio Cabanillas Lapa",
      dia: "Lunes",
      bloque_horario: "14:00 - 16:00",
      modalidad: "Presencial (Cubículo FCM)",
      motivo_consulta:
        "Asesoría sobre el Teorema de Convergencia Dominada de Lebesgue y espacios Lp.",
      estado: "pendiente",
      fecha_solicitud: "2026-03-19",
      puntaje_match_ia: 96,
    },
  ],
};

export const ACCESIBILIDAD_INICIAL: AccesibilidadConfig = {
  habilitado: true,
  mostrar_lector_voz: true,
  mostrar_alto_contraste: true,
  mostrar_escala_grises: true,
  mostrar_reduccion_animaciones: true,
  texto_lectura_institucional:
    "Bienvenido a MATHUB, plataforma digital para la comunidad académica universitaria. Aquí encontrarás planes de estudio, mallas curriculares, el Régimen Semestral 2026-I y 2026-II, directorio docente, repositorio académico, buscador de tesis IA y portal de transparencia.",
  tipografia_activa: "inter",
  diseno_portada_activo: "academico_moderno",
  hero_config_bento: HERO_CONFIG_BENTO_INICIAL,
  hero_config_harvard: HERO_CONFIG_HARVARD_INICIAL,
  hero_config_academico: HERO_CONFIG_ACADEMICO_INICIAL,
  tutorias_ia_config: TUTORIAS_IA_INICIAL,
};
