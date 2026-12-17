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
  subtitulo_superior: "Universidad Nacional Mayor de San Marcos • Decana de América",
  titulo_principal:
    "Campus Digital Universitario — Áreas Académicas, Facultades y Escuelas Profesionales",
};

export const HERO_CONFIG_HARVARD_INICIAL: HeroHarvardConfig = {
  hero_bg_url:
    "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=85",
  hero_blur: 1,
  hero_overlay_opacity: 72,
  hero_overlay_color: "#1a0508",
  lema_institucional: "VERITAS ET SCIENTIA • DECANA DE AMÉRICA • FUNDADA EN 1551",
  subtitulo_escuela: "Universidad Nacional Mayor de San Marcos • UNMSM",
  titulo_editorial:
    "Excelencia Académica e Investigación en las 5 Áreas y 20 Facultades de San Marcos",
  cita_decanato:
    "Formando profesionales, científicos y humanistas con rigor académico y compromiso con el desarrollo del Perú y del mundo.",
};

export const HERO_CONFIG_ACADEMICO_INICIAL: HeroAcademicoConfig = {
  hero_bg_url: HERO_BG_DEFAULT,
  hero_blur: 1,
  hero_overlay_opacity: 55,
  hero_overlay_color: "#001833",
  color_acento_principal: "#8B1515",
  etiqueta_campus: "CAMPUS DIGITAL E INVESTIGACIÓN CIENTÍFICA • UNMSM",
  titulo_principal:
    "Universidad Nacional Mayor de San Marcos — Campus Académico 2026",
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
  nombre_bot: "Asistente IA • FCM UNMSM",
  subtitulo_bot: "Consultor Académico Inteligente 24/7",
  mensaje_bienvenida:
    "¡Hola! Soy el Asistente Virtual de la Facultad de Ciencias Matemáticas (UNMSM). Puedo ayudarte con el Régimen Semestral 2026-I y 2026-II, prerrequisitos de las mallas curriculares, especializaciones por escuela, trámites MAT y horarios de docentes.",
  preguntas_rapidas: [
    "¿Cuándo es la matrícula 2026-I y 2026-II?",
    "¿Cuáles son las especializaciones de cada carrera?",
    "¿Cuándo inician las clases y exámenes parciales?",
    "¿Cómo tramito reserva o reactualización de matrícula?",
    "¿Qué laboratorios y servidores tiene SECOMAT?",
  ],
  faqs: [
    {
      id: "faq-1",
      pregunta: "¿Cuáles son las fechas de matrícula y clases en el Semestre 2026-I?",
      palabras_clave: "matricula 2026-i, clases 2026-i, inicio clases, parciales, finales, primer semestre",
      respuesta:
        "En el Semestre 2026-I: la Pre-matrícula es el miércoles 11 y jueves 12 de marzo; la Matrícula Regular va del lunes 16 al martes 20 de marzo; la Rectificación del 13 al 17 de abril. Las clases inician el lunes 30 de marzo y culminan el sábado 18 de julio (Evaluación Parcial: 18 al 22 de mayo; Evaluación Final: 13 al 17 de julio).",
      categoria: "Matrícula",
      enlace_accion: "https://sum.unmsm.edu.pe/alumnoWebSum/login",
      texto_enlace: "Ir al Portal SUM UNMSM",
    },
    {
      id: "faq-2",
      pregunta: "¿Cuáles son las fechas clave del Semestre 2026-II?",
      palabras_clave: "2026-ii, segundo semestre, agosto, diciembre, matricula 2026-ii",
      respuesta:
        "En el Semestre 2026-II: Reactualización y Reserva hasta el lunes 03 de agosto; Pre-matrícula el 05 y 07 de agosto; Matrícula Regular del lunes 10 al viernes 14 de agosto. Las clases se desarrollan del lunes 24 de agosto al sábado 12 de diciembre (Evaluación Parcial: 12 al 17 de octubre; Evaluación Final: 07 al 12 de diciembre).",
      categoria: "Matrícula",
      enlace_accion: "https://sum.unmsm.edu.pe/alumnoWebSum/login",
      texto_enlace: "Ingresar al SUM",
    },
    {
      id: "faq-3",
      pregunta: "¿Cuáles son las especializaciones oficiales de las 4 Escuelas Profesionales?",
      palabras_clave: "especializaciones, carreras, escuelas, pilares, matematica, estadistica, investigacion operativa, computacion cientifica",
      respuesta:
        "Las 4 escuelas de la FCM cuentan con líneas de especialización oficiales: 1) Computación Científica (E.P. 14.5): Inteligencia Artificial, Ciberseguridad y Software de Alto Rendimiento. 2) Matemática (E.P. 14.1): Matemática Pura, Análisis y Ecuaciones, y Modelado y Computación. 3) Estadística (E.P. 14.2): Ciencia de Datos & Big Data, Bioestadística y Epidemiología, y Econometría, Calidad y Finanzas. 4) Investigación Operativa (E.P. 14.4): Transporte y Logística (STGL), Finanzas y Riesgos (SFR), y Gestión de Calidad (SGECBP).",
      categoria: "Mallas y Cursos",
    },
    {
      id: "faq-4",
      pregunta: "¿Cómo tramito Reactualización o Reserva de Matrícula?",
      palabras_clave: "reserva, reactualizacion, tramite, mat, anulacion, convalidacion, resolucion decanato",
      respuesta:
        "La solicitud se presenta a través del Módulo de Atención de Trámites (MAT - UNMSM) con la debida antelación para que el Decanato emita la Resolución antes de la fecha límite del SUM (04 de marzo para 2026-I y 03 de agosto para 2026-II). La Anulación de matrícula es el 01-02 de junio (2026-I) y 28-29 de octubre (2026-II).",
      categoria: "Trámites y Grados",
      enlace_accion: "https://tramiteonline.unmsm.edu.pe/sgdfd/mat/",
      texto_enlace: "Abrir Trámite Online (MAT)",
    },
    {
      id: "faq-5",
      pregunta: "¿Cómo accedo a los laboratorios SECOMAT y al clúster GPU?",
      palabras_clave: "secomat, laboratorio, gpu, cluster, servidores, computo, ssh",
      respuesta:
        "Los laboratorios SECOMAT (2.º piso del pabellón FCM) cuentan con estaciones Linux/Windows con Python, C++20, RStudio, Gurobi, AMPL y nodos GPU para tesistas y alumnos de 7.º a 10.º ciclo. Solicita acceso en secomat.fcm@unmsm.edu.pe con tu código de matrícula y correo institucional.",
      categoria: "Servicios FCM",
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
    "Bienvenido al Portal Oficial de la Facultad de Ciencias Matemáticas de la Universidad Nacional Mayor de San Marcos. Aquí encontrarás las cuatro escuelas profesionales: Matemática, Estadística, Investigación Operativa y Computación Científica, además del Régimen Semestral 2026-I y 2026-II, directorio docente, repositorio académico y portal de transparencia.",
  tipografia_activa: "inter",
  diseno_portada_activo: "academico_moderno",
  hero_config_bento: HERO_CONFIG_BENTO_INICIAL,
  hero_config_harvard: HERO_CONFIG_HARVARD_INICIAL,
  hero_config_academico: HERO_CONFIG_ACADEMICO_INICIAL,
  tutorias_ia_config: TUTORIAS_IA_INICIAL,
};
