import {
  CarreraId,
  Noticia,
  Docente,
  OrgulloItem,
  DocumentoTransparencia,
  ResenaDocente,
  Carrera,
  CursoMalla,
  MaterialRepositorio,
  ImagenStorage,
  TicketSoporte,
  TemaCarreraConfig,
} from "@/app/types/portal";
import {
  OTRAS_CARRERAS_UNMSM,
  TEMAS_POR_COLOR,
  obtenerTemaPorColor,
} from "@/app/data/unmsmEstructuraData";
import { MALLAS_INGENIERIA_UNMSM } from "@/app/data/mallasIngenieriaData";
import { MALLAS_INGENIERIA_BATCH2_UNMSM } from "@/app/data/mallasIngenieriaBatch2Data";
import { MALLAS_SALUD_HUMANIDADES_UNMSM } from "@/app/data/mallasSaludHumanidadesData";
import { MALLAS_LETRAS_FARMACIA_UNMSM } from "@/app/data/mallasLetrasFarmaciaData";
import { MALLAS_QUIMICA_ADMIN_EDUC_ODONTO_UNMSM } from "@/app/data/mallasQuimicaAdminEducOdontoData";
import { MALLAS_CIENCIAS_ECONOMIA_MARKETING_UNMSM } from "@/app/data/mallasCienciasEconomiaMarketingData";
import { MALLAS_CONTABLES_SOCIALES_PSICOLOGIA_UNMSM } from "@/app/data/mallasContablesSocialesPsicologiaData";

export const DOCUMENTOS_TRANSPARENCIA_INICIALES: DocumentoTransparencia[] = [
  {
    id: "doc-trans-1",
    codigo: "R.D. Nº 0488-D-FCM-2026",
    titulo: "Aprobación del Cronograma de Matrícula y Funcionamiento de Cátedra - Semestre Académico 2026-I",
    categoria: "Resoluciones Decanales",
    anio: 2026,
    dependencia: "Decanato FCM",
    fecha: "2026-03-10",
    tamano_archivo: "1.8 MB",
    url_pdf: "https://matematicas.unmsm.edu.pe",
    sumilla: "Establece los periodos de matrícula regular, extemporánea, rectificación y asignación de aulas para las 4 escuelas profesionales.",
  },
  {
    id: "doc-trans-2",
    codigo: "R.D. Nº 0395-D-FCM-2026",
    titulo: "Reconocimiento y Felicitación Institucional a la Delegación Estudiantil FCM Ganadora del I Hackathon Nacional",
    categoria: "Resoluciones Decanales",
    anio: 2026,
    dependencia: "Decanato FCM",
    fecha: "2026-02-28",
    tamano_archivo: "1.2 MB",
    url_pdf: "https://matematicas.unmsm.edu.pe",
    sumilla: "Concede distinción de honor a los alumnos de Computación Científica por su destacada participación en soluciones algorítmicas y educación financiera.",
  },
  {
    id: "doc-trans-3",
    codigo: "R.R. Nº 01248-R-2026",
    titulo: "Ratificación de la Actualización Integral de Mallas Curriculares Plan 2026 de las cuatro Escuelas de la FCM",
    categoria: "Resoluciones Rectorales",
    anio: 2026,
    dependencia: "Rectorado UNMSM",
    fecha: "2026-02-15",
    tamano_archivo: "3.5 MB",
    url_pdf: "https://matematicas.unmsm.edu.pe",
    sumilla: "Ratifica en Consejo Universitario la vigencia de los planes de estudio 2026 para Computación Científica, Matemática, Estadística e Investigación Operativa.",
  },
  {
    id: "doc-trans-4",
    codigo: "POI-FCM-2026",
    titulo: "Plan Operativo Institucional 2026 - Metas Físicas, Financieras y de Calidad Académica de la FCM",
    categoria: "Plan Operativo Institucional (POI)",
    anio: 2026,
    dependencia: "Oficina de Planificación FCM",
    fecha: "2026-01-20",
    tamano_archivo: "4.8 MB",
    url_pdf: "https://matematicas.unmsm.edu.pe",
    sumilla: "Programación multianual de inversiones en infraestructura, equipamiento de laboratorios SECOMAT y fortalecimiento de grupos de investigación.",
  },
  {
    id: "doc-trans-5",
    codigo: "MEM-GESTION-2025",
    titulo: "Memoria Anual de Gestión Institucional y Producción Científica FCM 2025",
    categoria: "Memorias de Gestión",
    anio: 2025,
    dependencia: "Decanato FCM",
    fecha: "2025-12-28",
    tamano_archivo: "6.2 MB",
    url_pdf: "https://matematicas.unmsm.edu.pe",
    sumilla: "Informe detallado de publicaciones en Scopus/WoS, convenios internacionales, graduaciones y gestión presupuestaria del periodo 2025.",
  },
  {
    id: "doc-trans-6",
    codigo: "BAL-FCM-2025",
    titulo: "Balance Anual de Ejecución Presupuestal y Fondos Directamente Recaudados (FDR) 2025",
    categoria: "Balances y Presupuesto",
    anio: 2025,
    dependencia: "Unidad de Economía FCM",
    fecha: "2025-12-20",
    tamano_archivo: "2.1 MB",
    url_pdf: "https://matematicas.unmsm.edu.pe",
    sumilla: "Rendición de cuentas de ingresos y egresos, partidas de adquisición de software y mantenimiento de aulas universitarias.",
  },
  {
    id: "doc-trans-7",
    codigo: "ACTA-CF-018-2026",
    titulo: "Acta de Sesión Ordinaria de Consejo de Facultad - Aprobación del Cuadro de Cátedra y Plazas Docentes",
    categoria: "Actas de Consejo de Facultad",
    anio: 2026,
    dependencia: "Consejo de Facultad FCM",
    fecha: "2026-02-20",
    tamano_archivo: "2.7 MB",
    url_pdf: "https://matematicas.unmsm.edu.pe",
    sumilla: "Acuerdo del Consejo de Facultad respecto a la contratación de docentes y distribución de asignaturas para el ciclo 2026-I.",
  },
  {
    id: "doc-trans-8",
    codigo: "CONV-FCM-CONCYTEC-2025",
    titulo: "Convenio Marco de Cooperación Científica y Financiamiento de Proyectos de Investigación Aplicada",
    categoria: "Convenios y Alianzas",
    anio: 2025,
    dependencia: "Vicedecanato de Investigación",
    fecha: "2025-11-14",
    tamano_archivo: "3.1 MB",
    url_pdf: "https://matematicas.unmsm.edu.pe",
    sumilla: "Alianza interinstitucional para fondos semilla en inteligencia artificial, modelado numérico y biometría estadística.",
  },
  {
    id: "doc-trans-9",
    codigo: "R.D. Nº 0214-D-FCM-2025",
    titulo: "Reglamento Interno de Uso de Laboratorios de Cómputo de Alto Rendimiento SECOMAT y Servidores",
    categoria: "Resoluciones Decanales",
    anio: 2025,
    dependencia: "SECOMAT / Decanato",
    fecha: "2025-09-08",
    tamano_archivo: "1.5 MB",
    url_pdf: "https://matematicas.unmsm.edu.pe",
    sumilla: "Protocolos de acceso remoto y local a clusters de cálculo, estaciones Linux y reserva de licencias matemáticas.",
  },
  {
    id: "doc-trans-10",
    codigo: "CONV-FCM-UNI-2024",
    titulo: "Convenio Específico de Movilidad Estudiantil e Intercambio de Cátedra de Posgrado FCM - UNI",
    categoria: "Convenios y Alianzas",
    anio: 2024,
    dependencia: "Decanato FCM",
    fecha: "2024-08-22",
    tamano_archivo: "2.9 MB",
    url_pdf: "https://matematicas.unmsm.edu.pe",
    sumilla: "Facilita la convalidación de cursos avanzados de maestría y doctorado en ciencias matemáticas entre ambas universidades.",
  },
  {
    id: "doc-trans-11",
    codigo: "R.R. Nº 08742-R-2024",
    titulo: "Aprobación de la Creación de Grupos de Investigación en Ciencia de Datos y Criptografía Matemática FCM",
    categoria: "Resoluciones Rectorales",
    anio: 2024,
    dependencia: "Vicerrectorado de Investigación",
    fecha: "2024-06-18",
    tamano_archivo: "2.3 MB",
    url_pdf: "https://matematicas.unmsm.edu.pe",
    sumilla: "Formaliza la inscripción en el Registro Nacional de Grupos de Investigación de San Marcos para docentes y tesistas.",
  },
  {
    id: "doc-trans-12",
    codigo: "POI-FCM-2025",
    titulo: "Plan Operativo Institucional 2025 - Indicadores de Eficiencia Educativa y Licenciamiento SUNEDU",
    categoria: "Plan Operativo Institucional (POI)",
    anio: 2025,
    dependencia: "Oficina de Planificación FCM",
    fecha: "2025-01-18",
    tamano_archivo: "4.1 MB",
    url_pdf: "https://matematicas.unmsm.edu.pe",
    sumilla: "Metas de acreditación y seguimiento curricular en cumplimiento del modelo de licenciamiento institucional.",
  },
];

export const LOGO_MATHUB_DEFAULT = "/mathub-logo.svg";
export const LOGO_UNMSM_TRANSPARENTE_DEFAULT = LOGO_MATHUB_DEFAULT;

export const HERO_BG_DEFAULT =
  "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=80";

export const CARRERAS_FCM_INICIALES: Carrera[] = [
  {
    id: "computacion-cientifica",
    codigo_escuela: "E.P. 14.5",
    nombre: "Computación Científica",
    area_id: "area-b",
    facultad_id: "fac-ciencias-matematicas",
    color_tema: "blue",
    descripcion:
      "Forma profesionales e investigadores en Computación Científica e ingeniería de software con rigurosa base matemática, capaces de diseñar algoritmos de alto rendimiento, sistemas de inteligencia artificial, aprendizaje profundo y computación paralela.",
    perfil_egreso:
      "El egresado de Computación Científica lidera proyectos de desarrollo de software, inteligencia artificial, ciencia de datos, ciberseguridad y simulación numérica de gran escala en centros de investigación e industria tecnológica global.",
    grado_academico: "Bachiller en Computación Científica",
    titulo_profesional: "Licenciado en Computación Científica",
    vision_carrera:
      "Consolidarse como el programa líder en el Perú y referente en Latinoamérica en la intersección entre las Ciencias de la Computación, la Ingeniería de Software Avanzada, el Análisis Numérico y la Inteligencia Artificial.",
    campo_laboral:
      "Arquitecto de Software y Sistemas Distribuidos, Científico de Datos e Ingeniero de Machine Learning / Deep Learning, Especialista en Computación de Alto Rendimiento (HPC), Ciberseguridad e Investigador en laboratorios tecnológicos y banca cuantitativa.",
    por_que_estudiar:
      "Porque el Plan de Estudios 2026 combina la potencia algorítmica y de desarrollo de software moderno con la profundidad matemática que exigen la Inteligencia Artificial, la Visión Computacional y la Computación Cuántica.",
    imagen_referencial_url:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80",
    triptico_pdf_url: "",
    triptico_nombre_archivo: "Triptico_Oficial_Computacion_Cientifica_2026.pdf",
    poster_pdf_url: "",
    poster_nombre_archivo: "Poster_Estudios_Computacion_Cientifica_Plan_2026.pdf",
  },
  {
    id: "matematica",
    codigo_escuela: "E.P. 14.1",
    nombre: "Matemática",
    area_id: "area-b",
    facultad_id: "fac-ciencias-matematicas",
    color_tema: "red",
    descripcion:
      "Pilar fundamental de la investigación científica formal en el Perú. Desarrolla el razonamiento deductivo riguroso en análisis funcional, ecuaciones diferenciales parciales, álgebra abstracta, topología y geometría diferencial.",
    perfil_egreso:
      "El matemático sanmarquino está capacitado para formular teorías matemáticas originales, ejercer la docencia universitaria superior y construir modelos determinísticos para física matemática, finanzas y criptografía.",
    grado_academico: "Bachiller en Matemática",
    titulo_profesional: "Licenciado en Matemática",
    vision_carrera:
      "Ser la escuela referente nacional en generación de conocimiento matemático puro y aplicado, impulsando publicaciones indexadas y proyectos interdisciplinarios de impacto global.",
    campo_laboral:
      "Investigador en institutos científicos y universidades internacionales, modelador matemático en finanzas cuantitativas y criptografía, consultor en sistemas dinámicos y docencia universitaria de posgrado.",
    por_que_estudiar:
      "Brinda una formación rigurosa con docentes investigadores de primer nivel en Análisis Funcional, Ecuaciones Diferenciales Parciales, Geometría Riemanniana y Álgebra Moderna.",
    imagen_referencial_url:
      "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1000&q=80",
    triptico_pdf_url: "",
    triptico_nombre_archivo: "Triptico_Oficial_Matematica_2026.pdf",
    poster_pdf_url: "",
    poster_nombre_archivo: "Poster_Estudios_Matematica_Plan_2026.pdf",
  },
  {
    id: "estadistica",
    codigo_escuela: "E.P. 14.2",
    nombre: "Estadística",
    area_id: "area-b",
    facultad_id: "fac-ciencias-matematicas",
    color_tema: "orange",
    descripcion:
      "Especializada en teoría de la probabilidad, inferencia estadística paramétrica, no paramétrica y bayesiana, muestreo avanzado, diseño de experimentos, análisis de series temporales y aprendizaje estadístico.",
    perfil_egreso:
      "Domina la toma de decisiones bajo incertidumbre, modelado estocástico, bioestadística, econometría, control de calidad industrial y analítica predictiva sobre grandes volúmenes de datos.",
    grado_academico: "Bachiller en Estadística",
    titulo_profesional: "Licenciado en Estadística",
    vision_carrera:
      "Liderar la ciencia de la incertidumbre y la analítica avanzada de datos en el país, formando profesionales capaces de transformar datos complejos en decisiones estratégicas.",
    campo_laboral:
      "Científico de Datos y Analista Predictivo en banca, seguros y retail, Bioestadístico en ensayos clínicos y sector salud, Especialista en Muestreo e Inferencia en organismos públicos y centros de investigación.",
    por_que_estudiar:
      "Integra la teoría probabilística y bayesiana rigurosa con programación intensiva en R, Python y SQL para Big Data y Statistical Learning.",
    imagen_referencial_url:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
    triptico_pdf_url: "",
    triptico_nombre_archivo: "Triptico_Oficial_Estadistica_2026.pdf",
    poster_pdf_url: "",
    poster_nombre_archivo: "Poster_Estudios_Estadistica_Plan_2026.pdf",
  },
  {
    id: "investigacion-operativa",
    codigo_escuela: "E.P. 14.4",
    nombre: "Investigación Operativa",
    area_id: "area-b",
    facultad_id: "fac-ciencias-matematicas",
    color_tema: "emerald",
    descripcion:
      "Enfocada en la optimización matemática, programación lineal, entera, dinámica y no lineal, teoría de colas, simulación de procesos estocásticos, teoría de juegos y logística cuantitativa para sistemas complejos.",
    perfil_egreso:
      "Diseña y optimiza cadenas de suministro, redes de transporte, planificación energética, carteras financieras y operaciones industriales mediante algoritmos exactos y metaheurísticos.",
    grado_academico: "Bachiller en Investigación Operativa",
    titulo_profesional: "Licenciado en Investigación Operativa",
    vision_carrera:
      "Ser la escuela líder en optimización matemática, analítica prescriptiva y modelado de sistemas complejos para la industria, el transporte, la energía y las finanzas.",
    campo_laboral:
      "Ingeniero de Optimización y Logística Cuantitativa (Supply Chain), Analista de Riesgos y Carteras de Inversión, Especialista en Simulación de Procesos en minería, energía, aerolíneas y banca.",
    por_que_estudiar:
      "Domina herramientas de optimización industrial (Gurobi, AMPL, Pyomo, Simulación Monte Carlo y Metaheurísticas) altamente demandadas por corporaciones globales.",
    imagen_referencial_url:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80",
    triptico_pdf_url: "",
    triptico_nombre_archivo: "Triptico_Oficial_Investigacion_Operativa_2026.pdf",
    poster_pdf_url: "",
    poster_nombre_archivo: "Poster_Estudios_Investigacion_Operativa_Plan_2026.pdf",
  },
];

export const DOCENTES_INICIALES: Docente[] = [
  // COMPUTACIÓN CIENTÍFICA (3)
  {
    id: "doc-cc-1",
    nombre_completo: "Herminio Paucar Curasma",
    grado_academico: "Mg.",
    categoria_docente: "Asociado",
    condicion: "Nombrado",
    carrera_id: "computacion-cientifica",
    especialidad: "Computación de Alto Rendimiento (HPC), C++ Moderno y Visión Computacional",
    lineas_investigacion: "Paralelismo en GPU (CUDA/OpenMP), Procesamiento Digital de Imágenes y Algoritmos Paralelos.",
    cursos_dictados: ["CS113 - POO II", "CS3P1 - Computación Paralela", "AI268 - Visión Computacional"],
    correo: "hpaucarc@unmsm.edu.pe",
    horario_asesoria: "Martes y Jueves de 11:00 a.m. a 1:00 p.m. (Lab. SECOMAT)",
    foto_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    cti_vitae_url: "https://ctivitae.concytec.gob.pe/",
    orcid_url: "https://orcid.org/",
    google_scholar_url: "https://scholar.google.com/",
  },
  {
    id: "doc-cc-2",
    nombre_completo: "Carlos Vásquez Alzamora",
    grado_academico: "Dr.",
    categoria_docente: "Principal",
    condicion: "Nombrado",
    carrera_id: "computacion-cientifica",
    especialidad: "Inteligencia Artificial, Deep Learning y Modelado Numérico",
    lineas_investigacion: "Redes Neuronales Informadas por la Física (PINNs), Aprendizaje Profundo y Procesamiento de Lenguaje Natural.",
    cursos_dictados: ["AI263 - Machine Learning", "AI264 - Aprendizaje Profundo", "MA361 - Modelado Matemático"],
    correo: "cvasqueza@unmsm.edu.pe",
    horario_asesoria: "Lunes y Miércoles de 3:00 p.m. a 5:00 p.m. (Oficina 204 FCM)",
    foto_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    cti_vitae_url: "https://ctivitae.concytec.gob.pe/",
    orcid_url: "https://orcid.org/",
    google_scholar_url: "https://scholar.google.com/",
  },
  {
    id: "doc-cc-3",
    nombre_completo: "Rosa Medina Sandoval",
    grado_academico: "Mg.",
    categoria_docente: "Asociado",
    condicion: "Nombrado",
    carrera_id: "computacion-cientifica",
    especialidad: "Estructuras Discretas, Teoría de Grafos y Algoritmos Avanzados",
    lineas_investigacion: "Complejidad Computacional, Optimización en Grafos, Criptografía Aplicada y Bases de Datos.",
    cursos_dictados: ["CS1D1 - Estructuras Discretas I", "CS210 - Algoritmos y Estructuras de Datos", "CS271 - Bases de Datos I"],
    correo: "rmedinas@unmsm.edu.pe",
    horario_asesoria: "Miércoles y Viernes de 10:00 a.m. a 12:00 m. (Pabellón FCM)",
    foto_url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    cti_vitae_url: "https://ctivitae.concytec.gob.pe/",
    orcid_url: "https://orcid.org/",
  },
  // INVESTIGACIÓN OPERATIVA (3)
  {
    id: "doc-io-1",
    nombre_completo: "Víctor Soto Cáceres",
    grado_academico: "Dr.",
    categoria_docente: "Principal",
    condicion: "Nombrado",
    carrera_id: "investigacion-operativa",
    especialidad: "Programación Entera Mixta, Logística Cuantitativa y Ruteo de Vehículos",
    lineas_investigacion: "Optimización Combinatoria, Descomposición de Benders, Supply Chain Analytics y Metaheurísticas.",
    cursos_dictados: ["IO305 - Programación Entera", "IO431 - Logística y VRP", "IO503 - Metaheurísticas"],
    correo: "vsotoc@unmsm.edu.pe",
    horario_asesoria: "Martes y Jueves de 2:00 p.m. a 4:00 p.m. (Escuela de I.O.)",
    foto_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    cti_vitae_url: "https://ctivitae.concytec.gob.pe/",
    orcid_url: "https://orcid.org/",
    google_scholar_url: "https://scholar.google.com/",
  },
  {
    id: "doc-io-2",
    nombre_completo: "Julio Flores Ostos",
    grado_academico: "Dr.",
    categoria_docente: "Principal",
    condicion: "Nombrado",
    carrera_id: "investigacion-operativa",
    especialidad: "Optimización Convexa, Teoría de Juegos y Finanzas Cuantitativas",
    lineas_investigacion: "Métodos de Punto Interior, Equilibrio de Nash, Programación Estocástica y Gestión de Riesgos.",
    cursos_dictados: ["IO322 - Optimización Convexa", "IO425 - Teoría de Juegos", "IO511 - Programación Estocástica"],
    correo: "jfloreso@unmsm.edu.pe",
    horario_asesoria: "Lunes y Viernes de 4:00 p.m. a 6:00 p.m. (Oficina Docentes IO)",
    foto_url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80",
    cti_vitae_url: "https://ctivitae.concytec.gob.pe/",
    orcid_url: "https://orcid.org/",
  },
  {
    id: "doc-io-3",
    nombre_completo: "Elena Rojas Huamán",
    grado_academico: "Mg.",
    categoria_docente: "Asociado",
    condicion: "Nombrado",
    carrera_id: "investigacion-operativa",
    especialidad: "Simulación de Eventos Discretos, Teoría de Colas y Sistemas Dinámicos",
    lineas_investigacion: "Simulación Monte Carlo, Optimización de Sistemas Hospitalarios y Transporte Urbano.",
    cursos_dictados: ["IO355 - Teoría de Colas", "IO418 - Simulación de Sistemas", "IO481 - System Dynamics"],
    correo: "erojash@unmsm.edu.pe",
    horario_asesoria: "Miércoles de 9:00 a.m. a 12:00 m. (Lab. Optimización)",
    foto_url: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
    cti_vitae_url: "https://ctivitae.concytec.gob.pe/",
  },
  // MATEMÁTICA (3)
  {
    id: "doc-mat-1",
    nombre_completo: "Eugenio Cabanillas Lapa",
    grado_academico: "Dr.",
    categoria_docente: "Principal",
    condicion: "Nombrado",
    carrera_id: "matematica",
    especialidad: "Ecuaciones Diferenciales Parciales, Análisis Funcional y Control Óptimo",
    lineas_investigacion: "Estabilidad Exponencial de Sistemas Evolutivos, Espacios de Sobolev y Análisis No Lineal.",
    cursos_dictados: ["MAT312 - Análisis Real II", "MAT411 - Análisis Funcional I", "MAT415 - EDP I"],
    correo: "ecabanillasl@unmsm.edu.pe",
    horario_asesoria: "Lunes y Miércoles de 10:00 a.m. a 12:00 m. (Instituto de Investigación Matemática)",
    foto_url: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
    cti_vitae_url: "https://ctivitae.concytec.gob.pe/",
    orcid_url: "https://orcid.org/",
    google_scholar_url: "https://scholar.google.com/",
  },
  {
    id: "doc-mat-2",
    nombre_completo: "Alfonso Pérez Salvatierra",
    grado_academico: "Dr.",
    categoria_docente: "Principal",
    condicion: "Nombrado",
    carrera_id: "matematica",
    especialidad: "Álgebra Conmutativa, Geometría Algebraica y Teoría de Galois",
    lineas_investigacion: "Estructuras Algebraicas, Criptografía en Curvas Elípticas, Teoría de Módulos y Grupos de Lie.",
    cursos_dictados: ["MAT222 - Álgebra Lineal II", "MAT342 - Estructuras Algebraicas II", "MAT441 - Teoría de Galois"],
    correo: "aperezs@unmsm.edu.pe",
    horario_asesoria: "Martes y Jueves de 3:00 p.m. a 5:00 p.m. (Pabellón Matemática)",
    foto_url: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
    cti_vitae_url: "https://ctivitae.concytec.gob.pe/",
    orcid_url: "https://orcid.org/",
  },
  {
    id: "doc-mat-3",
    nombre_completo: "Lucía Mendoza Villavicencio",
    grado_academico: "Dra.",
    categoria_docente: "Asociado",
    condicion: "Nombrado",
    carrera_id: "matematica",
    especialidad: "Geometría Diferencial, Variedades Riemannianas y Topología Algebraica",
    lineas_investigacion: "Flujo de Ricci, Curvatura en Variedades Diferenciables y Sistemas Dinámicos Geométricos.",
    cursos_dictados: ["MAT361 - Topología General", "MAT431 - Geometría Diferencial I", "MAT432 - Geometría Riemanniana"],
    correo: "lmendozav@unmsm.edu.pe",
    horario_asesoria: "Jueves y Viernes de 11:00 a.m. a 1:00 p.m. (Oficina 302 FCM)",
    foto_url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
    cti_vitae_url: "https://ctivitae.concytec.gob.pe/",
    google_scholar_url: "https://scholar.google.com/",
  },
  // ESTADÍSTICA (3)
  {
    id: "doc-est-1",
    nombre_completo: "María Calvo Gutiérrez",
    grado_academico: "Dra.",
    categoria_docente: "Principal",
    condicion: "Nombrado",
    carrera_id: "estadistica",
    especialidad: "Inferencia Bayesiana, Modelos Lineales Generalizados y Bioestadística",
    lineas_investigacion: "Métodos MCMC, Análisis de Supervivencia, Ensayos Clínicos y Estadística Genómica.",
    cursos_dictados: ["EST318 - Modelos Lineales", "EST371 - GLM", "EST451 - Estadística Bayesiana I"],
    correo: "mcalvog@unmsm.edu.pe",
    horario_asesoria: "Lunes y Miércoles de 11:00 a.m. a 1:00 p.m. (Escuela de Estadística)",
    foto_url: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80",
    cti_vitae_url: "https://ctivitae.concytec.gob.pe/",
    orcid_url: "https://orcid.org/",
    google_scholar_url: "https://scholar.google.com/",
  },
  {
    id: "doc-est-2",
    nombre_completo: "Ricardo Paredes Huarcaya",
    grado_academico: "Dr.",
    categoria_docente: "Principal",
    condicion: "Nombrado",
    carrera_id: "estadistica",
    especialidad: "Statistical Learning, Series de Tiempo Financieras y Big Data Analytics",
    lineas_investigacion: "Econometría de Alta Frecuencia, Modelos GARCH Estocásticos y Reducción Dimensional.",
    cursos_dictados: ["EST420 - Análisis Multivariado I", "EST431 - Series de Tiempo I", "EST481 - Statistical Learning"],
    correo: "rparedesh@unmsm.edu.pe",
    horario_asesoria: "Martes y Viernes de 4:00 p.m. a 6:00 p.m. (Lab. Cómputo Estadístico)",
    foto_url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
    cti_vitae_url: "https://ctivitae.concytec.gob.pe/",
    orcid_url: "https://orcid.org/",
  },
  {
    id: "doc-est-3",
    nombre_completo: "Patricia Quispe Condori",
    grado_academico: "Mg.",
    categoria_docente: "Asociado",
    condicion: "Nombrado",
    carrera_id: "estadistica",
    especialidad: "Teoría del Muestreo Complejo, Diseño de Experimentos y Control de Calidad",
    lineas_investigacion: "Encuestas Nacionales de Hogares, Superficies de Respuesta Industrial y Metodología Seis Sigma.",
    cursos_dictados: ["EST231 - Teoría del Muestreo I", "EST341 - Diseño de Experimentos I", "EST391 - Control de Calidad"],
    correo: "pquispec@unmsm.edu.pe",
    horario_asesoria: "Miércoles y Jueves de 2:00 p.m. a 4:00 p.m. (Pabellón Estadística)",
    foto_url: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=600&q=80",
    cti_vitae_url: "https://ctivitae.concytec.gob.pe/",
  },
];

export const DOCENTES_SUGERIDOS: string[] = DOCENTES_INICIALES.map(
  (d) => `${d.grado_academico} ${d.nombre_completo}`
);

export const RESENAS_DOCENTES_INICIALES: ResenaDocente[] = [
  {
    id: "res-1",
    docente_id: "doc-cc-1",
    puntuacion: 5,
    comentario: "Excelente profesor en POO II y Computación Paralela. Sus laboratorios en C++20 y OpenMP te preparan para proyectos reales de alto rendimiento.",
    curso: "CS113 - POO II",
    autor_alias: "Estudiante Base 23 CC",
    fecha: "2026-10-18",
    estado: "aprobado",
  },
  {
    id: "res-2",
    docente_id: "doc-cc-1",
    puntuacion: 5,
    comentario: "Muy didáctico y siempre dispuesto a asesorar en el laboratorio SECOMAT. Sus exámenes son retadores pero justos con lo visto en clase.",
    curso: "CS3P1 - Computación Paralela",
    autor_alias: "Estudiante Anónimo FCM",
    fecha: "2026-10-22",
    estado: "aprobado",
  },
  {
    id: "res-3",
    docente_id: "doc-cc-2",
    puntuacion: 5,
    comentario: "Domina totalmente Deep Learning y el fundamento matemático detrás de cada arquitectura. Recomendado para quienes buscan hacer tesis en IA.",
    curso: "AI264 - Aprendizaje Profundo",
    autor_alias: "Tesista Computación Científica",
    fecha: "2026-10-19",
    estado: "aprobado",
  },
  {
    id: "res-4",
    docente_id: "doc-io-1",
    puntuacion: 5,
    comentario: "Sus clases de Programación Entera y Logística con Gurobi/Pyomo son de nivel industrial. Explica paso a paso el modelado matemático.",
    curso: "IO305 - Programación Entera",
    autor_alias: "Alumno 7mo Ciclo IO",
    fecha: "2026-10-20",
    estado: "aprobado",
  },
  {
    id: "res-5",
    docente_id: "doc-mat-1",
    puntuacion: 5,
    comentario: "Rigor matemático impecable en Análisis Real y Ecuaciones Diferenciales Parciales. Sus apuntes y demostraciones son una joya para toda la carrera.",
    curso: "MAT312 - Análisis Real II",
    autor_alias: "Círculo de Estudios Matemática",
    fecha: "2026-10-21",
    estado: "aprobado",
  },
  {
    id: "res-6",
    docente_id: "doc-est-1",
    puntuacion: 5,
    comentario: "Explica Inferencia Bayesiana y GLM con muchísima claridad y casos aplicados en R. Siempre puntual y ordenada con las evaluaciones.",
    curso: "EST451 - Estadística Bayesiana I",
    autor_alias: "Estudiante Base 22 Estadística",
    fecha: "2026-10-24",
    estado: "aprobado",
  },
  {
    id: "res-pend-1",
    docente_id: "doc-cc-3",
    puntuacion: 4,
    comentario: "Muy buena base en Teoría de Grafos y Estructuras Discretas. Recomiendo repasar inducción matemática y practicar las listas de ejercicios con anticipación.",
    curso: "CS1D1 - Estructuras Discretas I",
    autor_alias: "Estudiante Anónimo FCM",
    fecha: "2026-10-28",
    estado: "pendiente",
  },
];

export const PREFIJO_CARRERA: Record<CarreraId, string> = {
  "computacion-cientifica": "cc",
  "matematica": "mat",
  "estadistica": "est",
  "investigacion-operativa": "io",
};

export const MALLA_POR_CICLO: Record<CarreraId, string[]> = {
  "computacion-cientifica": [
    "CS111|INTRODUCCIÓN A LA PROGRAMACIÓN|5;MA100|MATEMÁTICA BÁSICA|5;FG140|FUNDAMENTOS DE INVESTIGACIÓN CIENTÍFICA|3;FG109|AMBIENTE Y DESARROLLO SOSTENIBLE|3;FG101|LENGUAJE|2;FG105|GÉNERO Y SOCIEDAD|2;FG112|MÉTODOS DE GESTIÓN PERSONAL UNIVERSITARIA|2",
    "AI161|IA APLICADA|4|O|CS111;CS100|INTRODUCCIÓN A LA CIENCIA DE LA COMPUTACIÓN|3;CS112|PROGRAMACIÓN ORIENTADA A OBJETOS I|4|O|CS111;FI101|FÍSICA GENERAL|5|O|MA111;MA111|CÁLCULO I|5|O|MA100",
    "CS113|PROGRAMACIÓN ORIENTADA A OBJETOS II|3|O|CS112;CS1D1|ESTRUCTURAS DISCRETAS I|4|O|MA100;CS2B1|DESARROLLO BASADO EN PLATAFORMAS|4|O|CS112;ID101|INGLÉS I|3;MA112|CÁLCULO II|4|O|MA111;MA121|ÁLGEBRA LINEAL I|4|O|MA100",
    "CS1D2|ESTRUCTURAS DISCRETAS II|3|O|CS1D1;CS210|ALGORITMOS Y ESTRUCTURAS DE DATOS|4|O|CS113;CS271|BASES DE DATOS I|3|O|CS112,CS1D1;ID102|INGLÉS II|4|O|ID101;MA122|ÁLGEBRA LINEAL II|4|O|MA121;MA210|CÁLCULO III|4|O|MA112",
    "CS251|COMPUTACIÓN GRÁFICA|3|O|CS210;ID201|INGLÉS III|3|O|ID102;MA211|CÁLCULO IV|3|O|MA210,MA121;MA221|ANÁLISIS NUMÉRICO I|3|O|AI161,MA112,MA122;MA222|ANÁLISIS REAL I|5|O|MA112,ID101;MA251|INTRODUCCIÓN A LA ESTADÍSTICA|3|O|AI161;MA281|TEORÍA DE NÚMEROS|2|O|MA100",
    "ID202|INGLÉS IV|3|O|ID201;MA212|ECUACIONES DIFERENCIALES ORDINARIAS|6|O|MA121,MA222,CS112;MA325|ANÁLISIS NUMÉRICO II|4|O|MA221;MA351|ESTADÍSTICA Y PROBABILIDADES|4|O|CS112,MA251;MA371|ANÁLISIS FUNCIONAL I|5|O|MA122,ID201,MA222",
    "CS261|INTELIGENCIA ARTIFICIAL|3|O|MA251;CS3P1|COMPUTACIÓN PARALELA Y DISTRIBUIDA|3|O|CS210;ID203|INGLÉS V|4|O|ID202;MA213|ECUACIONES DIFERENCIALES PARCIALES|4|O|MA212,MA211;MA326|ANÁLISIS NUMÉRICO III|4|O|MA325;MA361|MODELADO MATEMÁTICO|4|O|MA325",
    "AI263|INTRODUCCIÓN AL APRENDIZAJE DE MÁQUINA|4|O|CS261;MA401|PROYECTO DE FINAL DE CARRERA I|3|O|MA371,MA361;CS253|ANÁLISIS EXPLORATORIO DE DATOS|5|E|MA351;CS2S1|SISTEMAS OPERATIVOS|5|E|CS210;CS370|BIG DATA Y ANALÍTICA DE DATOS|5|E|CS271;CS311|SEGURIDAD EN COMPUTACIÓN|5|E|CS210;MA352|PROCESOS ESTOCÁSTICOS|5|E|MA210,CS261,MA351;QC251|MECÁNICA CUÁNTICA|5|E|FI101,MA371",
    "AI264|APRENDIZAJE PROFUNDO|5|O|AI263;MA402|PROYECTO DE FINAL DE CARRERA II|5|O|MA401,ID203;AI262|PROCESAMIENTO DE LENGUAJE NATURAL|4|E|AI263;CS231|REDES Y COMUNICACIÓN|4|E|CS2S1;CS273|ANÁLISIS DE SERIES TEMPORALES|4|E|MA351;MA341|OPTIMIZACIÓN I|4|E|MA221;MA355|TEORÍA DE APRENDIZAJE ESTADÍSTICO|4|E|MA352;MA381|ESTRUCTURAS ALGEBRAICAS|4|E|MA281",
    "AI268|VISIÓN COMPUTACIONAL|5|O|AI264;AI367|TÓPICOS EN INTELIGENCIA ARTIFICIAL|5|O|AI264;CS400|PRÁCTICAS PRE-PROFESIONALES|3;MA403|PROYECTO DE FINAL DE CARRERA III|5|O|MA402;CS254|VISUALIZACIÓN DE DATOS AVANZADA|4|E|CS253;QC381|INTRODUCCIÓN A LA COMPUTACIÓN CUÁNTICA|4|E|MA381,QC251",
  ],
  "matematica": [
    "23EG11|LENGUAJE|2|O;23EG12|MÉTODOS DE GESTIÓN PERSONAL UNIVERSITARIA|2|O;23EG13|FÍSICA GENERAL|5|O;23EG14|CÁLCULO I|5|O;23EG15|MATEMÁTICA BÁSICA|5|O;23EGEB1|INTRODUCCIÓN A LA CIENCIA DE LA COMPUTACIÓN|5|O",
    "23EG21|AMBIENTE Y DESARROLLO SOSTENIBLE|3|O;23EG22|CÁLCULO II|4|O|23EG14 - CÁLCULO I;23EG23|INTRODUCCIÓN A LA ESTADÍSTICA|4|O;23EG24|FUNDAMENTOS DE INVESTIGACIÓN CIENTÍFICA|3|O;23EG25|INGLÉS TÉCNICO|2|O;23EGB2|MATEMÁTICA FINANCIERA|4|O;23EGEB2|COMPLEMENTOS DE MATEMÁTICA|4|O",
    "2314131|ÁLGEBRA LINEAL I|6|O|23EG15 - MATEMÁTICA BÁSICA;2314132|CÁLCULO III|6|O|23EG22 - CÁLCULO II;2314133|METODOLOGÍA DE LA INVESTIGACIÓN|4|O|23EG24 - FUNDAMENTOS DE INVESTIGACIÓN CIENTÍFICA;2314134|TEORÍA DE NÚMEROS|6|O|23EGEB2 - COMPLEMENTOS DE MATEMÁTICA",
    "2314141|ÁLGEBRA LINEAL II|6|O|2314131 - ÁLGEBRA LINEAL I;2314142|ANÁLISIS REAL I|6|O|2314134 - TEORÍA DE NÚMEROS;2314143|CÁLCULO IV|6|O|2314132 - CÁLCULO III;2314144|PROGRAMACIÓN DE COMPUTADORAS|4|O|23EGEB1 - INTRODUCCIÓN A LA CIENCIA DE LA COMPUTACIÓN",
    "2314151|ESTRUCTURAS ALGEBRAICAS I|6|O|2314141 - ÁLGEBRA LINEAL II;2314152|ANÁLISIS REAL II|6|O|2314142 - ANÁLISIS REAL I;2314153|MÉTODOS NUMÉRICOS I|4|O|2314144 - PROGRAMACIÓN DE COMPUTADORAS;2314154|INTRODUCCIÓN A LAS ECUACIONES DIFERENCIALES|6|O|2314143 - CÁLCULO IV",
    "2314161|ESTRUCTURAS ALGEBRAICAS II|6|O|2314151 - ESTRUCTURAS ALGEBRAICAS I;2314162|ANÁLISIS COMPLEJO|6|O|2314152 - ANÁLISIS REAL II;2314163|MÉTODOS NUMÉRICOS II|4|O|2314153 - MÉTODOS NUMÉRICOS I;2314164|FUNDAMENTOS DE LA MATEMÁTICA|6|O|2314142 - ANÁLISIS REAL I",
    "2314171|TEORÍA DE LA MEDIDA E INTEGRACIÓN|6|O|2314162 - ANÁLISIS COMPLEJO;2314172|ECUACIONES DIFERENCIALES ORDINARIAS|6|O|2314154 - INTRODUCCIÓN A LAS ECUACIONES DIFERENCIALES;2314173|GEOMETRÍA DIFERENCIAL|6|O|2314152 - ANÁLISIS REAL II;2314174|ANÁLISIS CONVEXO|5|E;2314175|TEORÍA DE GALOIS|5|E;2314176|DIDÁCTICA DE LA ENSEÑANZA DE LA MATEMÁTICA|5|E",
    "2314181|ANÁLISIS FUNCIONAL|6|O|2314171 - TEORÍA DE LA MEDIDA E INTEGRACIÓN;2314182|ECUACIONES EN DERIVADAS PARCIALES|6|O|2314172 - ECUACIONES DIFERENCIALES ORDINARIAS;2314183|TOPOLOGÍA GENERAL|6|O|2314173 - GEOMETRÍA DIFERENCIAL;2314184|ÁLGEBRA CONMUTATIVA|5|E;2314185|CÁLCULO VARIACIONAL|5|E;2314186|TÓPICOS DE PROGRAMACIÓN MATEMÁTICA|5|E;2314187|EL PROBLEMA DE STURM-LIOUVILLE|5|E;2314188|INTRODUCCIÓN A LOS SISTEMAS DINÁMICOS CAÓTICOS|5|E;2314189|MODELACIÓN MATEMÁTICA|5|E",
    "2314191|TESIS I|6|O;2314192|SEMINARIO DE MATEMÁTICA I|6|O;2314193|MATEMÁTICA COMPUTACIONAL I|4|O|2314163 - MÉTODOS NUMÉRICOS II;23141910|VARIEDADES DIFERENCIABLES|5|E;2314194|ÁLGEBRA HOMOLÓGICA|5|E;2314195|GEOMETRÍA ALGEBRAICA|5|E;2314196|TEORÍA DE DISTRIBUCIONES Y ESPACIOS DE SOBOLEV|5|E;2314197|TÓPICOS DE ECUACIONES DIFERENCIALES|5|E;2314198|TÓPICOS EN TEORÍA DE OPTIMIZACIÓN|5|E;2314199|TOPOLOGÍA ALGEBRAICA|5|E",
    "23141101|TESIS II|6|O|2314191 - TESIS I;23141102|SEMINARIO DE MATEMÁTICA II|6|O|2314192 - SEMINARIO DE MATEMÁTICA I;23141108|TRABAJO DE INVESTIGACIÓN|5|O|2314191 - TESIS I;23141103|ANÁLISIS FUNCIONAL NO LINEAL|5|E;23141104|GEOMETRÍA RIEMANNIANA|5|E;23141105|MATEMÁTICA COMPUTACIONAL II|5|E;23141106|TOPOLOGÍA DIFERENCIAL|5|E;23141107|TÓPICOS DE ANÁLISIS FUNCIONAL|5|E",
  ],
  "estadistica": [
    "23EG14|CÁLCULO I|5|O;23EG11|LENGUAJE|2|O;23EG02|RAZONAMIENTO ESTADÍSTICO I|5|O;23EG13|FÍSICA GENERAL|5|O;23EG15|MATEMÁTICA BÁSICA|5|O;23EG12|MÉTODOS DE GESTIÓN PERSONAL UNIVERSITARIO|2|O",
    "23EG22|CÁLCULO II|4|O|23EG14 - CÁLCULO I;23EG21|AMBIENTE Y DESARROLLO SOSTENIBLE|3|O;23EG23|INTRODUCCIÓN A LA ESTADÍSTICA|4|O;23EG24|FUNDAMENTOS DE INVESTIGACIÓN CIENTÍFICA|3|O;23EG07|RAZONAMIENTO ESTADÍSTICO II|4|O|23EG02 - RAZONAMIENTO ESTADÍSTICO I;23EG25|INGLÉS TÉCNICO|2|O;23EG03|INTRODUCCIÓN A LA PROGRAMACIÓN|4|O",
    "232031|CÁLCULO III|5|O|23EG22 - CÁLCULO II;232032|ÁLGEBRA LINEAL APLICADO A LA ESTADÍSTICA|5|O;232033|PROBABILIDAD I|5|O;232034|MÉTODOS ESTADÍSTICOS|4|O|23EG23 - INTRODUCCIÓN A LA ESTADÍSTICA;232035|ÉTICA Y LIDERAZGO|3|O",
    "232041|ANÁLISIS REAL|5|O|232031 - CÁLCULO III;232042|PROGRAMACIÓN Y MÉTODOS NUMÉRICOS|4|O;232043|PROBABILIDAD II|5|O|232033 - PROBABILIDAD I;232044|PROGRAMACIÓN EN LENGUAJE ESTADÍSTICO|4|O|232032 - ÁLGEBRA LINEAL APLICADO A LA ESTADÍSTICA;232045|FUNDAMENTOS DE ECONOMÍA|3|O;232046|MÉTODO CIENTÍFICO Y REDACCIÓN|2|O",
    "232051|BASE DE DATOS|4|O|232041 - ANÁLISIS REAL;232052|INFERENCIA ESTADÍSTICA PARAMÉTRICA|5|O|232043 - PROBABILIDAD II;232053|DEMOGRAFÍA|4|O|232034 - MÉTODOS ESTADÍSTICOS;232054|FUNDAMENTOS DE FINANZAS|4|O|232045 - FUNDAMENTOS DE ECONOMÍA;232055|FORMULACIÓN Y EVALUACIÓN DE PROYECTOS|4|O|232045 - FUNDAMENTOS DE ECONOMÍA",
    "232061|MODELOS LINEALES|5|O|232052 - INFERENCIA ESTADÍSTICA PARAMÉTRICA;232062|TÉCNICAS DE MUESTREO I|5|O|232052 - INFERENCIA ESTADÍSTICA PARAMÉTRICA;232063|GESTIÓN DE BASES DE DATOS|4|O|232051 - BASE DE DATOS;232064|COMPUTACIÓN ESTADÍSTICA|5|O|232044 - PROGRAMACIÓN EN LENGUAJE ESTADÍSTICO;232065|INFERENCIA ESTADÍSTICA NO PARAMÉTRICA|5|O|232052 - INFERENCIA ESTADÍSTICA PARAMÉTRICA",
    "232071|ANÁLISIS DE REGRESIÓN|5|O|232061 - MODELOS LINEALES;232072|TÉCNICAS DE MUESTREO II|5|O|232062 - TÉCNICAS DE MUESTREO I;232073|INFERENCIA ESTADÍSTICA BAYESIANA|5|O|232065 - INFERENCIA ESTADÍSTICA NO PARAMÉTRICA;232074|DISEÑO Y ANÁLISIS DE EXPERIMENTOS|5|O|232061 - MODELOS LINEALES;232075|PROCESOS ESTOCÁSTICOS|4|O|232043 - PROBABILIDAD II",
    "232081|ANÁLISIS MULTIVARIANTE I|5|O|232071 - ANÁLISIS DE REGRESIÓN;232082|ESTADÍSTICA ESPACIAL|5|O|232075 - PROCESOS ESTOCÁSTICOS;232083|MODELOS DE PRONÓSTICOS|5|O|232075 - PROCESOS ESTOCÁSTICOS;232084|MODELOS DE SOBREVIVENCIA|5|O|232071 - ANÁLISIS DE REGRESIÓN;232085|CÁLCULO ACTUARIAL|4|O|232053 - DEMOGRAFÍA",
    "232091|ANÁLISIS MULTIVARIANTE II|5|O|232081 - ANÁLISIS MULTIVARIANTE I;232092|MINERÍA DE DATOS I|5|O|232081 - ANÁLISIS MULTIVARIANTE I,232063 - GESTIÓN DE BASES DE DATOS;232093|PROYECTO DE TESIS I|4|O|232081 - ANÁLISIS MULTIVARIANTE I,232072 - TÉCNICAS DE MUESTREO II,232083 - MODELOS DE PRONÓSTICOS;232111|INVESTIGACIÓN OPERATIVA|4|E|232052 - INFERENCIA ESTADÍSTICA PARAMÉTRICA;232112|TEORÍA DE RESPUESTA AL ÍTEM|5|E|232071 - ANÁLISIS DE REGRESIÓN;232113|CONTROL DE CALIDAD|4|E|232074 - DISEÑO Y ANÁLISIS DE EXPERIMENTOS;232115|EPIDEMIOLOGÍA|4|E|232033 - PROBABILIDAD I",
    "232101|CONSULTORÍA ESTADÍSTICA|3|O|232091 - ANÁLISIS MULTIVARIANTE II,232084 - MODELOS DE SOBREVIVENCIA,232074 - DISEÑO Y ANÁLISIS DE EXPERIMENTOS;232102|MINERÍA DE DATOS II|5|O|232092 - MINERÍA DE DATOS I;232103|PROYECTO DE TESIS II|4|O|232093 - PROYECTO DE TESIS I;232114|ECONOMETRÍA|4|E|232071 - ANÁLISIS DE REGRESIÓN;232116|ANÁLISIS BAYESIANO|5|E|232073 - INFERENCIA ESTADÍSTICA BAYESIANA;232117|BIG DATA ANALYSIS|5|E|232091 - ANÁLISIS MULTIVARIANTE II",
  ],
  "investigacion-operativa": [
    "23144AO01|LENGUAJE|2|O;23144AO02|MÉTODOS DE GESTIÓN PERSONAL UNIVERSITARIA|2|O;23144AO03|FÍSICA GENERAL|5|O;23144AO04|CÁLCULO I|5|O;23144AO05|MATEMÁTICA BÁSICA|5|O;23144AO06|CURSO DE ESPECIALIDAD BÁSICA: INTRODUCCIÓN A LA INVESTIGACIÓN OPERATIVA|5|O",
    "23144BO01|AMBIENTE Y DESARROLLO SOSTENIBLE|3|O;23144BO02|CÁLCULO II|4|O|23144AO04 - CÁLCULO I;23144BO03|INTRODUCCIÓN A LA ESTADÍSTICA|4|O;23144BO04|FUNDAMENTOS DE INVESTIGACIÓN CIENTÍFICA|3|O;23144BO05|INGLÉS TÉCNICO|2|O;23144BO06|CURSO DE ESPECIALIDAD BÁSICA: INTRODUCCIÓN A LA PROGRAMACIÓN|4|O;23144BO07|CURSO DE ESPECIALIDAD: MATEMÁTICA FINANCIERA|4|O",
    "23144CO01|CÁLCULO III|5|O|23144BO02 - CÁLCULO II;23144CO02|ÁLGEBRA LINEAL|6|O|23144AO05 - MATEMÁTICA BÁSICA;23144CO03|ESTADÍSTICA DESCRIPTIVA|5|O|23144BO03 - INTRODUCCIÓN A LA ESTADÍSTICA;23144CO04|CONTABILIDAD|3|O;23144CO05|MODELOS DETERMINÍSTICOS EN INVESTIGACIÓN OPERATIVA I|5|O|23144AO06 - INTRODUCCIÓN A LA INVESTIGACIÓN OPERATIVA,23144AO04 - CÁLCULO I",
    "23144DO01|PROGRAMACIÓN DE COMPUTADORAS|5|O|23144CO05 - MODELOS DETERMINÍSTICOS EN IO I;23144DO02|CÁLCULO DE PROBABILIDADES|5|O|23144BO02 - CÁLCULO II,23144CO03 - ESTADÍSTICA DESCRIPTIVA;23144DO03|ECONOMÍA Y FINANZAS|4|O|23144CO04 - CONTABILIDAD,23144BO01 - AMBIENTE Y DESARROLLO SOSTENIBLE;23144DO04|ECUACIONES DIFERENCIALES ORDINARIAS|4|O|23144CO01 - CÁLCULO III,23144CO02 - ÁLGEBRA LINEAL;23144DO05|PROGRAMACIÓN LINEAL|6|O|23144CO02 - ÁLGEBRA LINEAL",
    "23144EO01|TEORÍA, ANÁLISIS Y DISEÑO DE SISTEMAS|5|O|23144CO05 - MODELOS DETERMINÍSTICOS EN IO I;23144EO02|MODELOS DETERMINÍSTICOS EN INVESTIGACIÓN OPERATIVA II|5|O|23144CO05 - MODELOS DETERMINÍSTICOS EN IO I,23144DO05 - PROGRAMACIÓN LINEAL;23144EO03|COSTOS Y PRESUPUESTOS|3|O|23144DO03 - ECONOMÍA Y FINANZAS;23144EO04|MÉTODOS NUMÉRICOS|6|O|23144BO02 - CÁLCULO II,23144DO01 - PROGRAMACIÓN DE COMPUTADORAS,23144CO02 - ÁLGEBRA LINEAL;23144EO05|INFERENCIA ESTADÍSTICA|5|O|23144DO02 - CÁLCULO DE PROBABILIDADES",
    "23144FO01|MODELOS PROBABILÍSTICOS EN INVESTIGACIÓN OPERATIVA|6|O|23144CO05 - MODELOS DETERMINÍSTICOS EN IO I,23144DO02 - CÁLCULO DE PROBABILIDADES;23144FO02|TEORÍA DE DECISIONES|5|O|23144EO05 - INFERENCIA ESTADÍSTICA;23144FO03|GESTIÓN DE SISTEMAS ORGANIZACIONALES|4|O|23144EO01 - TEORÍA, ANÁLISIS Y DISEÑO DE SISTEMAS;23144FO04|MODELOS ECONOMÉTRICOS|5|O|23144EO05 - INFERENCIA ESTADÍSTICA,23144EO03 - COSTOS Y PRESUPUESTOS;23144FO05|BASE DE DATOS|3|O|23144DO01 - PROGRAMACIÓN DE COMPUTADORAS",
    "23144GO01|PROCESOS ESTOCÁSTICOS|6|O|23144DO02 - CÁLCULO DE PROBABILIDADES,23144DO04 - ECUACIONES DIFERENCIALES ORDINARIAS;23144GO02|TEORÍA DE GRAFOS Y PROGRAMACIÓN ENTERA|6|O|23144DO05 - PROGRAMACIÓN LINEAL;23144GO03|FORMULACIÓN Y GESTIÓN DE PROYECTOS|3|O|23144EO03 - COSTOS Y PRESUPUESTOS,23144FO03 - GESTIÓN DE SISTEMAS ORGANIZACIONALES;23144GO04|SEMINARIO DE INVESTIGACIÓN I|3|O|23144EO02 - MODELOS DETERMINÍSTICOS EN IO II;23144GO05|MINERÍA DE DATOS|3|O|23144FO05 - BASE DE DATOS;23144ZE06|LOGÍSTICA Y CADENA DE SUMINISTRO|3|E|23144CO05 - MODELOS DETERMINÍSTICOS EN IO I;23144ZE04|MODELOS DE TRANSPORTE|3|E|23144EO02 - MODELOS DETERMINÍSTICOS EN IO II",
    "23144HO01|HEURÍSTICAS Y METAHEURÍSTICAS|6|O|23144GO02 - TEORÍA DE GRAFOS Y PROGRAMACIÓN ENTERA,23144FO05 - BASE DE DATOS;23144HO02|SIMULACIÓN DE SISTEMAS|6|O|23144GO01 - PROCESOS ESTOCÁSTICOS,23144EO05 - INFERENCIA ESTADÍSTICA,23144FO01 - MODELOS PROBABILÍSTICOS EN IO;23144HO03|PROGRAMACIÓN NO LINEAL Y DINÁMICA|6|O|23144EO04 - MÉTODOS NUMÉRICOS,23144CO01 - CÁLCULO III,23144DO05 - PROGRAMACIÓN LINEAL;23144HO04|SEMINARIO DE INVESTIGACIÓN II|3|O|23144GO04 - SEMINARIO DE INVESTIGACIÓN I;23144HO05|PROGRAMACIÓN EN DISPOSITIVOS MÓVILES ORIENTADOS A LA IO|3|O|23144GO05 - MINERÍA DE DATOS;23144ZE01|GESTIÓN DE LA CALIDAD|3|E|23144FO03 - GESTIÓN DE SISTEMAS ORGANIZACIONALES;23144ZE07|MODELOS PARA LAS FINANZAS|3|E|23144EO03 - COSTOS Y PRESUPUESTOS",
    "23144IO01|SEMINARIO DE TESIS DE INVESTIGACIÓN OPERATIVA|6|O|23144FO02 - TEORÍA DE DECISIONES,23144HO01 - HEURÍSTICAS Y METAHEURÍSTICAS,23144HO03 - PROGRAMACIÓN NO LINEAL,23144HO02 - SIMULACIÓN DE SISTEMAS,23144HO04 - SEMINARIO DE INVESTIGACIÓN II;23144IO02|ESTUDIO DE CASOS DE INVESTIGACIÓN OPERATIVA|3|O|23144HO03 - PROGRAMACIÓN NO LINEAL,23144HO01 - HEURÍSTICAS Y METAHEURÍSTICAS,23144FO02 - TEORÍA DE DECISIONES;23144IO03|SERIES CRONOLÓGICAS|4|O|23144FO04 - MODELOS ECONOMÉTRICOS;23144IO04|INTELIGENCIA ARTIFICIAL|5|O|23144HO01 - HEURÍSTICAS Y METAHEURÍSTICAS,23144GO05 - MINERÍA DE DATOS;23144ZE02|INDICADORES DE GESTIÓN|3|E|23144ZE01 - GESTIÓN DE LA CALIDAD;23144ZE03|TÉCNICAS DE MEJORAMIENTO DE LA CALIDAD|3|E|23144ZE01 - GESTIÓN DE LA CALIDAD;23144ZE05|REDES DE OPTIMIZACIÓN|3|E|23144HO01 - HEURÍSTICAS Y METAHEURÍSTICAS;23144ZE08|ANÁLISIS DE RIESGOS FINANCIEROS|3|E|23144ZE07 - MODELOS PARA LAS FINANZAS",
    "23144JO01|ANALÍTICA DE NEGOCIOS|5|O|23144HO02 - SIMULACIÓN DE SISTEMAS,23144IO04 - INTELIGENCIA ARTIFICIAL;23144JO02|TRABAJO DE INVESTIGACIÓN|6|O|23144IO01 - SEMINARIO DE TESIS DE INVESTIGACIÓN OPERATIVA;23144JO03|PRÁCTICA PRE-PROFESIONAL|3|O|23144GO03 - FORMULACIÓN Y GESTIÓN DE PROYECTOS;23144ZE09|GESTIÓN DE PROYECTOS FINANCIEROS|3|E|23144ZE08 - ANÁLISIS DE RIESGOS FINANCIEROS",
  ],
};

const MALLA_FCM_INICIAL: CursoMalla[] = (Object.entries(MALLA_POR_CICLO) as [CarreraId, string[]][]).flatMap(
  ([carrera_id, ciclos]) =>
    ciclos.flatMap((bloqueCiclo, idxCiclo) =>
      bloqueCiclo.split(";").map((item, idxCurso) => {
        const [codigo, nombre_curso, creditos, tipo_curso, prereqStr] = item.split("|");
        return {
          id: `${PREFIJO_CARRERA[carrera_id]}-${idxCiclo + 1}0${idxCurso + 1}`,
          carrera_id,
          ciclo: idxCiclo + 1,
          codigo,
          nombre_curso,
          creditos: Number(creditos),
          tipo_curso: (tipo_curso as "O" | "E") || "O",
          prerequisitos: prereqStr ? prereqStr.split(",") : [],
        };
      })
    )
);

export const MALLA_INICIAL: CursoMalla[] = [
  ...MALLA_FCM_INICIAL,
  ...MALLAS_INGENIERIA_UNMSM,
  ...MALLAS_INGENIERIA_BATCH2_UNMSM,
  ...MALLAS_SALUD_HUMANIDADES_UNMSM,
  ...MALLAS_LETRAS_FARMACIA_UNMSM,
  ...MALLAS_QUIMICA_ADMIN_EDUC_ODONTO_UNMSM,
  ...MALLAS_CIENCIAS_ECONOMIA_MARKETING_UNMSM,
  ...MALLAS_CONTABLES_SOCIALES_PSICOLOGIA_UNMSM,
];

export const NOTICIAS_INICIALES: Noticia[] = [
  {
    id: "not-pronabec-2026",
    titulo: "DS Nº 017-2026-MINEDU que modifica el Reglamento de la Ley Nº 29837 (Ley del PRONABEC)",
    categoria: "Comunicado Oficial • PRONABEC",
    resumen:
      "Se informa a los estudiantes beneficiarios y postulantes de la Facultad sobre las disposiciones complementarias actualizadas para la permanencia y renovación de becas de pregrado.",
    contenido:
      "## DS Nº 017-2026-MINEDU: Modificaciones al Reglamento de la Ley Nº 29837\nEl Ministerio de Educación publica el Decreto Supremo que actualiza las disposiciones complementarias aplicables a las becas de pregrado otorgadas por el **PRONABEC** (Beca 18, Beca Permanencia y Beca Continuidad) para estudiantes de universidades públicas licenciadas.\n\n> Se informa a la comunidad universitaria de la Facultad de Ciencias Matemáticas sobre los nuevos plazos y procedimientos administrativos vigentes.\n\n### Puntos Clave para Estudiantes FCM\n- **Acreditación Académica:** Se simplifica el envío de fichas de matrícula y constancias de notas oficiales emitidas a través del SUM.\n- **Plazos de Renovación:** Validación semestral asistida con la Unidad de Bienestar Estudiantil de la FCM.\n- **Atención Presencial y Virtual:** Asesoría personalizada en el Pabellón FCM (Anexo 1418).\n\nPara revisar el texto íntegro del Decreto Supremo y realizar consultas directas con el equipo de Bienestar, consulta el enlace oficial de PRONABEC o escribe a bienestar.fcm@unmsm.edu.pe",
    imagen_url: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1000&q=80",
    fecha_publicacion: "2026-10-28",
    destacado: true,
    en_carrusel_principal: true,
    color_fondo: "#4d0713",
    fecha_evento: "Semestre 2026-I / 2026-II",
    lugar: "Ciudad Universitaria UNMSM - Bienestar FCM",
    modalidad: "Atención Presencial y Virtual",
    dirigido_a: "Estudiantes beneficiarios y postulantes a becas",
    enlace_inscripcion: "https://www.gob.pe/pronabec",
  },
  {
    id: "not-1",
    titulo: "Implementación Oficial del Plan de Estudios 2026 en Computación Científica, Matemática, Estadística e I.O.",
    categoria: "Académico • Plan 2026",
    resumen:
      "La Facultad de Ciencias Matemáticas publica las mallas curriculares completas de los 10 ciclos académicos con asignaturas actualizadas en IA, Computación Científica, Análisis Funcional y Optimización Estocástica.",
    contenido:
      "## Modernización Curricular Plan 2026\nLa Facultad de Ciencias Matemáticas de la **Universidad Nacional Mayor de San Marcos** pone a disposición de la comunidad estudiantil y docente las mallas curriculares oficiales correspondientes al **Plan de Estudios 2026** para sus cuatro Escuelas Profesionales.\n\n> Todos los sílabos, tablas de equivalencia y cronogramas de matrícula están sincronizados con el Sistema Único de Matrícula (SUM).\n\n### Ejes Estratégicos por Escuela\n- **Computación Científica:** Énfasis en Inteligencia Artificial, Aprendizaje Profundo, Visión Computacional y Computación Paralela en GPU.\n- **Investigación Operativa:** Optimización Entera Mixta, Logística Cuantitativa (VRP), Simulación Monte Carlo y Analítica Prescriptiva.\n- **Matemática:** Análisis Funcional, Ecuaciones Diferenciales Parciales, Geometría Riemanniana y Álgebra Conmutativa.\n- **Estadística:** Inferencia Bayesiana, Modelos Lineales Generalizados (GLM), Series de Tiempo y Statistical Learning.\n\n---\nPara revisar el detalle de asignaturas y descargar el tríptico oficial de cada carrera, visita la sección de Escuelas y Mallas del portal o consulta en https://sum.unmsm.edu.pe/alumnoWebSum/login",
    imagen_url: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80",
    fecha_publicacion: "2026-10-15",
    destacado: true,
    en_carrusel_principal: true,
    color_fondo: "#002855",
    fecha_evento: "Semestre Académico 2026-I / 2026-II",
    lugar: "Ciudad Universitaria UNMSM - Pabellón FCM",
    modalidad: "Presencial",
    dirigido_a: "Estudiantes de Pregrado de las 4 Escuelas Profesionales",
    enlace_inscripcion: "https://sum.unmsm.edu.pe/alumnoWebSum/login",
  },
  {
    id: "not-2",
    titulo: "Convocatoria Internacional: Pasantías de Investigación en Computación Científica y Matemática Aplicada 2026-2027",
    categoria: "Becas e Investigación",
    resumen:
      "Estudiantes del quinto y décimo superior de las 4 escuelas profesionales pueden postular a estancias de investigación y becas integrales de excelencia académica.",
    contenido:
      "## Programa de Movilidad Estudiantil e Investigación\nSe invita a los estudiantes destacados de **Computación Científica, Matemática, Estadística e Investigación Operativa** a participar en la convocatoria de pasantías internacionales de investigación 2026-2027.\n\n### Requisitos de Postulación\n1. Pertenecer al quinto o décimo superior de su Escuela Profesional.\n2. Haber culminado satisfactoriamente al menos el 6.º ciclo académico.\n3. Contar con carta de aval de un docente investigador de la FCM.\n\n> Las becas cubren pasajes aéreos, estipendio mensual de alojamiento y acceso a laboratorios de supercomputación en universidades asociadas de Europa, Brasil y Estados Unidos.",
    imagen_url: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80",
    fecha_publicacion: "2026-10-20",
    destacado: true,
    en_carrusel_principal: true,
    color_fondo: "#0f172a",
    fecha_evento: "Cierre de postulaciones: 30 de noviembre de 2026",
    lugar: "Vicedecanato de Investigación y Posgrado FCM",
    modalidad: "Híbrida (Evaluación virtual / Pasantía presencial)",
    dirigido_a: "Estudiantes de 6.º a 10.º ciclo (Quinto y Décimo Superior)",
    enlace_inscripcion: "https://tramiteonline.unmsm.edu.pe/sgdfd/mat/",
  },
  {
    id: "not-3",
    titulo: "Apertura del Clúster de Computación Científica y GPU para Proyectos de Fin de Carrera",
    categoria: "Infraestructura FCM",
    resumen:
      "Acceso habilitado mediante SECOMAT para alumnos de los ciclos 7 al 10 en simulaciones numéricas, entrenamiento de modelos de Deep Learning y optimización a gran escala.",
    contenido:
      "## Nuevo Clúster de Alto Rendimiento SECOMAT - FCM\nEl **Servicio de Cómputo e Informática de Matemáticas (SECOMAT)** anuncia la habilitación de nodos equipados con aceleradores GPU para apoyar el desarrollo de tesis y Proyectos de Final de Carrera.\n\n### Software y Entornos Preinstalados\n- Compiladores C++20, OpenMP, MPI y CUDA Toolkit para Computación Paralela.\n- Entornos Python con PyTorch, TensorFlow, JAX y Scikit-Learn.\n- Solvers académicos Gurobi, AMPL, Pyomo y RStudio Server.\n\nPara solicitar tu cuenta de acceso remoto vía SSH, comunícate con **secomat.fcm@unmsm.edu.pe** indicando tu código de matrícula y el nombre de tu asesor.",
    imagen_url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
    fecha_publicacion: "2026-10-25",
    destacado: true,
    en_carrusel_principal: true,
    color_fondo: "#064e3b",
    fecha_evento: "Habilitado de Lunes a Sábado (Acceso SSH 24/7)",
    lugar: "Laboratorios SECOMAT - 2.º Piso FCM",
    modalidad: "Presencial y Acceso Remoto SSH",
    dirigido_a: "Tesistas y estudiantes de los ciclos 7 al 10",
  },
];

export const MATERIALES_INICIALES: MaterialRepositorio[] = [
  { id: "mat-1", titulo: "Solucionario Examen Parcial POO II (C++20, Templates, STL y Smart Pointers)", tipo_archivo: "Examen", url_archivo: "https://github.com/unmsm-fcm/cs113-poo2-parcial", carrera_id: "computacion-cientifica", ciclo: 3, curso_id: "cc-301", docente: "Mg. Herminio Paucar Curasma", autor_alias: "Comité Académico CC", fecha_subida: "2026-10-14", estado: "aprobado" },
  { id: "mat-2", titulo: "Compendio de Estructuras Discretas I en LaTeX: Lógica, Inducción y Grafos", tipo_archivo: "Apunte", url_archivo: "https://drive.google.com/file/d/cs1d1-discretas-apuntes", carrera_id: "computacion-cientifica", ciclo: 3, curso_id: "cc-302", docente: "Mg. Rosa Medina Sandoval", autor_alias: "Admin FCM", fecha_subida: "2026-10-16", estado: "aprobado" },
  { id: "mat-3", titulo: "Problemas Resueltos de Análisis Real II (Medida de Lebesgue y Convergencia)", tipo_archivo: "PDF", url_archivo: "https://drive.google.com/file/d/mat312-analisis-real", carrera_id: "matematica", ciclo: 5, curso_id: "mat-502", docente: "Dr. Eugenio Cabanillas Lapa", autor_alias: "Seminario Análisis UNMSM", fecha_subida: "2026-10-18", estado: "aprobado" },
  { id: "mat-4", titulo: "Scripts en R y Python para Inferencia Estadística Paramétrica y Modelos Lineales", tipo_archivo: "Codigo", url_archivo: "https://github.com/unmsm-fcm/est318-modelos-lineales", carrera_id: "estadistica", ciclo: 6, curso_id: "est-601", docente: "Dra. María Calvo Gutiérrez", autor_alias: "Laboratorio Estadística", fecha_subida: "2026-10-19", estado: "aprobado" },
  { id: "mat-5", titulo: "Guía Práctica de Programación Entera y Ruteo de Vehículos con Gurobi / Pyomo", tipo_archivo: "Codigo", url_archivo: "https://github.com/unmsm-fcm/io305-entera", carrera_id: "investigacion-operativa", ciclo: 7, curso_id: "io-702", docente: "Dr. Víctor Soto Cáceres", autor_alias: "Círculo IO San Marcos", fecha_subida: "2026-10-21", estado: "aprobado" },
];

export const IMAGENES_STORAGE_INICIALES: ImagenStorage[] = [
  { id: "img-mathub-logo", nombre_archivo: "mathub-logo-oficial.svg", categoria: "Logo Institucional", url_publica: "/mathub-logo.svg", tamano_kb: "4 KB", fecha_subida: "2026-12-23" },
  { id: "img-1", nombre_archivo: "estudiantes-computacion-cientifica.jpg", categoria: "Foto Facultad", url_publica: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80", tamano_kb: "340 KB", fecha_subida: "2026-10-15" },
  { id: "img-2", nombre_archivo: "cluster-computacion-cientifica.jpg", categoria: "Banner Noticia", url_publica: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80", tamano_kb: "412 KB", fecha_subida: "2026-10-24" },
];


export const ORGULLO_INICIAL: OrgulloItem[] = [
  {
    id: "org-ibro-2026",
    titulo: "Translational Neuroscience School — IBRO 2026",
    subtitulo_categoria: "SELECCIONADO POR IBRO 2026",
    estudiante: "Estudiante Destacado",
    universidad: "Universidad Nacional Mayor de San Marcos",
    carrera_id: "computacion-cientifica",
    carrera_nombre: "Computación Científica",
    descripcion:
      "Estudiante universitario seleccionado con beca completa para participar en la Escuela Internacional de Neurociencia Traslacional de la International Brain Research Organization (IBRO).",
    foto_url: "/orgullo/card1.png",
    tipo_tarjeta: "afiche",
    enlace_nota: "https://ibro.org",
    anio: "2026",
    destacado: true,
  },
  {
    id: "org-alumno-ibro",
    titulo: "Representante Universitario en Neurociencias Computacionales",
    subtitulo_categoria: "EXCELENCIA ACADÉMICA",
    estudiante: "Diego Quispe Huamán",
    universidad: "Universidad Nacional Mayor de San Marcos",
    carrera_id: "computacion-cientifica",
    carrera_nombre: "Computación Científica",
    descripcion:
      "Reconocimiento al mérito académico y de investigación por el desarrollo de algoritmos de procesamiento de señales neuronales y modelos de aprendizaje profundo para el diagnóstico temprano.",
    foto_url: "/orgullo/card2.png",
    tipo_tarjeta: "estudiante",
    enlace_nota: "",
    anio: "2026",
    destacado: true,
  },
  {
    id: "org-hackathon-2026",
    titulo: "3er Puesto Nacional: I Hackatón de Educación Financiera 2026",
    subtitulo_categoria: "PODIO HACKATHON NACIONAL",
    estudiante: "Delegación Universitaria Multidisciplinaria",
    universidad: "Universidad Nacional Mayor de San Marcos",
    carrera_id: "investigacion-operativa",
    carrera_nombre: "Investigación Operativa y Matemática",
    descripcion:
      "Estudiantes universitarios alcanzaron el podio nacional compitiendo contra más de 40 universidades, implementando soluciones de optimización de carteras de inversión y modelos estocásticos en tiempo real.",
    foto_url: "/orgullo/card3.png",
    tipo_tarjeta: "delegacion",
    enlace_nota: "",
    anio: "2026",
    destacado: true,
  },
  {
    id: "org-pronabec-2026",
    titulo: "Comunidad de Becarios de Excelencia PRONABEC 2026",
    subtitulo_categoria: "BECA PRONABEC EXCELENCIA",
    estudiante: "Estudiantes Becarios del Perú",
    universidad: "Universidades del Perú",
    carrera_id: "general",
    carrera_nombre: "Excelencia Académica Universitaria",
    descripcion:
      "Estudiantes universitarios de ciencias exactas, ingeniería y tecnología acreditados con Beca Permanencia y Beca Continuidad por su alto desempeño y rendimiento académico.",
    foto_url: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    tipo_tarjeta: "delegacion",
    enlace_nota: "https://www.gob.pe/pronabec",
    anio: "2026",
    destacado: true,
  },
];

export const TICKETS_INICIALES: TicketSoporte[] = [
  { id: "tck-1", nombre: "Carlos Mendoza Quispe", email: "carlos.mendoza@unmsm.edu.pe", asunto: "Consulta sobre convalidación al Plan de Estudios 2026 (Computación Científica)", mensaje: "Solicito información sobre la tabla de equivalencias automáticas en el SUM para los cursos de tercer ciclo del Plan 2026 de Computación Científica.", fecha: "2026-10-27 10:15", estado_atencion: "pendiente" },
];

const TEMA_CARRERA_BASE: Record<string, TemaCarreraConfig> = {
  "computacion-cientifica": TEMAS_POR_COLOR.blue,
  "investigacion-operativa": TEMAS_POR_COLOR.emerald,
  matematica: TEMAS_POR_COLOR.red,
  estadistica: TEMAS_POR_COLOR.orange,
};

for (const esc of OTRAS_CARRERAS_UNMSM) {
  TEMA_CARRERA_BASE[esc.id] = obtenerTemaPorColor(esc.color_tema);
}

export const CARRERAS_INICIALES: Carrera[] = [
  ...CARRERAS_FCM_INICIALES.map((c) => ({
    ...c,
    area_id: c.area_id || "area-b",
    facultad_id: c.facultad_id || "fac-ciencias-matematicas",
  })),
  ...OTRAS_CARRERAS_UNMSM,
];

export function obtenerTemaCarrera(
  carreraId: string,
  carreraObj?: Partial<Carrera>
): TemaCarreraConfig {
  if (carreraObj?.color_tema) {
    return obtenerTemaPorColor(carreraObj.color_tema);
  }
  if (TEMA_CARRERA_BASE[carreraId]) {
    return TEMA_CARRERA_BASE[carreraId];
  }
  return TEMAS_POR_COLOR.blue;
}

// Proxy seguro: nunca devuelve undefined incluso para carreras nuevas creadas en /admin
export const TEMA_CARRERA: Record<string, TemaCarreraConfig> = new Proxy(
  TEMA_CARRERA_BASE,
  {
    get(target, prop) {
      if (typeof prop === "string") {
        return target[prop] || TEMAS_POR_COLOR.blue;
      }
      return TEMAS_POR_COLOR.blue;
    },
  }
);
