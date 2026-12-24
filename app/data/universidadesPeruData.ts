import type {
  Carrera,
  OfertaUniversidadCarrera,
  UniversidadPeru,
} from "@/app/types/portal";

export const UNIVERSIDADES_PERU: UniversidadPeru[] = [
  {
    id: "unmsm",
    sigla: "UNMSM",
    nombre: "Universidad Nacional Mayor de San Marcos",
    tipo: "Pública",
    ciudad: "Lima",
    sitio_web: "https://www.unmsm.edu.pe",
    url_carreras: "https://www.unmsm.edu.pe",
    color_hex: "#8B1515",
    enfoque_resumen:
      "Decana de América con amplia cobertura en ciencias básicas, salud, ingenierías, economía, humanidades y ciencias sociales.",
    modalidades: "Presencial",
    campus: "Ciudad Universitaria (Lima) y sedes",
    licenciada_sunedu: true,
  },
  {
    id: "pucp",
    sigla: "PUCP",
    nombre: "Pontificia Universidad Católica del Perú",
    tipo: "Privada",
    ciudad: "Lima",
    sitio_web: "https://www.pucp.edu.pe",
    url_carreras: "https://admision.pucp.edu.pe/",
    color_hex: "#003366",
    enfoque_resumen:
      "Sólida base en estudios generales (Ciencias o Letras) con énfasis en investigación interdisciplinaria, ingeniería, derecho y ciencias sociales.",
    modalidades: "Presencial",
    campus: "Campus San Miguel (Lima)",
    licenciada_sunedu: true,
  },
  {
    id: "ulima",
    sigla: "ULima",
    nombre: "Universidad de Lima",
    tipo: "Privada",
    ciudad: "Lima",
    sitio_web: "https://www.ulima.edu.pe",
    url_carreras: "https://www.ulima.edu.pe/pregrado/carreras",
    color_hex: "#EA580C",
    enfoque_resumen:
      "Orientación empresarial, tecnológica y de comunicación con laboratorios especializados, alta empleabilidad e intercambio internacional.",
    modalidades: "Presencial",
    campus: "Campus Monterrico (Surco, Lima)",
    licenciada_sunedu: true,
  },
  {
    id: "uni",
    sigla: "UNI",
    nombre: "Universidad Nacional de Ingeniería",
    tipo: "Pública",
    ciudad: "Lima",
    sitio_web: "https://www.uni.edu.pe",
    url_carreras: "https://www.uni.edu.pe",
    color_hex: "#991B1B",
    enfoque_resumen:
      "Referente nacional en ingeniería, arquitectura y ciencias puras con rigurosa formación matemática, física y técnica.",
    modalidades: "Presencial",
    campus: "Campus Rímac (Lima)",
    licenciada_sunedu: true,
  },
  {
    id: "upch",
    sigla: "UPCH",
    nombre: "Universidad Peruana Cayetano Heredia",
    tipo: "Privada",
    ciudad: "Lima",
    sitio_web: "https://cayetano.edu.pe",
    url_carreras: "https://cayetano.edu.pe",
    color_hex: "#7F1D1D",
    enfoque_resumen:
      "Líder en ciencias de la salud, investigación biomédica, biología, química e ingeniería biomédica en el Perú.",
    modalidades: "Presencial",
    campus: "SMP y Miraflores (Lima)",
    licenciada_sunedu: true,
  },
  {
    id: "up",
    sigla: "UP",
    nombre: "Universidad del Pacífico",
    tipo: "Privada",
    ciudad: "Lima",
    sitio_web: "https://www.up.edu.pe",
    url_carreras: "https://www.up.edu.pe",
    color_hex: "#0F766E",
    enfoque_resumen:
      "Especializada en economía, finanzas, negocios, administración, derecho e ingeniería orientada a la gestión y analítica de datos.",
    modalidades: "Presencial",
    campus: "Campus Jesús María (Lima)",
    licenciada_sunedu: true,
  },
  {
    id: "upc",
    sigla: "UPC",
    nombre: "Universidad Peruana de Ciencias Aplicadas",
    tipo: "Privada",
    ciudad: "Lima",
    sitio_web: "https://www.upc.edu.pe",
    url_carreras: "https://www.upc.edu.pe/carreras/",
    color_hex: "#DC2626",
    enfoque_resumen:
      "Modelo académico por competencias con más de 55 carreras de pregrado en negocios, ingeniería, salud, comunicaciones y diseño.",
    modalidades: "Presencial, Semipresencial y A distancia",
    campus: "Monterrico, San Isidro, San Miguel y Villa (Lima)",
    licenciada_sunedu: true,
  },
  {
    id: "utec",
    sigla: "UTEC",
    nombre: "Universidad de Ingeniería y Tecnología",
    tipo: "Privada",
    ciudad: "Lima",
    sitio_web: "https://www.utec.edu.pe",
    url_carreras: "https://www.utec.edu.pe/carreras",
    color_hex: "#0284C7",
    enfoque_resumen:
      "Enfoque intensivo en STEM, innovación tecnológica, proyectos prácticos de ingeniería, computación, ciencia de datos y física.",
    modalidades: "Presencial",
    campus: "Campus Barranco (Lima)",
    licenciada_sunedu: true,
  },
  {
    id: "unalm",
    sigla: "UNALM",
    nombre: "Universidad Nacional Agraria La Molina",
    tipo: "Pública",
    ciudad: "Lima",
    sitio_web: "https://www.lamolina.edu.pe",
    url_carreras: "https://www.lamolina.edu.pe",
    color_hex: "#15803D",
    enfoque_resumen:
      "Referente público en ciencias agrarias, biología, medio ambiente, industrias alimentarias, economía y estadística informática.",
    modalidades: "Presencial",
    campus: "Campus La Molina (Lima)",
    licenciada_sunedu: true,
  },
  {
    id: "usil",
    sigla: "USIL",
    nombre: "Universidad San Ignacio de Loyola",
    tipo: "Privada",
    ciudad: "Lima",
    sitio_web: "https://usil.edu.pe",
    url_carreras: "https://usil.edu.pe",
    color_hex: "#1D4ED8",
    enfoque_resumen:
      "Formación con orientación global, emprendimiento, negocios, ingeniería, inteligencia artificial y ciencias de la salud.",
    modalidades: "Presencial, Semipresencial y A distancia",
    campus: "La Molina y Lima Norte",
    licenciada_sunedu: true,
  },
  {
    id: "unsa",
    sigla: "UNSA",
    nombre: "Universidad Nacional de San Agustín",
    tipo: "Pública",
    ciudad: "Arequipa",
    sitio_web: "https://www.unsa.edu.pe",
    url_carreras: "https://admision.unsa.edu.pe",
    color_hex: "#6B21A8",
    enfoque_resumen:
      "Principal universidad pública del sur del Perú, con escuelas consolidadas en ingenierías, biomédicas, ciencias formales y sociales.",
    modalidades: "Presencial",
    campus: "Arequipa (Ingenierías, Biomédicas y Sociales)",
    licenciada_sunedu: true,
  },
  {
    id: "unt",
    sigla: "UNT",
    nombre: "Universidad Nacional de Trujillo",
    tipo: "Pública",
    ciudad: "Trujillo",
    sitio_web: "https://www.unitru.edu.pe",
    url_carreras: "https://www.unitru.edu.pe",
    color_hex: "#0369A1",
    enfoque_resumen:
      "Histórica universidad pública del norte del Perú con 45 carreras en salud, ciencias básicas, ingeniería, economía y humanidades.",
    modalidades: "Presencial",
    campus: "Trujillo y filiales en La Libertad",
    licenciada_sunedu: true,
  },
  {
    id: "ucv",
    sigla: "UCV",
    nombre: "Universidad César Vallejo",
    tipo: "Privada",
    ciudad: "Trujillo / Nacional",
    sitio_web: "https://www.ucv.edu.pe",
    url_carreras: "https://www.ucv.edu.pe/",
    color_hex: "#C8102E",
    enfoque_resumen:
      "Red universitaria con presencia nacional y modalidades presencial, semipresencial (UCV Flex) y a distancia (SUBE), enfocada en empleabilidad, emprendimiento e investigación aplicada.",
    modalidades: "Presencial, Semipresencial y A distancia",
    campus: "Trujillo, Lima Norte/Este/Sur, Callao, Piura, Chiclayo, Chimbote, Huaraz, Tarapoto y Moyobamba",
    licenciada_sunedu: true,
  },
  {
    id: "utp",
    sigla: "UTP",
    nombre: "Universidad Tecnológica del Perú",
    tipo: "Privada",
    ciudad: "Lima / Nacional",
    sitio_web: "https://www.utp.edu.pe",
    url_carreras: "https://www.utp.edu.pe/",
    color_hex: "#B91C1C",
    enfoque_resumen:
      "Parte del Grupo Intercorp; ofrece certificaciones progresivas desde los primeros ciclos, inglés integrado, laboratorios especializados y programas de empleabilidad en 14+ ciudades.",
    modalidades: "Presencial, Semipresencial y 100% Virtual",
    campus: "Lima Centro/Norte/Este/Sur, Arequipa, Chiclayo, Trujillo, Piura, Huancayo, Ica, Chimbote y más",
    licenciada_sunedu: true,
  },
  {
    id: "upn",
    sigla: "UPN",
    nombre: "Universidad Privada del Norte",
    tipo: "Privada",
    ciudad: "Trujillo / Lima",
    sitio_web: "https://www.upn.edu.pe",
    url_carreras: "https://www.upn.edu.pe/carreras",
    color_hex: "#D97706",
    enfoque_resumen:
      "Formación práctica con convenios internacionales, dobles títulos y modalidades regular, Working Adult (gente que trabaja) y a distancia en campus de Lima, Trujillo y Cajamarca.",
    modalidades: "Presencial, Semipresencial (WA) y A distancia",
    campus: "Lima (Breña, Comas, Los Olivos, Chorrillos, SJL), Trujillo y Cajamarca",
    licenciada_sunedu: true,
  },
  {
    id: "usmp",
    sigla: "USMP",
    nombre: "Universidad de San Martín de Porres",
    tipo: "Privada",
    ciudad: "Lima",
    sitio_web: "https://usmp.edu.pe",
    url_carreras: "https://admision.usmp.edu.pe/",
    color_hex: "#7F1D1D",
    enfoque_resumen:
      "Universidad privada tradicional con fuerte prestigio en medicina, derecho, comunicaciones, turismo, ingeniería y negocios, incluyendo opciones semipresenciales y a distancia.",
    modalidades: "Presencial, Semipresencial y A distancia",
    campus: "Santa Anita, La Molina, San Isidro, Surquillo (Lima) y filiales Norte/Sur",
    licenciada_sunedu: true,
  },
  {
    id: "urp",
    sigla: "URP",
    nombre: "Universidad Ricardo Palma",
    tipo: "Privada",
    ciudad: "Lima",
    sitio_web: "https://www.urp.edu.pe",
    url_carreras: "https://www.urp.edu.pe/",
    color_hex: "#166534",
    enfoque_resumen:
      "Reconocida por su facultad de arquitectura, medicina humana, biología, psicología, traducción e interpretación e ingenierías con sólida tradición académica en Santiago de Surco.",
    modalidades: "Presencial",
    campus: "Campus Santiago de Surco (Lima)",
    licenciada_sunedu: true,
  },
  {
    id: "uc",
    sigla: "U. Continental",
    nombre: "Universidad Continental",
    tipo: "Privada",
    ciudad: "Huancayo / Lima",
    sitio_web: "https://ucontinental.edu.pe",
    url_carreras: "https://ucontinental.edu.pe/",
    color_hex: "#6D28D9",
    enfoque_resumen:
      "Modelo educativo flexible orientado a innovación, impacto social y emprendimiento con presencia multisede en la sierra, costa y modalidad a distancia.",
    modalidades: "Presencial, Semipresencial y A distancia",
    campus: "Huancayo, Lima, Arequipa, Cusco, Ica y Ayacucho",
    licenciada_sunedu: true,
  },
  {
    id: "esan",
    sigla: "ESAN",
    nombre: "Universidad ESAN",
    tipo: "Privada",
    ciudad: "Lima",
    sitio_web: "https://www.ue.edu.pe",
    url_carreras: "https://www.ue.edu.pe/",
    color_hex: "#991B1B",
    enfoque_resumen:
      "Especializada en ciencias empresariales, economía, derecho corporativo, psicología e ingeniería (incluyendo IA y Ciencia de Datos) con fuerte enfoque internacional.",
    modalidades: "Presencial y Semipresencial",
    campus: "Campus Monterrico (Santiago de Surco, Lima)",
    licenciada_sunedu: true,
  },
  {
    id: "unfv",
    sigla: "UNFV",
    nombre: "Universidad Nacional Federico Villarreal",
    tipo: "Pública",
    ciudad: "Lima",
    sitio_web: "https://www.unfv.edu.pe",
    url_carreras: "https://www.unfv.edu.pe/",
    color_hex: "#EA580C",
    enfoque_resumen:
      "Histórica universidad pública de Lima con 60 carreras profesionales en ciencias de la salud, ingenierías, economía, administración, derecho, educación y ciencias formales.",
    modalidades: "Presencial",
    campus: "Sedes en Centro de Lima, Jesús María, Pueblo Libre y El Agustino",
    licenciada_sunedu: true,
  },
  {
    id: "unac",
    sigla: "UNAC",
    nombre: "Universidad Nacional del Callao",
    tipo: "Pública",
    ciudad: "Callao",
    sitio_web: "https://unac.edu.pe",
    url_carreras: "https://admision.unac.edu.pe/",
    color_hex: "#0369A1",
    enfoque_resumen:
      "Universidad pública licenciada referente en ingenierías industrial, sistemas, eléctrica, electrónica, química, pesquera, ambiental y ciencias naturales en el primer puerto.",
    modalidades: "Presencial",
    campus: "Ciudad Universitaria (Bellavista, Callao) y sede Cañete",
    licenciada_sunedu: true,
  },
  {
    id: "unsaac",
    sigla: "UNSAAC",
    nombre: "Universidad Nacional de San Antonio Abad del Cusco",
    tipo: "Pública",
    ciudad: "Cusco",
    sitio_web: "https://www.unsaac.edu.pe",
    url_carreras: "https://admision.unsaac.edu.pe/",
    color_hex: "#92400E",
    enfoque_resumen:
      "Histórica universidad pública del sur andino con sólida oferta en ingenierías, ciencias básicas, salud, ciencias empresariales, turismo, derecho, arqueología y educación.",
    modalidades: "Presencial",
    campus: "Ciudad Universitaria de Perayoc (Cusco) y filiales regionales",
    licenciada_sunedu: true,
  },
];

const UNIV_BY_ID: Record<string, UniversidadPeru> = Object.fromEntries(
  UNIVERSIDADES_PERU.map((u) => [u.id, u])
);

interface EntryOverride {
  univ: string;
  prog?: string;
  unidad?: string;
  nota?: string;
  enfoque?: string;
  url?: string;
}

/**
 * Mapeo verificado por carrera (id de MATHUB -> universidades peruanas reales
 * que ofrecen esa carrera o su programa equivalente más cercano).
 * No se inventan mallas curriculares ni precios externos.
 */
const OFERTAS_EXTERNAS_POR_CARRERA: Record<string, EntryOverride[]> = {
  // === ÁREA B: CIENCIAS BÁSICAS / MATEMÁTICAS / COMPUTACIÓN ===
  "computacion-cientifica": [
    {
      univ: "uni",
      prog: "Ciencia de la Computación",
      unidad: "Facultad de Ciencias",
      nota: "Programa afín / equivalente",
      enfoque:
        "Fuerte base en matemáticas puras, algoritmos, computación numérica y teoría de la computación en la Facultad de Ciencias.",
    },
    {
      univ: "pucp",
      prog: "Ingeniería Informática",
      unidad: "Facultad de Ciencias e Ingeniería",
      nota: "Programa afín",
      enfoque:
        "Diseño de software, algoritmos, inteligencia artificial y sistemas distribuidos con estudios generales previos en ciencias.",
    },
    {
      univ: "utec",
      prog: "Ciencia de la Computación",
      nota: "Programa afín / equivalente",
      enfoque:
        "Orientada a algoritmos, machine learning, sistemas escalables e investigación aplicada en computación.",
    },
    {
      univ: "upc",
      prog: "Ciencias de la Computación",
      unidad: "Facultad de Ingeniería",
      nota: "Programa afín",
      enfoque:
        "Enfoque en estructuras de datos, inteligencia artificial, ciberseguridad y desarrollo de software de alto rendimiento.",
    },
    {
      univ: "unsa",
      prog: "Ciencia de la Computación",
      unidad: "Facultad de Ingeniería de Producción y Servicios",
      nota: "Programa afín / equivalente",
      enfoque:
        "Tradición reconocida en algoritmos, computación gráfica, visión por computadora e investigación científica.",
    },
    {
      univ: "unt",
      prog: "Ingeniería Informática",
      unidad: "Facultad de Ciencias Físicas y Matemáticas",
      nota: "Programa afín",
      enfoque:
        "Base matemática y estadística sólida orientada al desarrollo de software, redes y sistemas inteligentes.",
    },
    {
      univ: "uc",
      prog: "Ciencia de la Computación",
      unidad: "Facultad de Ingeniería",
      nota: "Programa afín / equivalente",
      enfoque: "Formación en algoritmos, desarrollo de software, inteligencia artificial e ingeniería de sistemas.",
    },
    {
      univ: "usmp",
      prog: "Ingeniería en Ciencias de Datos",
      unidad: "Facultad de Ingeniería y Arquitectura",
      nota: "Programa afín (Semipresencial)",
      enfoque: "Analítica avanzada, aprendizaje automático, modelado estadístico y manejo masivo de datos.",
    },
    {
      univ: "esan",
      prog: "Ingeniería en Inteligencia Artificial",
      unidad: "Facultad de Ingeniería",
      nota: "Programa afín",
      enfoque: "Diseño de soluciones con inteligencia artificial, analítica avanzada y computación aplicada.",
    },
    {
      univ: "unfv",
      prog: "Ingeniería Informática",
      unidad: "Facultad de Ingeniería Electrónica e Informática",
      nota: "Programa afín",
      enfoque: "Formación pública en computación, desarrollo de software, redes y sistemas inteligentes.",
    },
  ],
  matematica: [
    {
      univ: "pucp",
      prog: "Matemáticas",
      unidad: "Facultad de Ciencias e Ingeniería",
      enfoque:
        "Formación en álgebra, análisis, geometría, topología y matemática aplicada con sólida investigación en la Sección Matemáticas.",
    },
    {
      univ: "uni",
      prog: "Matemáticas",
      unidad: "Facultad de Ciencias",
      enfoque:
        "Énfasis en análisis matemático, ecuaciones diferenciales, optimización y modelado científico-tecnológico.",
    },
    {
      univ: "unsa",
      prog: "Matemática",
      unidad: "Facultad de Ciencias Naturales y Formales",
      enfoque:
        "Formación rigurosa en matemática pura y aplicada para docencia universitaria, modelamiento e industria.",
    },
    {
      univ: "unt",
      prog: "Matemática",
      unidad: "Facultad de Ciencias Físicas y Matemáticas",
      enfoque:
        "Preparación teórica y aplicada en análisis, ecuaciones diferenciales y modelado numérico en el norte del país.",
    },
    {
      univ: "unfv",
      prog: "Matemática",
      unidad: "Facultad de Ciencias Naturales y Matemática",
      enfoque: "Formación pública en matemática pura y aplicada para investigación científica, docencia e industria.",
    },
    {
      univ: "unac",
      prog: "Matemática",
      unidad: "Facultad de Ciencias Naturales y Matemática",
      enfoque: "Álgebra, análisis matemático, ecuaciones diferenciales y modelamiento numérico.",
    },
    {
      univ: "unsaac",
      prog: "Matemática",
      unidad: "Área A: Ingeniería y Ciencias Básicas",
      enfoque: "Base sólida en análisis, álgebra, geometría y matemática aplicada en el sur del Perú.",
    },
  ],
  estadistica: [
    {
      univ: "pucp",
      prog: "Estadística",
      unidad: "Facultad de Ciencias e Ingeniería",
      enfoque:
        "Inferencia estadística, muestreo, modelos lineales y analítica de datos aplicados a ciencias sociales, industria e investigación.",
    },
    {
      univ: "uni",
      prog: "Ingeniería Estadística",
      unidad: "Facultad de Ingeniería Económica, Estadística y Ciencias Sociales",
      nota: "Programa afín / equivalente",
      enfoque:
        "Combina teoría estadística avanzada con ingeniería de datos, econometría y optimización cuantitativa.",
    },
    {
      univ: "unalm",
      prog: "Estadística Informática",
      nota: "Programa afín / equivalente",
      enfoque:
        "Integración sólida de estadística aplicada, ciencia de datos y computación orientada a investigación científica e industria.",
    },
    {
      univ: "utec",
      prog: "Ciencia de Datos e Inteligencia Artificial",
      nota: "Programa afín",
      enfoque:
        "Enfoque moderno en estadística computacional, aprendizaje automático y análisis masivo de datos.",
    },
    {
      univ: "usil",
      prog: "Ciencia de Datos e Inteligencia Artificial",
      unidad: "Facultad de Ingeniería e Inteligencia Artificial",
      nota: "Programa afín",
      enfoque:
        "Orientada a analítica predictiva, modelado estadístico y aplicaciones empresariales de IA.",
    },
    {
      univ: "unt",
      prog: "Estadística",
      unidad: "Facultad de Ciencias Físicas y Matemáticas",
      enfoque:
        "Formación en probabilidad, inferencia, bioestadística y métodos cuantitativos para el sector público y privado.",
    },
    {
      univ: "unfv",
      prog: "Estadística",
      unidad: "Facultad de Ciencias Naturales y Matemática",
      enfoque: "Probabilidad, inferencia estadística, muestreo y analítica cuantitativa aplicada.",
    },
    {
      univ: "esan",
      prog: "Ingeniería en Ciencia de Datos",
      unidad: "Facultad de Ingeniería",
      nota: "Programa afín",
      enfoque: "Estadística computacional, analítica predictiva e inteligencia de negocios basada en datos.",
    },
  ],
  "investigacion-operativa": [
    {
      univ: "uni",
      prog: "Ingeniería Industrial",
      unidad: "Facultad de Ingeniería Industrial y Sistemas",
      nota: "Programa afín",
      enfoque:
        "Incluye fuerte base de optimización matemática, simulación de sistemas y gestión de operaciones.",
    },
    {
      univ: "pucp",
      prog: "Ingeniería Industrial",
      unidad: "Facultad de Ciencias e Ingeniería",
      nota: "Programa afín",
      enfoque:
        "Integra modelado cuantitativo, logística, cadena de suministro y toma de decisiones basada en datos.",
    },
    {
      univ: "ulima",
      prog: "Ingeniería Industrial",
      nota: "Programa afín",
      enfoque:
        "Enfoque en optimización de procesos productivos, analítica operativa y gestión empresarial.",
    },
    {
      univ: "utec",
      prog: "Business Analytics",
      nota: "Programa afín",
      enfoque:
        "Centrado en analítica prescriptiva, modelos cuantitativos y apoyo a decisiones estratégicas.",
    },
    {
      univ: "utp",
      prog: "Ingeniería Industrial",
      unidad: "Facultad de Ingeniería",
      nota: "Programa afín",
      enfoque: "Incluye optimización, simulación, planificación de operaciones y certificaciones progresivas.",
    },
    {
      univ: "ucv",
      prog: "Ingeniería Industrial",
      unidad: "Facultad de Ingeniería y Arquitectura",
      nota: "Programa afín",
      enfoque: "Gestión de procesos, investigación de operaciones y cadena de suministro.",
    },
    {
      univ: "upn",
      prog: "Ingeniería Industrial",
      unidad: "Facultad de Ingeniería",
      nota: "Programa afín",
      enfoque: "Optimización productiva, logística y mejora continua en entornos industriales.",
    },
    {
      univ: "esan",
      prog: "Ingeniería Industrial",
      unidad: "Facultad de Ingeniería",
      nota: "Programa afín",
      enfoque: "Enfoque cuantitativo en operaciones, cadena de suministro y gestión empresarial.",
    },
  ],
  "ciencias-biologicas": [
    {
      univ: "upch",
      prog: "Biología",
      enfoque:
        "Fuerte énfasis en biología molecular, genética, microbiología y biomedicina con laboratorios de alta investigación.",
    },
    {
      univ: "unalm",
      prog: "Biología",
      enfoque:
        "Tradición consolidada en ecología, botánica, zoología, conservación y biotecnología aplicada.",
    },
    {
      univ: "unsa",
      prog: "Biología",
      unidad: "Facultad de Ciencias Biológicas",
      enfoque:
        "Investigación en biodiversidad andina, ecología, biotecnología y recursos hidrobiológicos.",
    },
    {
      univ: "unt",
      prog: "Ciencias Biológicas",
      unidad: "Facultad de Ciencias Biológicas",
      enfoque:
        "Formación en biología general, ecología, genética y conservación del ecosistema costero y andino.",
    },
    {
      univ: "urp",
      prog: "Biología",
      unidad: "Facultad de Ciencias Biológicas",
      enfoque: "Formación en biología celular, molecular, ecología, biodiversidad y biotecnología.",
    },
    {
      univ: "unfv",
      prog: "Biología",
      unidad: "Facultad de Ciencias Naturales y Matemática",
      enfoque: "Estudio de ecosistemas, genética, microbiología y recursos hidrobiológicos.",
    },
    {
      univ: "unsaac",
      prog: "Biología",
      unidad: "Área B: Ciencias de la Salud y de la Vida",
      enfoque: "Investigación de biodiversidad andino-amazónica, genética y conservación ambiental.",
    },
  ],
  "genetica-y-biotecnologia": [
    {
      univ: "upch",
      prog: "Biología",
      nota: "Mención / línea afín",
      enfoque:
        "Investigación reconocida en genética humana, biología molecular y biotecnología de la salud.",
    },
    {
      univ: "unalm",
      prog: "Biología",
      nota: "Línea afín",
      enfoque:
        "Líneas de biotecnología vegetal, mejoramiento genético y biología molecular.",
    },
  ],
  "microbiologia-y-parasitologia": [
    {
      univ: "unt",
      prog: "Microbiología y Parasitología",
      unidad: "Facultad de Ciencias Biológicas",
      enfoque:
        "Especialidad enfocada en bacteriología, virología, parasitología clínica y microbiología industrial.",
    },
    {
      univ: "upch",
      prog: "Biología",
      nota: "Línea afín en biomedicina",
      enfoque:
        "Amplia trayectoria en enfermedades infecciosas, parasitología y microbiología médica.",
    },
  ],
  fisica: [
    {
      univ: "pucp",
      prog: "Física",
      unidad: "Facultad de Ciencias e Ingeniería",
      enfoque:
        "Física teórica y experimental con líneas en óptica, física de materiales, partículas y energías renovables.",
    },
    {
      univ: "uni",
      prog: "Física",
      unidad: "Facultad de Ciencias",
      enfoque:
        "Sólida formación fundamental en mecánica, electromagnetismo, física cuántica y física aplicada.",
    },
    {
      univ: "utec",
      prog: "Física",
      enfoque:
        "Orientada a física experimental, computacional y tecnologías emergentes como fotónica y ciencia de materiales.",
    },
    {
      univ: "unsa",
      prog: "Física",
      unidad: "Facultad de Ciencias Naturales y Formales",
      enfoque:
        "Estudio de la física básica y aplicada con líneas en energías renovables y física médica/ambiental.",
    },
    {
      univ: "unt",
      prog: "Física",
      unidad: "Facultad de Ciencias Físicas y Matemáticas",
      enfoque:
        "Formación científica en física experimental, estado sólido y física computacional.",
    },
    {
      univ: "unfv",
      prog: "Física",
      unidad: "Facultad de Ciencias Naturales y Matemática",
      enfoque: "Física clásica, cuántica, nuclear, estado sólido y física experimental.",
    },
    {
      univ: "unac",
      prog: "Física",
      unidad: "Facultad de Ciencias Naturales y Matemática",
      enfoque: "Formación teórica y experimental en física moderna, instrumentación y energías.",
    },
    {
      univ: "unsaac",
      prog: "Física",
      unidad: "Área A: Ingeniería y Ciencias Básicas",
      enfoque: "Física teórica y aplicada con investigación en óptica, materiales y ciencias de la tierra.",
    },
  ],
  quimica: [
    {
      univ: "pucp",
      prog: "Química",
      unidad: "Facultad de Ciencias e Ingeniería",
      enfoque:
        "Investigación en química analítica, orgánica, inorgánica, fisicoquímica y ciencia de materiales.",
    },
    {
      univ: "uni",
      prog: "Química",
      unidad: "Facultad de Ciencias",
      enfoque:
        "Base rigurosa en química pura y aplicada orientada a la industria, laboratorio e investigación científica.",
    },
    {
      univ: "upch",
      prog: "Química",
      enfoque:
        "Vinculada fuertemente a bioquímica, química farmacéutica y desarrollo de moléculas de interés en salud.",
    },
    {
      univ: "unsa",
      prog: "Química",
      unidad: "Facultad de Ciencias Naturales y Formales",
      enfoque:
        "Análisis químico instrumental, control de calidad y aplicaciones ambientales e industriales.",
    },
    {
      univ: "unfv",
      prog: "Química",
      unidad: "Facultad de Ciencias Naturales y Matemática",
      enfoque: "Química analítica, orgánica, inorgánica y fisicoquímica para laboratorios e industria.",
    },
    {
      univ: "unsaac",
      prog: "Química",
      unidad: "Área A: Ingeniería y Ciencias Básicas",
      enfoque: "Análisis químico, química de productos naturales y control de procesos industriales.",
    },
  ],
  "ingenieria-quimica": [
    {
      univ: "pucp",
      prog: "Ingeniería Química",
      unidad: "Facultad de Ciencias e Ingeniería",
      enfoque:
        "Diseño de procesos químicos sostenibles, energía, polímeros y operaciones unitarias.",
    },
    {
      univ: "uni",
      prog: "Ingeniería Química",
      unidad: "Facultad de Ingeniería Química y Textil",
      enfoque:
        "Tradición industrial en plantas químicas, termodinámica, petroquímica y control de procesos.",
    },
    {
      univ: "utec",
      prog: "Ingeniería Química",
      enfoque:
        "Enfoque moderno en procesos sostenibles, economía circular y simulación industrial.",
    },
    {
      univ: "unsa",
      prog: "Ingeniería Química",
      unidad: "Facultad de Ingeniería de Procesos",
      enfoque:
        "Procesos industriales, metalurgia química, alimentos y gestión ambiental.",
    },
    {
      univ: "unt",
      prog: "Ingeniería Química",
      unidad: "Facultad de Ingeniería Química",
      enfoque:
        "Operaciones unitarias, agroindustria, medio ambiente y procesos químicos del norte peruano.",
    },
    {
      univ: "utp",
      prog: "Ingeniería Química",
      unidad: "Facultad de Ingeniería",
      enfoque: "Diseño de procesos químicos, transferencia de masa y energía y control de planta.",
    },
    {
      univ: "unac",
      prog: "Ingeniería Química",
      unidad: "Facultad de Ingeniería Química",
      enfoque: "Tradición destacada en procesos industriales, petroquímica, polímeros y medio ambiente.",
    },
    {
      univ: "unsaac",
      prog: "Ingeniería Química",
      unidad: "Área A: Ingeniería y Ciencias Básicas",
      enfoque: "Procesamiento químico industrial, recursos naturales e ingeniería de procesos.",
    },
  ],
  "ingenieria-agroindustrial": [
    {
      univ: "unt",
      prog: "Ingeniería Agroindustrial",
      unidad: "Facultad de Ciencias Agropecuarias",
      enfoque:
        "Transformación y agregación de valor de productos agropecuarios con enfoque exportador.",
    },
    {
      univ: "usil",
      prog: "Ingeniería Agroindustrial y Negocios Internacionales",
      unidad: "Facultad de Ingeniería e Inteligencia Artificial",
      nota: "Programa afín",
      enfoque:
        "Integra procesos agroindustriales con comercio exterior y gestión de cadenas globales.",
    },
    {
      univ: "unalm",
      prog: "Industrias Alimentarias",
      nota: "Programa afín",
      enfoque:
        "Fuerte formación en tecnología, inocuidad y procesamiento industrial de alimentos.",
    },
    {
      univ: "ucv",
      prog: "Ingeniería Agroindustrial",
      unidad: "Facultad de Ingeniería y Arquitectura",
      nota: "Según campus",
      enfoque: "Transformación de recursos agropecuarios, inocuidad alimentaria y gestión de calidad.",
    },
    {
      univ: "utp",
      prog: "Ingeniería Agroindustrial",
      unidad: "Facultad de Ingeniería",
      enfoque: "Procesos agroindustriales, cadenas productivas y desarrollo de alimentos.",
    },
    {
      univ: "upn",
      prog: "Ingeniería Agroindustrial",
      unidad: "Facultad de Ingeniería",
      enfoque: "Innovación en industria alimentaria, control de calidad y agronegocios.",
    },
    {
      univ: "unfv",
      prog: "Ingeniería Agroindustrial",
      unidad: "Facultad de Ingeniería Industrial y de Sistemas",
      enfoque: "Transformación de materias primas, bioprocesos y gestión de planta agroindustrial.",
    },
    {
      univ: "unsaac",
      prog: "Ingeniería Agroindustrial",
      unidad: "Sede Sicuani",
      enfoque: "Valor agregado a cultivos andinos y desarrollo agroindustrial regional.",
    },
  ],
  "ingenieria-mecanica-de-fluidos": [
    {
      univ: "uni",
      prog: "Ingeniería Mecánica",
      unidad: "Facultad de Ingeniería Mecánica",
      nota: "Programa afín",
      enfoque:
        "Incluye sólida línea de termofluidos, hidráulica, energía y diseño de turbomáquinas.",
    },
    {
      univ: "pucp",
      prog: "Ingeniería Mecánica",
      unidad: "Facultad de Ciencias e Ingeniería",
      nota: "Programa afín",
      enfoque:
        "Formación en fluidodinámica, transferencia de calor y sistemas energéticos.",
    },
    {
      univ: "utec",
      prog: "Ingeniería Mecánica",
      nota: "Programa afín",
      enfoque:
        "Enfoque en simulación CFD, energía y diseño mecánico moderno.",
    },
    {
      univ: "utp",
      prog: "Ingeniería Mecánica",
      unidad: "Facultad de Ingeniería",
      nota: "Programa afín",
      enfoque: "Termodinámica, mecánica de fluidos, diseño mecánico y mantenimiento industrial.",
    },
    {
      univ: "unac",
      prog: "Ingeniería Mecánica",
      unidad: "Facultad de Ingeniería Mecánica y de Energía",
      nota: "Programa afín",
      enfoque: "Diseño mecánico, sistemas térmicos, turbomáquinas y fluidos industriales.",
    },
    {
      univ: "uc",
      prog: "Ingeniería Mecánica",
      unidad: "Facultad de Ingeniería",
      nota: "Programa afín",
      enfoque: "Ingeniería térmica, fluidos, diseño CAD/CAE y manufactura.",
    },
    {
      univ: "unsaac",
      prog: "Ingeniería Mecánica",
      unidad: "Área A: Ingeniería y Ciencias Básicas",
      nota: "Programa afín",
      enfoque: "Energía, sistemas mecánicos, hidráulica y mantenimiento de maquinaria pesada.",
    },
  ],

  // === ÁREA A: CIENCIAS DE LA SALUD ===
  "medicina-humana": [
    {
      univ: "upch",
      prog: "Medicina",
      enfoque:
        "Reconocida por su excelencia en investigación clínica y biomédica, rotaciones hospitalarias y formación científica.",
    },
    {
      univ: "upc",
      prog: "Medicina",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque:
        "Modelo basado en simulación clínica, competencias médicas modernas e internacionalización.",
    },
    {
      univ: "usil",
      prog: "Medicina",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque:
        "Enfoque integral en medicina humana con énfasis en salud global y tecnología médica.",
    },
    {
      univ: "unsa",
      prog: "Medicina",
      unidad: "Facultad de Medicina",
      enfoque:
        "Referente público del sur peruano en formación médico-quirúrgica y servicio hospitalario.",
    },
    {
      univ: "unt",
      prog: "Medicina",
      unidad: "Facultad de Medicina",
      enfoque:
        "Sólida trayectoria clínica y salud comunitaria en la macro región norte.",
    },
    {
      univ: "ucv",
      prog: "Medicina Humana",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Formación médica con simulación clínica, rotaciones hospitalarias e investigación en salud.",
    },
    {
      univ: "utp",
      prog: "Medicina",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Ciencias médicas integradas con tecnología clínica y prácticas progresivas.",
    },
    {
      univ: "upn",
      prog: "Medicina Humana",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Formación centrada en atención integral, simulación médica y salud pública.",
    },
    {
      univ: "usmp",
      prog: "Medicina Humana",
      unidad: "Facultad de Medicina Humana",
      enfoque: "Reconocida trayectoria en formación médica, especialidades clínicas y convenios hospitalarios.",
    },
    {
      univ: "urp",
      prog: "Medicina Humana",
      unidad: "Facultad de Medicina Humana",
      enfoque: "Sólida formación biomédica, clínica y quirúrgica con rotaciones en hospitales de Lima.",
    },
    {
      univ: "uc",
      prog: "Medicina Humana",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Formación médica humanista con laboratorios de simulación y proyección comunitaria.",
    },
    {
      univ: "unfv",
      prog: "Medicina Humana",
      unidad: "Facultad de Medicina Hipólito Unanue",
      enfoque: "Prestigiosa escuela pública médica con amplia red de sedes hospitalarias en Lima.",
    },
    {
      univ: "unsaac",
      prog: "Medicina Humana",
      unidad: "Área B: Ciencias de la Salud y de la Vida",
      enfoque: "Referente público en formación médica y salud pública en la región sur andina.",
    },
  ],
  enfermeria: [
    {
      univ: "upch",
      prog: "Enfermería",
      enfoque:
        "Cuidado clínico especializado, salud comunitaria y sólida práctica hospitalaria e investigación.",
    },
    {
      univ: "upc",
      prog: "Enfermería",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque:
        "Entrenamiento práctico con simulación clínica y gestión del cuidado de la salud.",
    },
    {
      univ: "unsa",
      prog: "Enfermería",
      unidad: "Facultad de Enfermería",
      enfoque:
        "Formación humanística, clínica y preventiva para establecimientos de salud públicos y privados.",
    },
    {
      univ: "unt",
      prog: "Enfermería",
      unidad: "Facultad de Enfermería",
      enfoque:
        "Atención integral del paciente, gestión hospitalaria y salud pública.",
    },
    {
      univ: "ucv",
      prog: "Enfermería",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Cuidado integral del paciente, gestión de servicios de salud y salud comunitaria.",
    },
    {
      univ: "utp",
      prog: "Enfermería",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Formación clínica y comunitaria apoyada en laboratorios de simulación.",
    },
    {
      univ: "upn",
      prog: "Enfermería",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Cuidado humanizado, bioseguridad y prácticas clínicas desde ciclos intermedios.",
    },
    {
      univ: "usmp",
      prog: "Enfermería",
      unidad: "Facultad de Obstetricia y Enfermería",
      enfoque: "Tradición clínica, gestión hospitalaria y atención preventiva promocional.",
    },
    {
      univ: "uc",
      prog: "Enfermería",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Atención integral en salud con prácticas en entornos clínicos y comunitarios.",
    },
    {
      univ: "unfv",
      prog: "Enfermería",
      unidad: "Facultad de Medicina Hipólito Unanue",
      enfoque: "Formación pública en cuidado clínico, hospitalario y salud pública.",
    },
    {
      univ: "unac",
      prog: "Enfermería",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Enfermería clínico-quirúrgica, materno infantil y comunitaria en Callao.",
    },
    {
      univ: "unsaac",
      prog: "Enfermería",
      unidad: "Área B: Ciencias de la Salud y de la Vida",
      enfoque: "Atención clínica y salud pública intercultural en la región Cusco.",
    },
  ],
  obstetricia: [
    {
      univ: "upch",
      prog: "Obstetricia",
      enfoque:
        "Enfoque científico en salud sexual y reproductiva, atención materno-perinatal e investigación.",
    },
    {
      univ: "ucv",
      prog: "Obstetricia",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Salud sexual y reproductiva, control prenatal y atención materno perinatal.",
    },
    {
      univ: "utp",
      prog: "Obstetricia",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Atención integral en salud materna, neonatal y planificación familiar.",
    },
    {
      univ: "upn",
      prog: "Obstetricia",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Cuidado materno perinatal y promoción de la salud sexual y reproductiva.",
    },
    {
      univ: "usmp",
      prog: "Obstetricia",
      unidad: "Facultad de Obstetricia y Enfermería",
      enfoque: "Amplia experiencia clínica en gineco-obstetricia y salud materna.",
    },
    {
      univ: "unfv",
      prog: "Obstetricia",
      unidad: "Facultad de Medicina Hipólito Unanue",
      enfoque: "Escuela pública enfocada en atención obstétrica integral y salud pública.",
    },
    {
      univ: "unsaac",
      prog: "Obstetricia",
      unidad: "Filial Andahuaylas",
      enfoque: "Atención materno infantil y salud reproductiva intercultural.",
    },
  ],
  "tecnologia-medica": [
    {
      univ: "upch",
      prog: "Laboratorio Clínico / Radiología / Terapia Física",
      nota: "Especialidades independientes",
      enfoque:
        "Ofrece carreras independientes en Laboratorio Clínico, Radiología, Terapia Física, Ocupacional y de Lenguaje.",
    },
    {
      univ: "upc",
      prog: "Terapia Física",
      unidad: "Facultad de Ciencias de la Salud",
      nota: "Área específica",
      enfoque:
        "Orientada a rehabilitación física, biomecánica y atención clínica moderna.",
    },
    {
      univ: "ucv",
      prog: "Tecnología Médica",
      unidad: "Facultad de Ciencias de la Salud",
      nota: "Según campus",
      enfoque: "Especialidades de diagnóstico clínico y rehabilitación según sede disponible.",
    },
    {
      univ: "utp",
      prog: "Tecnología Médica",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Terapia Física y Rehabilitación, y Laboratorio Clínico y Anatomía Patológica.",
    },
    {
      univ: "upn",
      prog: "Laboratorio Clínico / Terapia Física",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Programas especializados en diagnóstico de laboratorio y rehabilitación física.",
    },
    {
      univ: "uc",
      prog: "Tecnología Médica",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Terapia Física y Rehabilitación, Laboratorio Clínico y Radiología.",
    },
    {
      univ: "unfv",
      prog: "Tecnología Médica",
      unidad: "Facultad de Tecnología Médica",
      enfoque: "Cinco especialidades: Laboratorio, Terapia Física, Lenguaje, Radiología y Optometría.",
    },
  ],
  nutricion: [
    {
      univ: "upch",
      prog: "Nutrición",
      enfoque:
        "Base científica en nutrición clínica, bioquímica y salud pública con enfoque de investigación.",
    },
    {
      univ: "upc",
      prog: "Nutrición",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque:
        "Enfoque en nutrición clínica, deportiva y gestión de servicios de alimentación.",
    },
    {
      univ: "usil",
      prog: "Nutrición y Dietética",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque:
        "Vinculada a ciencias del deporte, gastronomía saludable y nutrición clínica.",
    },
    {
      univ: "unsa",
      prog: "Ciencias de la Nutrición",
      unidad: "Facultad de Ciencias Biológicas",
      enfoque:
        "Formación pública en nutrición humana, dietoterapia y seguridad alimentaria.",
    },
    {
      univ: "ucv",
      prog: "Nutrición",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Nutrición clínica, deportiva, comunitaria y gestión de servicios de alimentación.",
    },
    {
      univ: "utp",
      prog: "Nutrición y Dietética",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Evaluación nutricional, dietoterapia y promoción de estilos de vida saludables.",
    },
    {
      univ: "upn",
      prog: "Nutrición y Dietética",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Nutrición humana, salud pública e industria alimentaria.",
    },
    {
      univ: "uc",
      prog: "Nutrición y Dietética",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Intervención nutricional clínica, deportiva y poblacional.",
    },
    {
      univ: "unfv",
      prog: "Nutrición",
      unidad: "Facultad de Medicina Hipólito Unanue",
      enfoque: "Formación pública en nutrición clínica, comunitaria y seguridad alimentaria.",
    },
  ],
  "farmacia-y-bioquimica": [
    {
      univ: "upch",
      prog: "Farmacia y Bioquímica",
      enfoque:
        "Investigación en fármacos, análisis bioquímicos, toxicología y atención farmacéutica.",
    },
    {
      univ: "unt",
      prog: "Farmacia y Bioquímica",
      unidad: "Facultad de Farmacia y Bioquímica",
      enfoque:
        "Industria farmacéutica, análisis clínicos y control de calidad de medicamentos.",
    },
    {
      univ: "utp",
      prog: "Farmacia y Bioquímica",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Ciencias farmacéuticas, control de calidad, farmacología y análisis bioquímico.",
    },
    {
      univ: "upn",
      prog: "Farmacia y Bioquímica",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Desarrollo farmacéutico, farmacia clínica y regulación sanitaria.",
    },
    {
      univ: "uc",
      prog: "Farmacia y Bioquímica",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Farmacología, química farmacéutica y gestión de establecimientos farmacéuticos.",
    },
    {
      univ: "unsaac",
      prog: "Farmacia y Bioquímica",
      unidad: "Área B: Ciencias de la Salud y de la Vida",
      enfoque: "Control de medicamentos, toxicología y análisis clínico bioquímico.",
    },
  ],
  "ciencia-de-los-alimentos": [
    {
      univ: "unalm",
      prog: "Industrias Alimentarias",
      nota: "Programa afín",
      enfoque:
        "Química, microbiología, inocuidad y tecnología de conservación e industrialización de alimentos.",
    },
    {
      univ: "usil",
      prog: "Ingeniería en Industrias Alimentarias",
      unidad: "Facultad de Ingeniería e Inteligencia Artificial",
      nota: "Programa afín",
      enfoque:
        "Desarrollo de productos alimenticios innovadores y estándares de calidad global.",
    },
    {
      univ: "unsa",
      prog: "Ingeniería de Industrias Alimentarias",
      unidad: "Facultad de Ingeniería de Procesos",
      nota: "Programa afín",
      enfoque:
        "Procesamiento, control sanitario y valor agregado para cadenas alimentarias regionales.",
    },
    {
      univ: "unac",
      prog: "Ingeniería de Alimentos",
      unidad: "Facultad de Ingeniería Pesquera y de Alimentos",
      nota: "Programa afín",
      enfoque: "Procesamiento, conservación e inocuidad alimentaria en la industria.",
    },
    {
      univ: "unfv",
      prog: "Ingeniería Alimentaria",
      unidad: "Facultad de Oceanografía, Pesquería y Ciencias Alimentarias",
      nota: "Programa afín",
      enfoque: "Tecnología de alimentos, control de calidad y desarrollo de nuevos productos.",
    },
  ],
  toxicologia: [
    {
      univ: "upch",
      prog: "Farmacia y Bioquímica",
      nota: "Línea afín",
      enfoque:
        "Incluye formación especializada en análisis químico-biológico y toxicología aplicada.",
    },
  ],
  odontologia: [
    {
      univ: "upch",
      prog: "Estomatología",
      nota: "Denominación equivalente",
      enfoque:
        "Alta especialización clínica, odontología digital e investigación en salud bucal.",
    },
    {
      univ: "upc",
      prog: "Odontología",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque:
        "Clínicas odontológicas con tecnología digital y formación orientada a la práctica.",
    },
    {
      univ: "unt",
      prog: "Estomatología",
      unidad: "Facultad de Estomatología",
      nota: "Denominación equivalente",
      enfoque:
        "Formación clínica y de salud pública bucal con amplia práctica supervisada.",
    },
    {
      univ: "ucv",
      prog: "Estomatología / Odontología",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Atención odontológica integral, rehabilitación oral y prevención estomatológica.",
    },
    {
      univ: "utp",
      prog: "Odontología",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Clínica odontológica moderna, biomateriales e imagenología dental.",
    },
    {
      univ: "usmp",
      prog: "Odontología",
      unidad: "Facultad de Odontología",
      enfoque: "Prestigiosa clínica odontológica docente y formación en especialidades.",
    },
    {
      univ: "uc",
      prog: "Odontología",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Salud bucal integral con prácticas clínicas desde etapas tempranas.",
    },
    {
      univ: "unfv",
      prog: "Odontología",
      unidad: "Facultad de Odontología",
      enfoque: "Formación pública integral en diagnóstico, cirugía y rehabilitación bucal.",
    },
    {
      univ: "unsaac",
      prog: "Odontología",
      unidad: "Área B: Ciencias de la Salud y de la Vida",
      enfoque: "Odontología preventiva, restauradora y comunitaria en Cusco.",
    },
  ],
  "medicina-veterinaria": [
    {
      univ: "upch",
      prog: "Medicina Veterinaria y Zootecnia",
      enfoque:
        "Enfoque en salud animal, epidemiología, medicina de fauna y producción zootécnica.",
    },
    {
      univ: "upc",
      prog: "Veterinaria",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque:
        "Medicina clínica veterinaria moderna y bienestar animal.",
    },
    {
      univ: "utp",
      prog: "Medicina Veterinaria",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Salud animal, clínica de pequeños y grandes animales y salud pública veterinaria.",
    },
    {
      univ: "urp",
      prog: "Medicina Veterinaria",
      unidad: "Facultad de Ciencias Biológicas",
      enfoque: "Medicina veterinaria clínica, producción pecuaria, sanidad y bienestar animal.",
    },
    {
      univ: "unsaac",
      prog: "Medicina Veterinaria",
      unidad: "Sedes Sicuani y Espinar",
      enfoque: "Sanidad animal, producción ganadera altoandina y salud pública.",
    },
  ],
  psicologia: [
    {
      univ: "pucp",
      prog: "Psicología",
      unidad: "Facultad de Psicología",
      enfoque:
        "Fuerte base de investigación con énfasis en psicología clínica, educacional, social y organizacional.",
    },
    {
      univ: "ulima",
      prog: "Psicología",
      enfoque:
        "Orientación aplicada en clínica, organizaciones y educación con laboratorios especializados.",
    },
    {
      univ: "upch",
      prog: "Psicología",
      enfoque:
        "Enfoque en neurociencias, psicología clínica y salud mental comunitaria.",
    },
    {
      univ: "upc",
      prog: "Psicología",
      unidad: "Facultad de Economía y Psicología",
      enfoque:
        "Modelo por competencias con especialización en áreas clínica, educativa y empresarial.",
    },
    {
      univ: "unsa",
      prog: "Psicología",
      unidad: "Facultad de Psicología, Relaciones Industriales y Ciencias de la Comunicación",
      enfoque:
        "Formación pública integral en evaluación psicológica, clínica y comunitaria.",
    },
    {
      univ: "ucv",
      prog: "Psicología",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Psicología clínica, educativa, organizacional y social con prácticas e internado.",
    },
    {
      univ: "utp",
      prog: "Psicología",
      unidad: "Facultad de Derecho y Ciencias Humanas",
      enfoque: "Evaluación psicológica, intervención clínica, organizacional y bienestar.",
    },
    {
      univ: "upn",
      prog: "Psicología",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Cámara Gesell, psicología clínica, organizacional y comunitaria.",
    },
    {
      univ: "usmp",
      prog: "Psicología",
      unidad: "Facultad de Ciencias de la Comunicación, Turismo y Psicología",
      enfoque: "Larga trayectoria en psicología clínica, educativa y organizacional.",
    },
    {
      univ: "urp",
      prog: "Psicología",
      unidad: "Facultad de Psicología",
      enfoque: "Sólida formación teórica y clínica con énfasis en investigación y psicoterapia.",
    },
    {
      univ: "uc",
      prog: "Psicología",
      unidad: "Facultad de Psicología",
      enfoque: "Disponible en modalidades presencial, semipresencial y a distancia.",
    },
    {
      univ: "esan",
      prog: "Psicología",
      unidad: "Facultad de Derecho y Ciencias Sociales",
      enfoque: "Psicología aplicada al desarrollo humano, clínica y organizaciones.",
    },
    {
      univ: "unfv",
      prog: "Psicología",
      unidad: "Facultad de Psicología",
      enfoque: "Formación pública en evaluación, diagnóstico e intervención psicológica.",
    },
    {
      univ: "unac",
      prog: "Psicología",
      unidad: "Facultad de Ciencias de la Salud",
      enfoque: "Carrera incorporada para formación en psicología clínica, educativa y social.",
    },
    {
      univ: "unsaac",
      prog: "Psicología",
      unidad: "Área D: Ciencias Sociales y Educación",
      enfoque: "Psicología clínica, social e intercultural en la región sur andina.",
    },
  ],
  "psicologia-organizacional": [
    {
      univ: "pucp",
      prog: "Psicología",
      unidad: "Facultad de Psicología",
      nota: "Mención / línea organizacional",
      enfoque:
        "Permite orientar la formación hacia comportamiento organizacional y gestión del talento.",
    },
    {
      univ: "ulima",
      prog: "Psicología",
      nota: "Línea organizacional",
      enfoque:
        "Fuerte vinculación empresarial para gestión humana, clima y desarrollo organizacional.",
    },
    {
      univ: "unsa",
      prog: "Relaciones Industriales",
      nota: "Programa afín",
      enfoque:
        "Gestión del talento humano, relaciones laborales y bienestar organizacional.",
    },
    {
      univ: "usmp",
      prog: "Gestión de Recursos Humanos",
      unidad: "Facultad de Ciencias Administrativas y RR.HH.",
      nota: "Programa afín",
      enfoque: "Desarrollo del talento, cultura organizacional y gestión de personas.",
    },
    {
      univ: "uc",
      prog: "Administración y Gestión del Talento Humano",
      unidad: "Facultad de Ciencias de la Empresa",
      nota: "Programa afín",
      enfoque: "Psicología del trabajo, liderazgo, clima laboral y selección.",
    },
    {
      univ: "upn",
      prog: "Psicología",
      unidad: "Facultad de Ciencias de la Salud",
      nota: "Línea organizacional",
      enfoque: "Mención y prácticas en gestión del talento humano y psicología laboral.",
    },
    {
      univ: "urp",
      prog: "Psicología",
      unidad: "Facultad de Psicología",
      nota: "Línea organizacional",
      enfoque: "Formación en psicología organizacional, conducta laboral y evaluación.",
    },
  ],

  // === ÁREA C: INGENIERÍA Y ARQUITECTURA ===
  "ingenieria-de-sistemas": [
    {
      univ: "ulima",
      prog: "Ingeniería de Sistemas",
      enfoque:
        "Transformación digital, analítica de datos, arquitectura TI, ciberseguridad y gestión empresarial.",
    },
    {
      univ: "uni",
      prog: "Ingeniería de Sistemas",
      unidad: "Facultad de Ingeniería Industrial y Sistemas",
      enfoque:
        "Base sistémica y cuantitativa sólida en arquitectura de software, redes, IA y optimización.",
    },
    {
      univ: "pucp",
      prog: "Ingeniería Informática",
      unidad: "Facultad de Ciencias e Ingeniería",
      nota: "Programa afín / equivalente",
      enfoque:
        "Desarrollo de software, inteligencia artificial, algoritmos y gestión de proyectos TI.",
    },
    {
      univ: "upc",
      prog: "Ingeniería de Sistemas",
      unidad: "Facultad de Ingeniería",
      enfoque:
        "Enfoque práctico en ingeniería de software, cloud, ciberseguridad y gestión de TI.",
    },
    {
      univ: "utec",
      prog: "Sistemas de Información",
      nota: "Programa afín / equivalente",
      enfoque:
        "Orientado a arquitecturas digitales, analítica de datos y soluciones tecnológicas escalables.",
    },
    {
      univ: "up",
      prog: "Ingeniería de la Información",
      nota: "Programa afín",
      enfoque:
        "Fuerte combinación de tecnologías de información, ciencia de datos y estrategia de negocios.",
    },
    {
      univ: "usil",
      prog: "Ingeniería de Sistemas de Información",
      unidad: "Facultad de Ingeniería e Inteligencia Artificial",
      enfoque:
        "Integración de sistemas empresariales, desarrollo web/móvil e inteligencia de negocios.",
    },
    {
      univ: "unsa",
      prog: "Ingeniería de Sistemas",
      unidad: "Facultad de Ingeniería de Producción y Servicios",
      enfoque:
        "Formación integral en desarrollo de software, infraestructura TI y gestión de sistemas.",
    },
    {
      univ: "unt",
      prog: "Ingeniería de Sistemas",
      unidad: "Facultad de Ingeniería",
      enfoque:
        "Gestión de tecnologías de información, desarrollo de software y sistemas organizacionales.",
    },
    {
      univ: "ucv",
      prog: "Ingeniería de Sistemas",
      unidad: "Facultad de Ingeniería y Arquitectura",
      enfoque: "Desarrollo de software, arquitectura de TI, redes y gestión de proyectos digitales.",
    },
    {
      univ: "utp",
      prog: "Ingeniería de Sistemas e Informática",
      unidad: "Facultad de Ingeniería",
      enfoque: "POO, inteligencia de negocios, servicios cloud, seguridad informática y certificaciones.",
    },
    {
      univ: "upn",
      prog: "Ingeniería de Sistemas Computacionales",
      unidad: "Facultad de Ingeniería",
      enfoque: "Desarrollo de sistemas, ciberseguridad, cloud y gestión de TI.",
    },
    {
      univ: "usmp",
      prog: "Ingeniería de Computación y Sistemas",
      unidad: "Facultad de Ingeniería y Arquitectura",
      enfoque: "Ciencias de la computación, ingeniería de software y tecnologías de información.",
    },
    {
      univ: "urp",
      prog: "Ingeniería Informática",
      unidad: "Facultad de Ingeniería",
      nota: "Programa afín",
      enfoque: "Desarrollo de software, bases de datos, redes e inteligencia artificial.",
    },
    {
      univ: "uc",
      prog: "Ingeniería de Sistemas e Informática",
      unidad: "Facultad de Ingeniería",
      enfoque: "Ingeniería de software, analítica de datos y transformación digital.",
    },
    {
      univ: "esan",
      prog: "Ingeniería de Sistemas",
      unidad: "Facultad de Ingeniería",
      enfoque: "Sistemas de información, transformación digital, base de datos y gestión empresarial.",
    },
    {
      univ: "unfv",
      prog: "Ingeniería de Sistemas",
      unidad: "Facultad de Ingeniería Industrial y de Sistemas",
      enfoque: "Sistemas empresariales, ingeniería de software y gestión estratégica de TI.",
    },
    {
      univ: "unac",
      prog: "Ingeniería de Sistemas",
      unidad: "Facultad de Ingeniería Industrial y de Sistemas",
      enfoque: "Desarrollo de sistemas, redes, investigación de operaciones y TI.",
    },
    {
      univ: "unsaac",
      prog: "Ingeniería Informática y de Sistemas",
      unidad: "Área A: Ingeniería y Ciencias Básicas",
      enfoque: "Computación, ingeniería de software y sistemas distribuidos en Cusco.",
    },
  ],
  "ingenieria-de-software": [
    {
      univ: "uni",
      prog: "Ingeniería de Software",
      unidad: "Facultad de Ingeniería Industrial y Sistemas",
      enfoque:
        "Ciclo de vida del software, arquitectura, calidad, seguridad y metodologías de desarrollo.",
    },
    {
      univ: "upc",
      prog: "Ingeniería de Software",
      unidad: "Facultad de Ingeniería",
      enfoque:
        "Desarrollo ágil, arquitectura de aplicaciones, DevOps y diseño de productos digitales.",
    },
    {
      univ: "usil",
      prog: "Ingeniería de Software",
      unidad: "Facultad de Ingeniería e Inteligencia Artificial",
      enfoque:
        "Construcción de software empresarial, nube y tecnologías basadas en IA.",
    },
    {
      univ: "pucp",
      prog: "Ingeniería Informática",
      unidad: "Facultad de Ciencias e Ingeniería",
      nota: "Programa afín",
      enfoque:
        "Sólida base en ingeniería de software, algoritmos y sistemas distribuidos.",
    },
    {
      univ: "ulima",
      prog: "Ingeniería de Sistemas",
      nota: "Programa afín",
      enfoque:
        "Permite especializarse en desarrollo de software, arquitectura cloud y productos digitales.",
    },
    {
      univ: "utec",
      prog: "Ciencia de la Computación",
      nota: "Programa afín",
      enfoque:
        "Enfoque profundo en programación, ingeniería de sistemas distribuidos e inteligencia artificial.",
    },
    {
      univ: "utp",
      prog: "Ingeniería de Software",
      unidad: "Facultad de Ingeniería",
      enfoque: "Algoritmos, calidad de software, bases de datos y desarrollo web integrado.",
    },
    {
      univ: "upn",
      prog: "Ingeniería de Software",
      unidad: "Facultad de Ingeniería",
      enfoque: "Arquitectura, testing, metodologías ágiles y desarrollo full-stack.",
    },
    {
      univ: "esan",
      prog: "Ingeniería de Software",
      unidad: "Facultad de Ingeniería",
      enfoque: "Ingeniería de software moderna orientada a productos digitales y nube.",
    },
    {
      univ: "urp",
      prog: "Ingeniería Informática",
      unidad: "Facultad de Ingeniería",
      nota: "Programa afín",
      enfoque: "Énfasis en arquitectura y construcción de software empresarial.",
    },
  ],
  "ciencia-de-la-computacion-fisi": [
    {
      univ: "uni",
      prog: "Ciencia de la Computación",
      unidad: "Facultad de Ciencias",
      enfoque:
        "Fundamentos matemáticos, algoritmos avanzados, gráficos, IA y computación paralela.",
    },
    {
      univ: "utec",
      prog: "Ciencia de la Computación",
      enfoque:
        "Alineada a estándares internacionales de CS con énfasis en IA, datos e investigación.",
    },
    {
      univ: "upc",
      prog: "Ciencias de la Computación",
      unidad: "Facultad de Ingeniería",
      enfoque:
        "Desarrollo algorítmico, inteligencia artificial, ciberseguridad y software de alto nivel.",
    },
    {
      univ: "unsa",
      prog: "Ciencia de la Computación",
      unidad: "Facultad de Ingeniería de Producción y Servicios",
      enfoque:
        "Referente nacional en formación estricta de Computer Science y producción científica.",
    },
    {
      univ: "pucp",
      prog: "Ingeniería Informática",
      unidad: "Facultad de Ciencias e Ingeniería",
      nota: "Programa afín",
      enfoque:
        "Líneas fuertes en algoritmos, IA, interacción humano-computador y software.",
    },
    {
      univ: "uc",
      prog: "Ciencia de la Computación",
      unidad: "Facultad de Ingeniería",
      enfoque: "Algoritmos, inteligencia artificial, computación en la nube y sistemas complejos.",
    },
    {
      univ: "esan",
      prog: "Ingeniería en Inteligencia Artificial",
      unidad: "Facultad de Ingeniería",
      nota: "Programa afín",
      enfoque: "Machine learning, visión computacional y sistemas inteligentes.",
    },
  ],
  "ingenieria-electronica": [
    {
      univ: "pucp",
      prog: "Ingeniería Electrónica",
      unidad: "Facultad de Ciencias e Ingeniería",
      enfoque:
        "Sistemas embebidos, automatización, control, microelectrónica y comunicaciones.",
    },
    {
      univ: "uni",
      prog: "Ingeniería Electrónica",
      unidad: "Facultad de Ingeniería Eléctrica y Electrónica",
      enfoque:
        "Fuerte formación en electrónica analógica/digital, instrumentación, control y robótica.",
    },
    {
      univ: "utec",
      prog: "Ingeniería Electrónica",
      enfoque:
        "IoT, hardware inteligente, procesamiento de señales y diseño electrónico práctico.",
    },
    {
      univ: "unsa",
      prog: "Ingeniería Electrónica",
      unidad: "Facultad de Ingeniería de Producción y Servicios",
      enfoque:
        "Automatización industrial, control electrónico y telecomunicaciones.",
    },
    {
      univ: "utp",
      prog: "Ingeniería Electrónica",
      unidad: "Facultad de Ingeniería",
      enfoque: "Automatización, control, telecomunicaciones, sistemas embebidos y robótica.",
    },
    {
      univ: "upn",
      prog: "Ingeniería Electrónica",
      unidad: "Facultad de Ingeniería",
      enfoque: "Instrumentación electrónica, control automático e IoT.",
    },
    {
      univ: "urp",
      prog: "Ingeniería Electrónica",
      unidad: "Facultad de Ingeniería",
      enfoque: "Diseño de circuitos, control automático, telecomunicaciones y mecatrónica.",
    },
    {
      univ: "unfv",
      prog: "Ingeniería Electrónica",
      unidad: "Facultad de Ingeniería Electrónica e Informática",
      enfoque: "Electrónica industrial, microcontroladores, señales y automatización.",
    },
    {
      univ: "unac",
      prog: "Ingeniería Electrónica",
      unidad: "Facultad de Ingeniería Eléctrica y Electrónica",
      enfoque: "Sistemas electrónicos, telecomunicaciones y control industrial.",
    },
    {
      univ: "unsaac",
      prog: "Ingeniería Electrónica",
      unidad: "Área A: Ingeniería y Ciencias Básicas",
      enfoque: "Instrumentación, energía solar, control y telecomunicaciones.",
    },
  ],
  "ingenieria-electrica": [
    {
      univ: "uni",
      prog: "Ingeniería Eléctrica",
      unidad: "Facultad de Ingeniería Eléctrica y Electrónica",
      enfoque:
        "Sistemas de potencia, generación, transmisión, distribución y energías renovables.",
    },
    {
      univ: "unsa",
      prog: "Ingeniería Eléctrica",
      unidad: "Facultad de Ingeniería de Producción y Servicios",
      enfoque:
        "Energía eléctrica, redes de distribución e instalaciones industriales en el sur peruano.",
    },
    {
      univ: "utp",
      prog: "Ingeniería Eléctrica y de Potencia",
      unidad: "Facultad de Ingeniería",
      enfoque: "Sistemas eléctricos de potencia, energías renovables y alta tensión.",
    },
    {
      univ: "uc",
      prog: "Ingeniería Eléctrica",
      unidad: "Facultad de Ingeniería",
      enfoque: "Redes eléctricas, subestaciones, eficiencia energética y automatización.",
    },
    {
      univ: "unac",
      prog: "Ingeniería Eléctrica",
      unidad: "Facultad de Ingeniería Eléctrica y Electrónica",
      enfoque: "Sistemas de potencia, máquinas eléctricas y distribución energética.",
    },
    {
      univ: "unsaac",
      prog: "Ingeniería Eléctrica",
      unidad: "Área A: Ingeniería y Ciencias Básicas",
      enfoque: "Generación hidroeléctrica, sistemas de potencia y energías limpias.",
    },
  ],
  "ingenieria-de-telecomunicaciones": [
    {
      univ: "pucp",
      prog: "Ingeniería de las Telecomunicaciones",
      unidad: "Facultad de Ciencias e Ingeniería",
      enfoque:
        "Redes de datos, comunicaciones inalámbricas, fibra óptica y seguridad de redes.",
    },
    {
      univ: "uni",
      prog: "Ingeniería de Telecomunicaciones",
      unidad: "Facultad de Ingeniería Eléctrica y Electrónica",
      enfoque:
        "Sistemas de radiocomunicación, redes avanzadas, señales y conectividad digital.",
    },
    {
      univ: "unsa",
      prog: "Ingeniería de Telecomunicaciones",
      unidad: "Facultad de Ingeniería de Producción y Servicios",
      enfoque:
        "Infraestructura de redes, telefonía, transmisión de datos y conectividad regional.",
    },
    {
      univ: "utp",
      prog: "Ingeniería de Telecomunicaciones",
      unidad: "Facultad de Ingeniería",
      enfoque: "Redes 5G, fibra óptica, ciberseguridad de redes y radiocomunicaciones.",
    },
    {
      univ: "unfv",
      prog: "Ingeniería de Telecomunicaciones",
      unidad: "Facultad de Ingeniería Electrónica e Informática",
      enfoque: "Redes convergentes, radiopropagación, telefonía IP y transmisión de datos.",
    },
  ],
  "ingenieria-biomedica": [
    {
      univ: "pucp",
      prog: "Ingeniería Biomédica",
      unidad: "Programa conjunto PUCP – UPCH",
      enfoque:
        "Programa interuniversitario de alta referencia que combina ingeniería (PUCP) y salud/investigación clínica (UPCH).",
    },
    {
      univ: "upch",
      prog: "Ingeniería Biomédica",
      unidad: "Programa conjunto UPCH – PUCP",
      enfoque:
        "Biomecánica, instrumentación médica, bioseñales e ingeniería clínica.",
    },
    {
      univ: "uni",
      prog: "Ingeniería Biomédica",
      unidad: "Facultad de Ingeniería Eléctrica y Electrónica",
      enfoque:
        "Énfasis en equipamiento médico, electrónica biomédica e innovación hospitalaria.",
    },
    {
      univ: "upc",
      prog: "Ingeniería Biomédica",
      unidad: "Facultad de Ingeniería",
      enfoque:
        "Diseño y gestión de tecnología médica, bioinstrumentación y rehabilitación.",
    },
    {
      univ: "utec",
      prog: "Bioingeniería",
      nota: "Programa afín / equivalente",
      enfoque:
        "Ingeniería aplicada a biotecnología, dispositivos médicos y salud digital.",
    },
    {
      univ: "usil",
      prog: "Ingeniería Biomédica",
      unidad: "Facultad de Ingeniería e Inteligencia Artificial",
      enfoque:
        "Integración de tecnología biomédica, inteligencia artificial y salud.",
    },
    {
      univ: "utp",
      prog: "Ingeniería Biomédica",
      unidad: "Facultad de Ingeniería",
      enfoque: "Equipamiento médico, bioinstrumentación, biomecánica e ingeniería clínica.",
    },
    {
      univ: "upn",
      prog: "Ingeniería Biomédica",
      unidad: "Facultad de Ingeniería",
      enfoque: "Tecnología médica, sensores biomédicos y mantenimiento de equipos hospitalarios.",
    },
  ],
  "ingenieria-industrial": [
    {
      univ: "pucp",
      prog: "Ingeniería Industrial",
      unidad: "Facultad de Ciencias e Ingeniería",
      enfoque:
        "Gestión de operaciones, logística, calidad, analítica y dirección estratégica.",
    },
    {
      univ: "ulima",
      prog: "Ingeniería Industrial",
      enfoque:
        "Amplia conexión empresarial en manufactura, logística, proyectos y mejora continua.",
    },
    {
      univ: "uni",
      prog: "Ingeniería Industrial",
      unidad: "Facultad de Ingeniería Industrial y Sistemas",
      enfoque:
        "Ingeniería de producción, optimización cuantitativa, procesos y sistemas industriales.",
    },
    {
      univ: "upc",
      prog: "Ingeniería Industrial",
      unidad: "Facultad de Ingeniería",
      enfoque:
        "Enfoque en productividad, supply chain, calidad y gestión de proyectos.",
    },
    {
      univ: "utec",
      prog: "Ingeniería Industrial",
      enfoque:
        "Innovación operativa, analítica de datos y diseño de sistemas industriales modernos.",
    },
    {
      univ: "upch",
      prog: "Ingeniería Industrial",
      enfoque:
        "Orientación hacia procesos, calidad y gestión en sectores industriales y de salud.",
    },
    {
      univ: "usil",
      prog: "Ingeniería Industrial y Comercial",
      unidad: "Facultad de Ingeniería e Inteligencia Artificial",
      enfoque:
        "Combina ingeniería de procesos con visión comercial y negocios globales.",
    },
    {
      univ: "unsa",
      prog: "Ingeniería Industrial",
      unidad: "Facultad de Ingeniería de Producción y Servicios",
      enfoque:
        "Producción, gestión de calidad, seguridad y administración industrial.",
    },
    {
      univ: "unt",
      prog: "Ingeniería Industrial",
      unidad: "Facultad de Ingeniería",
      enfoque:
        "Optimización de procesos productivos, manufactura y cadena logística.",
    },
    {
      univ: "ucv",
      prog: "Ingeniería Industrial",
      unidad: "Facultad de Ingeniería y Arquitectura",
      enfoque: "Optimización de operaciones, logística, seguridad industrial y gestión de calidad.",
    },
    {
      univ: "utp",
      prog: "Ingeniería Industrial",
      unidad: "Facultad de Ingeniería",
      enfoque: "Certificaciones progresivas en sistemas integrados de gestión, procesos y operaciones.",
    },
    {
      univ: "upn",
      prog: "Ingeniería Industrial",
      unidad: "Facultad de Ingeniería",
      enfoque: "Lean manufacturing, cadena de suministro y dirección de plantas.",
    },
    {
      univ: "usmp",
      prog: "Ingeniería Industrial",
      unidad: "Facultad de Ingeniería y Arquitectura",
      enfoque: "Gestión de operaciones, productividad, calidad y proyectos de ingeniería.",
    },
    {
      univ: "urp",
      prog: "Ingeniería Industrial",
      unidad: "Facultad de Ingeniería",
      enfoque: "Sólida formación en procesos industriales, ergonomía, logística y calidad.",
    },
    {
      univ: "uc",
      prog: "Ingeniería Industrial",
      unidad: "Facultad de Ingeniería",
      enfoque: "Procesos productivos, innovación industrial y modalidades flexibles.",
    },
    {
      univ: "esan",
      prog: "Ingeniería Industrial",
      unidad: "Facultad de Ingeniería",
      enfoque: "Enfoque estratégico en cadena de suministro, analítica y gestión empresarial.",
    },
    {
      univ: "unfv",
      prog: "Ingeniería Industrial",
      unidad: "Facultad de Ingeniería Industrial y de Sistemas",
      enfoque: "Ingeniería de métodos, producción, calidad y gerencia industrial.",
    },
    {
      univ: "unac",
      prog: "Ingeniería Industrial",
      unidad: "Facultad de Ingeniería Industrial y de Sistemas",
      enfoque: "Producción, optimización matemática, logística y gestión de calidad.",
    },
  ],
  "ingenieria-textil-y-confecciones": [
    {
      univ: "uni",
      prog: "Ingeniería Textil",
      unidad: "Facultad de Ingeniería Química y Textil",
      enfoque:
        "Fibras, procesos de hilandería, tejeduría, tintorería y control de calidad textil.",
    },
  ],
  "ingenieria-seguridad-salud-trabajo": [
    {
      univ: "uni",
      prog: "Ingeniería de Higiene y Seguridad Industrial",
      unidad: "Facultad de Ingeniería Ambiental",
      nota: "Programa afín",
      enfoque:
        "Prevención de riesgos laborales, higiene industrial, ergonomía y seguridad ocupacional.",
    },
    {
      univ: "utp",
      prog: "Ingeniería de Seguridad Industrial y Minera",
      unidad: "Facultad de Ingeniería",
      nota: "Programa afín",
      enfoque: "Prevención de riesgos laborales, seguridad minera, higiene ocupacional y normativa.",
    },
  ],
  "ingenieria-de-transportes-y-sistemas-ferroviarios": [
    {
      univ: "uni",
      prog: "Ingeniería Civil",
      unidad: "Facultad de Ingeniería Civil",
      nota: "Línea afín en transportes",
      enfoque:
        "Incluye líneas de infraestructura vial, tráfico y sistemas de transporte.",
    },
    {
      univ: "pucp",
      prog: "Ingeniería Civil",
      unidad: "Facultad de Ciencias e Ingeniería",
      nota: "Línea afín en transportes",
      enfoque:
        "Desarrollo de infraestructura vial, movilidad urbana y gestión de proyectos de transporte.",
    },
    {
      univ: "unfv",
      prog: "Ingeniería de Transportes",
      unidad: "Facultad de Ingeniería Industrial y de Sistemas",
      nota: "Programa afín",
      enfoque: "Planificación vial, movilidad urbana, tránsito y logística del transporte.",
    },
  ],
  "ingenieria-en-logistica-y-cadena-de-suministros-digital": [
    {
      univ: "ulima",
      prog: "Ingeniería Industrial",
      nota: "Línea afín en supply chain",
      enfoque:
        "Optimización de cadena de suministro, logística digital y distribución empresarial.",
    },
    {
      univ: "pucp",
      prog: "Ingeniería Industrial",
      unidad: "Facultad de Ciencias e Ingeniería",
      nota: "Línea afín en operaciones",
      enfoque:
        "Gestión de cadenas logísticas, operaciones y analítica empresarial.",
    },
    {
      univ: "esan",
      prog: "Ingeniería Industrial y Comercial",
      unidad: "Facultad de Ingeniería",
      nota: "Programa afín",
      enfoque: "Cadena de suministro global, logística y gestión comercial.",
    },
  ],
  "ingenieria-civil": [
    {
      univ: "pucp",
      prog: "Ingeniería Civil",
      unidad: "Facultad de Ciencias e Ingeniería",
      enfoque:
        "Estructuras, geotecnia, hidráulica, construcción y gestión de proyectos de infraestructura.",
    },
    {
      univ: "uni",
      prog: "Ingeniería Civil",
      unidad: "Facultad de Ingeniería Civil",
      enfoque:
        "Referente histórico en ingeniería estructural, sismorresistencia, geotecnia e hidráulica.",
    },
    {
      univ: "ulima",
      prog: "Ingeniería Civil",
      enfoque:
        "Construcción moderna, gestión BIM, estructuras e infraestructura urbana sostenible.",
    },
    {
      univ: "upc",
      prog: "Ingeniería Civil",
      unidad: "Facultad de Ingeniería",
      enfoque:
        "Diseño estructural, construcción sostenible, transportes y gestión de obras.",
    },
    {
      univ: "utec",
      prog: "Ingeniería Civil",
      enfoque:
        "Enfoque en infraestructura inteligente, sostenibilidad, materiales avanzados y BIM.",
    },
    {
      univ: "usil",
      prog: "Ingeniería Civil",
      unidad: "Facultad de Ingeniería e Inteligencia Artificial",
      enfoque:
        "Gestión de obras civiles, diseño estructural e innovación constructiva.",
    },
    {
      univ: "unsa",
      prog: "Ingeniería Civil",
      unidad: "Facultad de Ingeniería Civil",
      enfoque:
        "Diseño estructural sismorresistente, obras viales e hidráulica regional.",
    },
    {
      univ: "unt",
      prog: "Ingeniería Civil",
      unidad: "Facultad de Ingeniería",
      enfoque:
        "Planificación, cálculo y ejecución de infraestructura civil y edificaciones.",
    },
    {
      univ: "ucv",
      prog: "Ingeniería Civil",
      unidad: "Facultad de Ingeniería y Arquitectura",
      enfoque: "Diseño estructural, geotecnia, transportes, hidráulica y gestión de obras.",
    },
    {
      univ: "utp",
      prog: "Ingeniería Civil",
      unidad: "Facultad de Ingeniería",
      enfoque: "Estructuras, BIM, construcción, geotecnia y gestión de proyectos civiles.",
    },
    {
      univ: "upn",
      prog: "Ingeniería Civil",
      unidad: "Facultad de Ingeniería",
      enfoque: "Ingeniería estructural, vial, hidráulica y dirección de proyectos.",
    },
    {
      univ: "usmp",
      prog: "Ingeniería Civil",
      unidad: "Facultad de Ingeniería y Arquitectura",
      enfoque: "Ingeniería antisísmica, construcción, estructuras y gerencia de proyectos.",
    },
    {
      univ: "urp",
      prog: "Ingeniería Civil",
      unidad: "Facultad de Ingeniería",
      enfoque: "Diseño estructural, geotecnia, infraestructura vial y obras hidráulicas.",
    },
    {
      univ: "uc",
      prog: "Ingeniería Civil",
      unidad: "Facultad de Ingeniería",
      enfoque: "Innovación constructiva, BIM y gestión de infraestructura.",
    },
    {
      univ: "unfv",
      prog: "Ingeniería Civil",
      unidad: "Facultad de Ingeniería Civil",
      enfoque: "Estructuras, hidráulica, geotecnia y obras viales.",
    },
    {
      univ: "unsaac",
      prog: "Ingeniería Civil",
      unidad: "Área A: Ingeniería y Ciencias Básicas",
      enfoque: "Reconocida trayectoria en estructuras sismorresistentes e infraestructura andina.",
    },
  ],
  "ingenieria-geologica": [
    {
      univ: "pucp",
      prog: "Ingeniería Geológica",
      unidad: "Facultad de Ciencias e Ingeniería",
      enfoque:
        "Exploración de recursos minerales, hidrogeología, geotecnia y evaluación de riesgos.",
    },
    {
      univ: "uni",
      prog: "Ingeniería Geológica",
      unidad: "Facultad de Ingeniería Geológica, Minera y Metalúrgica",
      enfoque:
        "Geología aplicada a minería, petróleo, obras civiles y peligros geológicos.",
    },
    {
      univ: "unsa",
      prog: "Ingeniería Geológica",
      unidad: "Facultad de Geología, Geofísica y Minas",
      enfoque:
        "Fuerte formación de campo en geología estructural, exploración minera e hidrogeología.",
    },
    {
      univ: "upn",
      prog: "Ingeniería Geológica",
      unidad: "Facultad de Ingeniería",
      enfoque: "Exploración geológica, geotecnia, hidrogeología y minería.",
    },
    {
      univ: "unsaac",
      prog: "Ingeniería Geológica",
      unidad: "Área A: Ingeniería y Ciencias Básicas",
      enfoque: "Geología regional, exploración de yacimientos y riesgos geológicos.",
    },
  ],
  "ingenieria-geografica": [
    {
      univ: "pucp",
      prog: "Geografía y Medio Ambiente",
      unidad: "Facultad de Letras y Ciencias Humanas",
      nota: "Programa afín",
      enfoque:
        "Ordenamiento territorial, geomática, SIG y gestión ambiental del territorio.",
    },
    {
      univ: "unfv",
      prog: "Ingeniería Geográfica",
      unidad: "Facultad de Ingeniería Geográfica, Ambiental y Ecoturismo",
      enfoque: "Cartografía, sistemas de información geográfica (SIG), teledetección y catastro.",
    },
  ],
  "ingenieria-de-minas": [
    {
      univ: "pucp",
      prog: "Ingeniería de Minas",
      unidad: "Facultad de Ciencias e Ingeniería",
      enfoque:
        "Explotación sostenible, planeamiento minero, seguridad y relación con comunidades.",
    },
    {
      univ: "uni",
      prog: "Ingeniería de Minas",
      unidad: "Facultad de Ingeniería Geológica, Minera y Metalúrgica",
      enfoque:
        "Alta tradición técnica en minería subterránea, tajo abierto y gestión de operaciones.",
    },
    {
      univ: "unsa",
      prog: "Ingeniería de Minas",
      unidad: "Facultad de Geología, Geofísica y Minas",
      enfoque:
        "Ubicación estratégica en el corredor minero del sur para prácticas y especialización.",
    },
    {
      univ: "ucv",
      prog: "Ingeniería de Minas",
      unidad: "Facultad de Ingeniería y Arquitectura",
      enfoque: "Explotación minera, geomecánica, seguridad y gestión ambiental en minería.",
    },
    {
      univ: "utp",
      prog: "Ingeniería de Minas",
      unidad: "Facultad de Ingeniería",
      enfoque: "Operaciones mineras, planeamiento de minado y sostenibilidad.",
    },
    {
      univ: "upn",
      prog: "Ingeniería de Minas",
      unidad: "Facultad de Ingeniería",
      enfoque: "Minería subterránea y a tajo abierto, seguridad y metalurgia.",
    },
    {
      univ: "uc",
      prog: "Ingeniería de Minas",
      unidad: "Facultad de Ingeniería",
      enfoque: "Gestión minera sostenible en regiones de alta actividad extractiva.",
    },
    {
      univ: "unsaac",
      prog: "Ingeniería de Minas",
      unidad: "Área A: Ingeniería y Ciencias Básicas",
      enfoque: "Explotación de yacimientos, planeamiento y seguridad minera en el sur.",
    },
  ],
  "ingenieria-metalurgica": [
    {
      univ: "uni",
      prog: "Ingeniería Metalúrgica",
      unidad: "Facultad de Ingeniería Geológica, Minera y Metalúrgica",
      enfoque:
        "Metalurgia extractiva, procesamiento de minerales y ciencia de materiales metálicos.",
    },
    {
      univ: "unsa",
      prog: "Ingeniería Metalúrgica",
      unidad: "Facultad de Ingeniería de Procesos",
      enfoque:
        "Procesos hidrometalúrgicos, pirometalúrgicos y control de planta minera.",
    },
    {
      univ: "unt",
      prog: "Ingeniería Metalúrgica",
      unidad: "Facultad de Ingeniería",
      enfoque:
        "Transformación de minerales, siderurgia y control metalúrgico industrial.",
    },
    {
      univ: "utp",
      prog: "Ingeniería Metalúrgica",
      unidad: "Facultad de Ingeniería",
      enfoque: "Procesamiento de minerales, metalurgia extractiva y control de procesos.",
    },
    {
      univ: "unsaac",
      prog: "Ingeniería Metalúrgica",
      unidad: "Área A: Ingeniería y Ciencias Básicas",
      enfoque: "Hidrometalurgia, pirometalurgia y beneficio de minerales.",
    },
  ],
  "ingenieria-ambiental": [
    {
      univ: "pucp",
      prog: "Ingeniería Ambiental y Sostenible",
      unidad: "Facultad de Ciencias e Ingeniería",
      enfoque:
        "Gestión ambiental, cambio climático, economía circular y tecnologías limpias.",
    },
    {
      univ: "ulima",
      prog: "Ingeniería Ambiental",
      enfoque:
        "Sostenibilidad corporativa, evaluación de impacto ambiental y gestión de residuos.",
    },
    {
      univ: "uni",
      prog: "Ingeniería Ambiental",
      unidad: "Facultad de Ingeniería Ambiental",
      enfoque:
        "Tratamiento de aguas, control de contaminación atmosférica y saneamiento.",
    },
    {
      univ: "upch",
      prog: "Ingeniería Ambiental",
      enfoque:
        "Vinculación entre medio ambiente, toxicología, salud pública y cambio climático.",
    },
    {
      univ: "upc",
      prog: "Ingeniería Ambiental",
      unidad: "Facultad de Ingeniería",
      enfoque:
        "Gestión sostenible, remediación ambiental y sistemas de certificación.",
    },
    {
      univ: "utec",
      prog: "Ingeniería Ambiental",
      enfoque:
        "Innovación hídrica, monitoreo ambiental y soluciones basadas en tecnología.",
    },
    {
      univ: "unalm",
      prog: "Ingeniería Ambiental",
      enfoque:
        "Liderazgo histórico en recursos naturales, cuencas, ecología y calidad ambiental.",
    },
    {
      univ: "usil",
      prog: "Ingeniería Ambiental",
      unidad: "Facultad de Ingeniería e Inteligencia Artificial",
      enfoque:
        "Enfoque en sostenibilidad empresarial, gestión ambiental y ecoeficiencia.",
    },
    {
      univ: "unsa",
      prog: "Ingeniería Ambiental",
      unidad: "Facultad de Ingeniería de Procesos",
      enfoque:
        "Gestión de impactos ambientales industriales, mineros y urbanos en el sur.",
    },
    {
      univ: "ucv",
      prog: "Ingeniería Ambiental",
      unidad: "Facultad de Ingeniería y Arquitectura",
      enfoque: "Gestión ambiental, remediación, evaluación de impacto y sostenibilidad.",
    },
    {
      univ: "utp",
      prog: "Ingeniería Ambiental",
      unidad: "Facultad de Ingeniería",
      enfoque: "Control de contaminación, economía circular y sistemas de gestión ISO 14001.",
    },
    {
      univ: "upn",
      prog: "Ingeniería Ambiental",
      unidad: "Facultad de Ingeniería",
      enfoque: "Gestión de residuos, monitoreo ambiental y desarrollo sostenible.",
    },
    {
      univ: "uc",
      prog: "Ingeniería Ambiental",
      unidad: "Facultad de Ingeniería",
      enfoque: "Gestión ambiental corporativa, recursos hídricos y cambio climático.",
    },
    {
      univ: "unfv",
      prog: "Ingeniería Ambiental",
      unidad: "Facultad de Ingeniería Geográfica, Ambiental y Ecoturismo",
      enfoque: "Calidad ambiental, ordenamiento territorial y gestión de cuencas.",
    },
    {
      univ: "unac",
      prog: "Ingeniería Ambiental y de Recursos Naturales",
      unidad: "Facultad de Ingeniería Ambiental y de Recursos Naturales",
      enfoque: "Tratamiento de aguas, aire, residuos y gestión de ecosistemas.",
    },
    {
      univ: "unsaac",
      prog: "Ingeniería del Medio Ambiente y Recursos Naturales",
      unidad: "Área B: Ciencias de la Salud y de la Vida",
      enfoque: "Conservación de ecosistemas andinos, recursos naturales y gestión ambiental.",
    },
  ],
  "arquitectura-y-urbanismo": [
    {
      univ: "pucp",
      prog: "Arquitectura y Urbanismo",
      enfoque:
        "Diseño arquitectónico, urbanismo, patrimonio e investigación proyectual contemporánea.",
    },
    {
      univ: "ulima",
      prog: "Arquitectura",
      enfoque:
        "Enfoque en diseño, sostenibilidad urbana, fabricación digital y gestión inmobiliaria.",
    },
    {
      univ: "uni",
      prog: "Arquitectura",
      unidad: "Facultad de Arquitectura, Urbanismo y Artes",
      enfoque:
        "Reconocida tradición en diseño arquitectónico, planificación urbana y tecnología constructiva.",
    },
    {
      univ: "upc",
      prog: "Arquitectura",
      unidad: "Facultad de Arquitectura y Diseño",
      enfoque:
        "Diseño arquitectónico, interiorismo, urbanismo y herramientas digitales BIM.",
    },
    {
      univ: "unsa",
      prog: "Arquitectura",
      unidad: "Facultad de Arquitectura y Urbanismo",
      enfoque:
        "Arquitectura, conservación patrimonial y planificación urbana sostenible.",
    },
    {
      univ: "ucv",
      prog: "Arquitectura",
      unidad: "Facultad de Ingeniería y Arquitectura",
      enfoque: "Diseño arquitectónico, urbanismo, construcción sostenible y modelado BIM.",
    },
    {
      univ: "utp",
      prog: "Arquitectura",
      unidad: "Facultad de Arquitectura, Urbanismo y Artes",
      enfoque: "Talleres de diseño, tecnología constructiva y representación digital.",
    },
    {
      univ: "upn",
      prog: "Arquitectura y Urbanismo",
      unidad: "Facultad de Arquitectura y Diseño",
      enfoque: "Diseño urbano, sostenibilidad, talleres proyectuales y gestión de proyectos.",
    },
    {
      univ: "usmp",
      prog: "Arquitectura",
      unidad: "Facultad de Ingeniería y Arquitectura",
      enfoque: "Diseño arquitectónico, restauración, urbanismo y tecnología edificatoria.",
    },
    {
      univ: "urp",
      prog: "Arquitectura",
      unidad: "Facultad de Arquitectura y Urbanismo",
      enfoque: "Una de las facultades de arquitectura más reconocidas del país en diseño y urbanismo.",
    },
    {
      univ: "uc",
      prog: "Arquitectura",
      unidad: "Facultad de Ingeniería",
      enfoque: "Diseño contemporáneo, sostenibilidad y planificación territorial.",
    },
    {
      univ: "unfv",
      prog: "Arquitectura",
      unidad: "Facultad de Arquitectura y Urbanismo",
      enfoque: "Talleres de diseño arquitectónico, urbanismo y patrimonio edificado.",
    },
    {
      univ: "unsaac",
      prog: "Arquitectura",
      unidad: "Área A: Ingeniería y Ciencias Básicas",
      enfoque: "Diseño arquitectónico, urbanismo y conservación de patrimonio histórico.",
    },
  ],

  // === ÁREA D: CIENCIAS ECONÓMICAS Y DE LA GESTIÓN ===
  administracion: [
    {
      univ: "pucp",
      prog: "Gestión",
      unidad: "Facultad de Gestión y Alta Dirección",
      nota: "Menciones: Empresarial, Pública y Social",
      enfoque:
        "Visión estratégica en gestión empresarial, gestión pública y gestión social.",
    },
    {
      univ: "ulima",
      prog: "Administración",
      enfoque:
        "Formación ejecutiva en estrategia, finanzas, operaciones y liderazgo corporativo.",
    },
    {
      univ: "up",
      prog: "Administración",
      enfoque:
        "Énfasis riguroso en economía aplicada, finanzas, estrategia y gestión corporativa.",
    },
    {
      univ: "upc",
      prog: "Administración y Empresas",
      unidad: "Facultad de Negocios",
      enfoque:
        "Orientación práctica en dirección empresarial, innovación y emprendimiento.",
    },
    {
      univ: "upch",
      prog: "Administración",
      enfoque:
        "Enfoque en dirección moderna de organizaciones y gestión en sectores de servicio y salud.",
    },
    {
      univ: "utec",
      prog: "Administración y Negocios Digitales",
      nota: "Programa afín",
      enfoque:
        "Gestión empresarial combinada con tecnología, datos e innovación digital.",
    },
    {
      univ: "usil",
      prog: "Administración",
      enfoque:
        "Perfil global con énfasis en emprendimiento y negocios internacionales.",
    },
    {
      univ: "unsa",
      prog: "Administración",
      unidad: "Facultad de Administración",
      enfoque:
        "Dirección de organizaciones públicas y privadas en el sur del país.",
    },
    {
      univ: "unt",
      prog: "Administración",
      unidad: "Facultad de Ciencias Económicas",
      enfoque:
        "Gestión empresarial, finanzas, marketing y desarrollo organizacional.",
    },
    {
      univ: "ucv",
      prog: "Administración de Empresas",
      unidad: "Facultad de Ciencias Empresariales",
      enfoque: "Gestión empresarial, liderazgo, finanzas corporativas y emprendimiento.",
    },
    {
      univ: "utp",
      prog: "Administración de Empresas",
      unidad: "Facultad de Negocios y Administración",
      enfoque: "Dirección estratégica, financiera, talento humano e investigación de mercados.",
    },
    {
      univ: "upn",
      prog: "Administración",
      unidad: "Facultad de Negocios",
      enfoque: "Estrategia, marketing, finanzas y modalidades presenciales/virtuales.",
    },
    {
      univ: "usmp",
      prog: "Administración",
      unidad: "Facultad de Ciencias Administrativas y RR.HH.",
      enfoque: "Dirección empresarial, operaciones y gestión de negocios en Lima y a distancia.",
    },
    {
      univ: "urp",
      prog: "Administración y Gerencia",
      unidad: "Facultad de Ciencias Económicas y Empresariales",
      enfoque: "Gerencia estratégica, proyectos empresariales, finanzas y liderazgo.",
    },
    {
      univ: "uc",
      prog: "Administración",
      unidad: "Facultad de Ciencias de la Empresa",
      enfoque: "Innovación, gestión estratégica y opciones presencial, semipresencial y virtual.",
    },
    {
      univ: "esan",
      prog: "Administración",
      unidad: "Facultad de Ciencias Económicas y Administrativas",
      enfoque: "Enfoque directivo global, estrategia, finanzas y analítica de negocios.",
    },
    {
      univ: "unfv",
      prog: "Administración de Empresas",
      unidad: "Facultad de Administración",
      enfoque: "Gestión pública y privada, finanzas, planeamiento y dirección empresarial.",
    },
    {
      univ: "unac",
      prog: "Administración",
      unidad: "Facultad de Ciencias Administrativas",
      enfoque: "Dirección de organizaciones, operaciones, finanzas y recursos humanos.",
    },
    {
      univ: "unsaac",
      prog: "Ciencias Administrativas",
      unidad: "Área C: Ciencias Empresariales",
      enfoque: "Gestión de organizaciones públicas, privadas y emprendimientos regionales.",
    },
  ],
  "administracion-de-turismo": [
    {
      univ: "pucp",
      prog: "Turismo",
      unidad: "Facultad de Gastronomía, Hotelería y Turismo",
      enfoque:
        "Gestión turística sostenible, patrimonio cultural e innovación de destinos.",
    },
    {
      univ: "upc",
      prog: "Administración en Hotelería y Turismo",
      enfoque:
        "Dirección hotelera, experiencias turísticas y gestión global del servicio.",
    },
    {
      univ: "unsa",
      prog: "Turismo y Hotelería",
      unidad: "Facultad de Ciencias Histórico Sociales",
      enfoque:
        "Gestión de destinos culturales, ecoturismo y hotelería en Arequipa y el sur.",
    },
    {
      univ: "unt",
      prog: "Turismo",
      unidad: "Facultad de Ciencias Sociales",
      enfoque:
        "Promoción del patrimonio arqueológico-cultural y servicios turísticos.",
    },
    {
      univ: "ucv",
      prog: "Administración en Turismo y Hotelería",
      unidad: "Facultad de Ciencias Empresariales",
      enfoque: "Gestión hotelera, circuitos turísticos, marketing y servicios de hospitalidad.",
    },
    {
      univ: "utp",
      prog: "Administración Hotelera y de Turismo",
      unidad: "Facultad de Negocios y Administración",
      enfoque: "Hospitalidad, gestión hotelera, gastronomía y turismo sostenible.",
    },
    {
      univ: "upn",
      prog: "Administración y Servicios Turísticos",
      unidad: "Facultad de Negocios",
      enfoque: "Dirección de empresas turísticas, hotelería y eventos.",
    },
    {
      univ: "usmp",
      prog: "Gestión del Turismo y la Hospitalidad",
      unidad: "Facultad de CC. de la Comunicación, Turismo y Psicología",
      enfoque: "Referente nacional en hotelería, turismo sostenible y gestión gastronómica.",
    },
    {
      univ: "urp",
      prog: "Turismo, Hotelería y Gastronomía",
      unidad: "Facultad de Ciencias Económicas y Empresariales",
      enfoque: "Gestión integral de servicios turísticos, hoteleros y gastronómicos.",
    },
    {
      univ: "unfv",
      prog: "Administración de Turismo",
      unidad: "Facultad de Administración",
      enfoque: "Gestión de destinos, ecoturismo y empresas de servicios turísticos.",
    },
    {
      univ: "unsaac",
      prog: "Turismo",
      unidad: "Área C: Ciencias Empresariales",
      enfoque: "Trayectoria destacada en gestión de destinos patrimoniales en Cusco.",
    },
  ],
  "administracion-negocios-internacionales": [
    {
      univ: "ulima",
      prog: "Negocios Internacionales",
      enfoque:
        "Comercio exterior, logística global, finanzas internacionales y estrategia comercial.",
    },
    {
      univ: "up",
      prog: "Negocios Internacionales",
      enfoque:
        "Enfoque analítico y económico en mercados globales, exportaciones y estrategia internacional.",
    },
    {
      univ: "upc",
      prog: "Negocios Internacionales",
      unidad: "Facultad de Negocios",
      enfoque:
        "Gestión de comercio exterior, acuerdos comerciales y expansión de empresas.",
    },
    {
      univ: "usil",
      prog: "Negocios Internacionales",
      enfoque:
        "Bilingüismo, convenios internacionales y comercio global.",
    },
    {
      univ: "ucv",
      prog: "Administración y Negocios Internacionales",
      unidad: "Facultad de Ciencias Empresariales",
      enfoque: "Comercio exterior, aduanas, logística internacional y finanzas globales.",
    },
    {
      univ: "utp",
      prog: "Administración de Negocios Internacionales",
      unidad: "Facultad de Negocios y Administración",
      enfoque: "Importaciones, exportaciones, gestión aduanera y comercio global.",
    },
    {
      univ: "upn",
      prog: "Administración y Negocios Internacionales",
      unidad: "Facultad de Negocios",
      enfoque: "Operaciones globales, tratados comerciales y logística internacional.",
    },
    {
      univ: "usmp",
      prog: "Administración de Negocios Internacionales",
      unidad: "Facultad de Ciencias Administrativas y RR.HH.",
      enfoque: "Comercio exterior, negocios globales y modalidad presencial o virtual.",
    },
    {
      univ: "urp",
      prog: "Administración de Negocios Globales",
      unidad: "Facultad de Ciencias Económicas y Empresariales",
      enfoque: "Comercio exterior, finanzas internacionales y estrategia global.",
    },
    {
      univ: "uc",
      prog: "Administración y Negocios Internacionales",
      unidad: "Facultad de Ciencias de la Empresa",
      enfoque: "Internacionalización empresarial, aduanas y comercio electrónico global.",
    },
    {
      univ: "esan",
      prog: "Administración y Negocios Internacionales",
      unidad: "Facultad de Ciencias Económicas y Administrativas",
      enfoque: "Formación global en comercio exterior, finanzas y convenios internacionales.",
    },
    {
      univ: "unfv",
      prog: "Negocios Internacionales",
      unidad: "Facultad de Administración",
      enfoque: "Comercio internacional, gestión aduanera y logística global.",
    },
  ],
  marketing: [
    {
      univ: "ulima",
      prog: "Marketing",
      enfoque:
        "Estrategia comercial, investigación de mercados, branding y marketing digital.",
    },
    {
      univ: "up",
      prog: "Marketing",
      enfoque:
        "Marketing estratégico sustentado en analítica de consumidores y economía.",
    },
    {
      univ: "upc",
      prog: "Marketing",
      unidad: "Facultad de Negocios",
      enfoque:
        "Enfoque digital, comportamiento del consumidor y gestión de marca.",
    },
    {
      univ: "usil",
      prog: "Marketing",
      enfoque:
        "Marketing global, comercio electrónico y estrategia comercial.",
    },
    {
      univ: "unsa",
      prog: "Marketing",
      unidad: "Facultad de Administración",
      enfoque:
        "Investigación comercial, gestión de ventas y posicionamiento empresarial.",
    },
    {
      univ: "ucv",
      prog: "Administración y Marketing",
      unidad: "Facultad de Ciencias Empresariales",
      enfoque: "Estrategia comercial, marketing digital, branding y análisis del consumidor.",
    },
    {
      univ: "utp",
      prog: "Administración y Marketing",
      unidad: "Facultad de Negocios y Administración",
      enfoque: "Marketing digital, investigación de mercados y gestión de marcas.",
    },
    {
      univ: "upn",
      prog: "Administración y Marketing",
      unidad: "Facultad de Negocios",
      enfoque: "Estrategias omnicanal, comunicación de marca y analítica comercial.",
    },
    {
      univ: "usmp",
      prog: "Marketing",
      unidad: "Facultad de Ciencias Administrativas y RR.HH.",
      enfoque: "Marketing estratégico, digital, gestión comercial y modalidad a distancia.",
    },
    {
      univ: "urp",
      prog: "Marketing Global y Administración Comercial",
      unidad: "Facultad de Ciencias Económicas y Empresariales",
      enfoque: "Marketing estratégico, ventas globales y gestión de marcas.",
    },
    {
      univ: "uc",
      prog: "Administración y Marketing",
      unidad: "Facultad de Ciencias de la Empresa",
      enfoque: "Innovación comercial, branding digital y analítica de mercados.",
    },
    {
      univ: "esan",
      prog: "Administración y Marketing",
      unidad: "Facultad de Ciencias Económicas y Administrativas",
      enfoque: "Marketing estratégico, digital y gestión comercial basada en datos.",
    },
    {
      univ: "unfv",
      prog: "Marketing",
      unidad: "Facultad de Administración",
      enfoque: "Investigación de mercados, publicidad, branding y comercio digital.",
    },
  ],
  contabilidad: [
    {
      univ: "pucp",
      prog: "Contabilidad",
      unidad: "Facultad de Ciencias Contables",
      enfoque:
        "Normativa internacional (NIIF), auditoría, tributación y finanzas corporativas.",
    },
    {
      univ: "ulima",
      prog: "Contabilidad y Finanzas",
      enfoque:
        "Contabilidad gerencial, tributación, auditoría y gestión financiera integrada.",
    },
    {
      univ: "up",
      prog: "Contabilidad",
      enfoque:
        "Alta rigurosidad financiera, auditoría, gobierno corporativo y tributación.",
    },
    {
      univ: "upc",
      prog: "Contabilidad y Administración",
      unidad: "Facultad de Negocios",
      enfoque:
        "Integración contable-financiera con gestión estratégica de empresas.",
    },
    {
      univ: "usil",
      prog: "Contabilidad",
      enfoque:
        "Contabilidad internacional, auditoría y finanzas empresariales.",
    },
    {
      univ: "unsa",
      prog: "Contabilidad",
      unidad: "Facultad de Ciencias Contables y Financieras",
      enfoque:
        "Contabilidad pública y privada, auditoría y gestión tributaria.",
    },
    {
      univ: "unt",
      prog: "Contabilidad y Finanzas",
      unidad: "Facultad de Ciencias Económicas",
      enfoque:
        "Estados financieros, costos, tributación y finanzas corporativas.",
    },
    {
      univ: "ucv",
      prog: "Contabilidad",
      unidad: "Facultad de Ciencias Empresariales",
      enfoque: "Contabilidad financiera, tributación, auditoría y normas NIIF.",
    },
    {
      univ: "utp",
      prog: "Contabilidad",
      unidad: "Facultad de Negocios y Administración",
      enfoque: "NIIF, costos industriales, tributación empresarial y gestión financiera.",
    },
    {
      univ: "upn",
      prog: "Contabilidad y Finanzas",
      unidad: "Facultad de Negocios",
      enfoque: "Auditoría, tributación, finanzas corporativas y contabilidad digital.",
    },
    {
      univ: "usmp",
      prog: "Contabilidad y Finanzas",
      unidad: "Facultad de Ciencias Contables, Económicas y Financieras",
      enfoque: "Contabilidad, tributación, auditoría y opción a distancia.",
    },
    {
      univ: "urp",
      prog: "Contabilidad y Finanzas",
      unidad: "Facultad de Ciencias Económicas y Empresariales",
      enfoque: "Contabilidad de gestión, tributación, NIIF y auditoría financiera.",
    },
    {
      univ: "uc",
      prog: "Contabilidad y Finanzas",
      unidad: "Facultad de Ciencias de la Empresa",
      enfoque: "Información financiera, tributación y modalidades flexibles.",
    },
    {
      univ: "esan",
      prog: "Contabilidad",
      unidad: "Facultad de Ciencias Económicas y Administrativas",
      enfoque: "Contabilidad estratégica, auditoría, finanzas corporativas y NIIF.",
    },
    {
      univ: "unfv",
      prog: "Contabilidad",
      unidad: "Facultad de Ciencias Financieras y Contables",
      enfoque: "Sólida formación pública en auditoría, costos, tributación y finanzas.",
    },
    {
      univ: "unac",
      prog: "Contabilidad",
      unidad: "Facultad de Ciencias Contables",
      enfoque: "Contabilidad financiera, tributaria, gubernamental y auditoría.",
    },
    {
      univ: "unsaac",
      prog: "Contabilidad",
      unidad: "Área C: Ciencias Empresariales",
      enfoque: "Contabilidad pública y privada, auditoría y tributación en Cusco.",
    },
  ],
  "gestion-tributaria": [
    {
      univ: "pucp",
      prog: "Contabilidad",
      unidad: "Facultad de Ciencias Contables",
      nota: "Línea en tributación",
      enfoque:
        "Formación sólida en fiscalidad, derecho tributario y cumplimiento normativo.",
    },
    {
      univ: "up",
      prog: "Contabilidad",
      nota: "Línea en tributación y finanzas",
      enfoque:
        "Análisis tributario y fiscal corporativo de alto nivel.",
    },
  ],
  "auditoria-empresarial-sector-publico": [
    {
      univ: "pucp",
      prog: "Contabilidad",
      unidad: "Facultad de Ciencias Contables",
      nota: "Línea en auditoría y control",
      enfoque:
        "Auditoría financiera, control interno y normativa internacional.",
    },
    {
      univ: "ulima",
      prog: "Contabilidad y Finanzas",
      nota: "Línea en auditoría",
      enfoque:
        "Auditoría empresarial, riesgos y finanzas corporativas.",
    },
  ],
  "presupuesto-finanzas-publicas": [
    {
      univ: "pucp",
      prog: "Gestión",
      unidad: "Facultad de Gestión y Alta Dirección",
      nota: "Mención en Gestión Pública",
      enfoque:
        "Políticas públicas, presupuesto por resultados y administración del Estado.",
    },
    {
      univ: "up",
      prog: "Economía",
      nota: "Línea en sector público",
      enfoque:
        "Análisis de política fiscal, finanzas públicas y evaluación de proyectos del Estado.",
    },
  ],
  economia: [
    {
      univ: "pucp",
      prog: "Economía",
      unidad: "Facultad de Ciencias Sociales",
      enfoque:
        "Macroeconomía, microeconomía, econometría y fuerte tradición en investigación de políticas públicas.",
    },
    {
      univ: "up",
      prog: "Economía",
      enfoque:
        "Referente en teoría económica, econometría, finanzas y liderazgo en el sector público y financiero.",
    },
    {
      univ: "ulima",
      prog: "Economía",
      enfoque:
        "Orientación cuantitativa y empresarial en finanzas, mercados y consultoría económica.",
    },
    {
      univ: "uni",
      prog: "Ingeniería Económica",
      unidad: "Facultad de Ingeniería Económica, Estadística y Ciencias Sociales",
      nota: "Programa afín",
      enfoque:
        "Enfoque matemático e ingenieril en evaluación de proyectos, econometría y finanzas.",
    },
    {
      univ: "unalm",
      prog: "Economía",
      enfoque:
        "Especialización reconocida en economía agrícola, ambiental y de recursos naturales.",
    },
    {
      univ: "upc",
      prog: "Economía",
      unidad: "Facultad de Economía y Psicología",
      enfoque:
        "Economía aplicada, análisis de mercados y modelado econométrico.",
    },
    {
      univ: "usil",
      prog: "Economía",
      enfoque:
        "Enfoque en economía internacional, finanzas y negocios globales.",
    },
    {
      univ: "unsa",
      prog: "Economía",
      unidad: "Facultad de Economía",
      enfoque:
        "Análisis económico regional, desarrollo sostenible y finanzas.",
    },
    {
      univ: "unt",
      prog: "Economía",
      unidad: "Facultad de Ciencias Económicas",
      enfoque:
        "Teoría económica, desarrollo regional y formulación de proyectos.",
    },
    {
      univ: "ucv",
      prog: "Economía",
      unidad: "Facultad de Ciencias Empresariales",
      enfoque: "Análisis económico, políticas públicas, proyectos de inversión y finanzas.",
    },
    {
      univ: "utp",
      prog: "Economía",
      unidad: "Facultad de Negocios y Administración",
      enfoque: "Econometría, análisis de mercados, políticas públicas y banca.",
    },
    {
      univ: "upn",
      prog: "Economía",
      unidad: "Facultad de Negocios",
      enfoque: "Macroeconomía, microeconomía, finanzas y evaluación de proyectos.",
    },
    {
      univ: "usmp",
      prog: "Economía",
      unidad: "Facultad de Ciencias Contables, Económicas y Financieras",
      enfoque: "Economía aplicada, finanzas, proyectos y modalidad a distancia.",
    },
    {
      univ: "urp",
      prog: "Economía",
      unidad: "Facultad de Ciencias Económicas y Empresariales",
      enfoque: "Análisis macroeconómico, finanzas, econometría y políticas de desarrollo.",
    },
    {
      univ: "uc",
      prog: "Economía",
      unidad: "Facultad de Ciencias de la Empresa",
      enfoque: "Gestión económica, finanzas públicas, análisis cuantitativo e inversión.",
    },
    {
      univ: "esan",
      prog: "Economía",
      unidad: "Facultad de Ciencias Económicas y Administrativas",
      enfoque: "Economía aplicada, regulación, finanzas y negocios internacionales.",
    },
    {
      univ: "unfv",
      prog: "Economía",
      unidad: "Facultad de Ciencias Económicas",
      enfoque: "Teoría económica, econometría, proyectos de inversión y gestión pública.",
    },
    {
      univ: "unac",
      prog: "Economía",
      unidad: "Facultad de Ciencias Económicas",
      enfoque: "Microeconomía, macroeconomía, finanzas y economía pública.",
    },
    {
      univ: "unsaac",
      prog: "Economía",
      unidad: "Área C: Ciencias Empresariales",
      enfoque: "Economía regional, proyectos de inversión pública y desarrollo.",
    },
  ],
  "economia-publica": [
    {
      univ: "pucp",
      prog: "Economía",
      unidad: "Facultad de Ciencias Sociales",
      nota: "Línea en políticas públicas",
      enfoque:
        "Evaluación de programas públicos, macroeconomía aplicada y regulación.",
    },
    {
      univ: "up",
      prog: "Economía",
      nota: "Línea en sector público",
      enfoque:
        "Política fiscal, regulación económica y finanzas públicas.",
    },
  ],
  "economia-internacional": [
    {
      univ: "pucp",
      prog: "Economía",
      unidad: "Facultad de Ciencias Sociales",
      nota: "Línea en comercio y finanzas globales",
      enfoque:
        "Macroeconomía abierta, comercio exterior y cooperación internacional.",
    },
    {
      univ: "up",
      prog: "Economía",
      nota: "Línea internacional",
      enfoque:
        "Mercados financieros globales, tipo de cambio y comercio internacional.",
    },
  ],

  // === ÁREA E: HUMANIDADES, DERECHO Y CIENCIAS SOCIALES ===
  derecho: [
    {
      univ: "pucp",
      prog: "Derecho",
      unidad: "Facultad de Derecho",
      enfoque:
        "Prestigio en derecho constitucional, civil, corporativo, público e investigación jurídica.",
    },
    {
      univ: "ulima",
      prog: "Derecho",
      enfoque:
        "Fuerte orientación corporativa, regulatoria, arbitral y de litigación.",
    },
    {
      univ: "up",
      prog: "Derecho",
      enfoque:
        "Intersección entre derecho, economía, regulación, libre competencia y negocios.",
    },
    {
      univ: "upc",
      prog: "Derecho",
      unidad: "Facultad de Derecho",
      enfoque:
        "Derecho empresarial, internacional y resolución de conflictos.",
    },
    {
      univ: "usil",
      prog: "Derecho",
      enfoque:
        "Visión jurídica global, derecho corporativo y derechos humanos.",
    },
    {
      univ: "unsa",
      prog: "Derecho",
      unidad: "Facultad de Derecho",
      enfoque:
        "Tradición jurídica sólida en derecho público, civil y penal en el sur del país.",
    },
    {
      univ: "unt",
      prog: "Derecho",
      unidad: "Facultad de Derecho y Ciencia Política",
      enfoque:
        "Formación integral en dogmática jurídica, derecho constitucional y litigio.",
    },
    {
      univ: "ucv",
      prog: "Derecho",
      unidad: "Facultad de Derecho y Humanidades",
      enfoque: "Litigación, derecho civil, penal, constitucional, empresarial y consultorio jurídico.",
    },
    {
      univ: "utp",
      prog: "Derecho",
      unidad: "Facultad de Derecho y Ciencias Humanas",
      enfoque: "Certificaciones progresivas en derecho sustantivo y procesal.",
    },
    {
      univ: "upn",
      prog: "Derecho",
      unidad: "Facultad de Derecho y Ciencias Políticas",
      enfoque: "Derecho corporativo, penal, civil, laboral y litigación oral.",
    },
    {
      univ: "usmp",
      prog: "Derecho",
      unidad: "Facultad de Derecho",
      enfoque: "Reconocida facultad tradicional en derecho civil, penal, corporativo y constitucional.",
    },
    {
      univ: "urp",
      prog: "Derecho y Ciencia Política",
      unidad: "Facultad de Derecho y Ciencia Política",
      enfoque: "Formación jurídica integral con consultorio jurídico y ciencia política.",
    },
    {
      univ: "uc",
      prog: "Derecho",
      unidad: "Facultad de Derecho",
      enfoque: "Derecho corporativo, público, litigación oral y modalidades flexibles.",
    },
    {
      univ: "esan",
      prog: "Derecho",
      unidad: "Facultad de Derecho y Ciencias Sociales",
      enfoque: "Derecho empresarial, corporativo, regulación y litigación moderna.",
    },
    {
      univ: "unfv",
      prog: "Derecho",
      unidad: "Facultad de Derecho y Ciencia Política",
      enfoque: "Derecho constitucional, civil, penal, administrativo y procesal.",
    },
    {
      univ: "unsaac",
      prog: "Derecho",
      unidad: "Área D: Ciencias Sociales y Educación",
      enfoque: "Tradicional facultad cusqueña en derecho público, privado y litigación.",
    },
  ],
  "ciencia-politica": [
    {
      univ: "pucp",
      prog: "Ciencia Política y Gobierno",
      unidad: "Facultad de Ciencias Sociales",
      enfoque:
        "Política comparada, relaciones internacionales, políticas públicas y análisis institucional.",
    },
    {
      univ: "unt",
      prog: "Ciencia Política",
      unidad: "Facultad de Derecho y Ciencia Política",
      enfoque:
        "Gobernabilidad, análisis político, gestión estatal y políticas públicas.",
    },
    {
      univ: "unfv",
      prog: "Ciencia Política",
      unidad: "Facultad de Derecho y Ciencia Política",
      enfoque: "Políticas públicas, relaciones internacionales, gobernabilidad y gestión estatal.",
    },
  ],
  literatura: [
    {
      univ: "pucp",
      prog: "Lingüística y Literatura",
      unidad: "Facultad de Letras y Ciencias Humanas",
      enfoque:
        "Crítica literaria, literatura hispanoamericana y peruana, investigación filológica y editorial.",
    },
    {
      univ: "unsa",
      prog: "Literatura y Lingüística",
      unidad: "Facultad de Filosofía y Humanidades",
      enfoque:
        "Análisis literario, creación textual y estudios lingüísticos.",
    },
    {
      univ: "unt",
      prog: "Lengua y Literatura",
      unidad: "Facultad de Letras y Ciencias Humanas",
      enfoque:
        "Estudios literarios, lingüística y formación humanística regional.",
    },
    {
      univ: "unfv",
      prog: "Literatura",
      unidad: "Facultad de Humanidades",
      enfoque: "Literatura peruana, latinoamericana y universal, teoría y crítica literaria.",
    },
  ],
  filosofia: [
    {
      univ: "pucp",
      prog: "Filosofía",
      unidad: "Facultad de Letras y Ciencias Humanas",
      enfoque:
        "Ética, filosofía política, epistemología e historia del pensamiento occidental y latinoamericano.",
    },
    {
      univ: "unsa",
      prog: "Filosofía",
      unidad: "Facultad de Filosofía y Humanidades",
      enfoque:
        "Pensamiento crítico, ética, lógica y filosofía contemporánea.",
    },
    {
      univ: "unt",
      prog: "Filosofía",
      unidad: "Facultad de Letras y Ciencias Humanas",
      enfoque:
        "Reflexión filosófica, ética aplicada y docencia universitaria.",
    },
    {
      univ: "unfv",
      prog: "Filosofía",
      unidad: "Facultad de Humanidades",
      enfoque: "Historia de la filosofía, lógica, epistemología, ética y filosofía política.",
    },
    {
      univ: "unsaac",
      prog: "Filosofía",
      unidad: "Área D: Ciencias Sociales y Educación",
      enfoque: "Pensamiento filosófico clásico, moderno, ética y filosofía latinoamericana.",
    },
  ],
  linguistica: [
    {
      univ: "pucp",
      prog: "Lingüística y Literatura",
      unidad: "Facultad de Letras y Ciencias Humanas",
      enfoque:
        "Lingüística teórica, lenguas amazónicas y andinas, sociolingüística y pragmática.",
    },
    {
      univ: "unsa",
      prog: "Literatura y Lingüística",
      unidad: "Facultad de Filosofía y Humanidades",
      enfoque:
        "Estudio del lenguaje, gramática, análisis del discurso y literatura.",
    },
    {
      univ: "unfv",
      prog: "Lingüística",
      unidad: "Facultad de Humanidades",
      enfoque: "Lingüística teórica, aplicada, análisis del discurso y lenguas del Perú.",
    },
  ],
  "comunicacion-social": [
    {
      univ: "pucp",
      prog: "Comunicación Audiovisual / Periodismo / Publicidad / para el Desarrollo",
      unidad: "Facultad de Ciencias y Artes de la Comunicación",
      nota: "4 especialidades independientes",
      enfoque:
        "Permite elegir directamente entre Periodismo, Comunicación Audiovisual, Publicidad o para el Desarrollo.",
    },
    {
      univ: "ulima",
      prog: "Comunicación",
      enfoque:
        "Referente en producción audiovisual, periodismo, comunicación corporativa y publicidad.",
    },
    {
      univ: "upc",
      prog: "Comunicación y Periodismo / Audiovisual / Publicidad",
      unidad: "Facultad de Comunicaciones",
      nota: "Varias especialidades",
      enfoque:
        "Laboratorios multimedia y enfoque digital en periodismo, publicidad y medios interactivos.",
    },
    {
      univ: "usil",
      prog: "Comunicaciones",
      enfoque:
        "Orientación global hacia medios digitales, comunicación corporativa y audiovisual.",
    },
    {
      univ: "unsa",
      prog: "Ciencias de la Comunicación",
      unidad: "Facultad de Psicología, Relaciones Industriales y Ciencias de la Comunicación",
      enfoque:
        "Periodismo, relaciones públicas y producción audiovisual regional.",
    },
    {
      univ: "unt",
      prog: "Ciencias de la Comunicación",
      unidad: "Facultad de Educación y Ciencias de la Comunicación",
      enfoque:
        "Periodismo, comunicación para el desarrollo y medios digitales.",
    },
    {
      univ: "ucv",
      prog: "Ciencias de la Comunicación",
      unidad: "Facultad de Derecho y Humanidades",
      enfoque: "Periodismo, comunicación corporativa, audiovisual y medios digitales.",
    },
    {
      univ: "utp",
      prog: "Ciencias de la Comunicación",
      unidad: "Facultad de Derecho y Ciencias Humanas",
      enfoque: "Producción audiovisual, periodismo digital y comunicación corporativa.",
    },
    {
      univ: "upn",
      prog: "Comunicación",
      unidad: "Facultad de Comunicaciones",
      enfoque: "Periodismo, publicidad, comunicación audiovisual y marketing digital.",
    },
    {
      univ: "usmp",
      prog: "Ciencias de la Comunicación",
      unidad: "Facultad de CC. de la Comunicación, Turismo y Psicología",
      enfoque: "Prestigiosa escuela con estudios de TV, radio, cine y relaciones públicas.",
    },
    {
      univ: "uc",
      prog: "Ciencias de la Comunicación",
      unidad: "Facultad de Ciencias Sociales",
      enfoque: "Comunicación corporativa, medios digitales y producción audiovisual.",
    },
    {
      univ: "esan",
      prog: "Comunicación Empresarial y Marketing Digital",
      unidad: "Facultad de Ciencias Económicas y Administrativas",
      nota: "Programa afín",
      enfoque: "Estrategia de comunicación corporativa, reputación y marketing digital.",
    },
    {
      univ: "unfv",
      prog: "Ciencias de la Comunicación",
      unidad: "Facultad de Ciencias Sociales",
      enfoque: "Periodismo, publicidad, relaciones públicas y comunicación audiovisual.",
    },
    {
      univ: "unsaac",
      prog: "Ciencias de la Comunicación",
      unidad: "Área D: Ciencias Sociales y Educación",
      enfoque: "Periodismo, comunicación para el desarrollo y medios audiovisuales.",
    },
  ],
  arte: [
    {
      univ: "pucp",
      prog: "Arte, Moda y Diseño Textil / Escultura / Pintura / Grabado",
      unidad: "Facultad de Arte y Diseño",
      enfoque:
        "Amplio abanico en artes visuales, diseño industrial, gráfico, escultura y pintura.",
    },
    {
      univ: "upc",
      prog: "Artes Contemporáneas",
      enfoque:
        "Producción artística contemporánea, curaduría y medios digitales.",
    },
    {
      univ: "unsa",
      prog: "Artes",
      unidad: "Facultad de Filosofía y Humanidades",
      enfoque:
        "Formación en artes plásticas, música y expresión cultural.",
    },
  ],
  danza: [
    {
      univ: "pucp",
      prog: "Danza",
      unidad: "Facultad de Artes Escénicas",
      enfoque:
        "Interpretación, coreografía, pedagogía y creación escénica contemporánea.",
    },
  ],
  "lenguas-traduccion-e-interpretacion": [
    {
      univ: "upc",
      prog: "Traducción e Interpretación Profesional",
      nota: "Denominación equivalente",
      enfoque:
        "Formación en idiomas, traducción especializada e interpretación simultánea.",
    },
    {
      univ: "ucv",
      prog: "Traducción e Interpretación",
      unidad: "Facultad de Derecho y Humanidades",
      enfoque: "Traducción especializada e interpretación simultánea y consecutiva.",
    },
    {
      univ: "urp",
      prog: "Traducción e Interpretación",
      unidad: "Facultad de Humanidades y Lenguas Modernas",
      enfoque: "Referente nacional en traducción, interpretación y lenguas modernas.",
    },
  ],
  historia: [
    {
      univ: "pucp",
      prog: "Historia",
      unidad: "Facultad de Letras y Ciencias Humanas",
      enfoque:
        "Investigación archivística, historia del Perú, América Latina e historia contemporánea.",
    },
    {
      univ: "unsa",
      prog: "Historia",
      unidad: "Facultad de Ciencias Histórico Sociales",
      enfoque:
        "Patrimonio documental, historia regional del sur y docencia especializada.",
    },
    {
      univ: "unt",
      prog: "Historia",
      unidad: "Facultad de Ciencias Sociales",
      enfoque:
        "Estudio histórico del norte peruano, gestión patrimonial e investigación.",
    },
    {
      univ: "unfv",
      prog: "Historia",
      unidad: "Facultad de Humanidades",
      enfoque: "Historia del Perú, América y universal, archivos e investigación histórica.",
    },
    {
      univ: "unsaac",
      prog: "Historia",
      unidad: "Área D: Ciencias Sociales y Educación",
      enfoque: "Historia andina, colonial, republicana y gestión de archivos históricos.",
    },
  ],
  sociologia: [
    {
      univ: "pucp",
      prog: "Sociología",
      unidad: "Facultad de Ciencias Sociales",
      enfoque:
        "Análisis social cuantitativo y cualitativo, desarrollo, cultura y políticas públicas.",
    },
    {
      univ: "unsa",
      prog: "Sociología",
      unidad: "Facultad de Ciencias Histórico Sociales",
      enfoque:
        "Investigación social aplicada a desarrollo territorial, conflictos y políticas locales.",
    },
    {
      univ: "unfv",
      prog: "Sociología",
      unidad: "Facultad de Ciencias Sociales",
      enfoque: "Análisis social, desarrollo urbano, investigación cualitativa y políticas públicas.",
    },
  ],
  antropologia: [
    {
      univ: "pucp",
      prog: "Antropología",
      unidad: "Facultad de Ciencias Sociales",
      enfoque:
        "Etnografía, antropología cultural, interculturalidad y estudios amazónicos y andinos.",
    },
    {
      univ: "unsa",
      prog: "Antropología",
      unidad: "Facultad de Ciencias Histórico Sociales",
      enfoque:
        "Estudios socioculturales andinos, gestión cultural y desarrollo comunitario.",
    },
    {
      univ: "unt",
      prog: "Antropología",
      unidad: "Facultad de Ciencias Sociales",
      enfoque:
        "Investigación social y cultural aplicada a comunidades del norte del Perú.",
    },
    {
      univ: "unfv",
      prog: "Antropología",
      unidad: "Facultad de Humanidades",
      enfoque: "Antropología social, cultural, interculturalidad y estudios del desarrollo.",
    },
    {
      univ: "unsaac",
      prog: "Antropología",
      unidad: "Área D: Ciencias Sociales y Educación",
      enfoque: "Tradición destacada en antropología andina, cultura y desarrollo social.",
    },
  ],
  arqueologia: [
    {
      univ: "pucp",
      prog: "Arqueología",
      unidad: "Facultad de Letras y Ciencias Humanas",
      enfoque:
        "Excavación científica, bioarqueología, arqueometría y gestión del patrimonio arqueológico.",
    },
    {
      univ: "unt",
      prog: "Arqueología",
      unidad: "Facultad de Ciencias Sociales",
      enfoque:
        "Sólida práctica en sitios costeros y andinos clave del norte del Perú.",
    },
    {
      univ: "unfv",
      prog: "Arqueología",
      unidad: "Facultad de Humanidades",
      enfoque: "Excavación arqueológica, patrimonio prehispánico y conservación.",
    },
    {
      univ: "unsaac",
      prog: "Arqueología",
      unidad: "Área D: Ciencias Sociales y Educación",
      enfoque: "Investigación y conservación del patrimonio arqueológico inca y prehispánico.",
    },
  ],
  "trabajo-social": [
    {
      univ: "unt",
      prog: "Trabajo Social",
      unidad: "Facultad de Ciencias Sociales",
      enfoque:
        "Intervención social, bienestar familiar, políticas públicas y desarrollo comunitario.",
    },
    {
      univ: "unfv",
      prog: "Trabajo Social",
      unidad: "Facultad de Ciencias Sociales",
      enfoque: "Bienestar social, gestión de programas sociales y atención comunitaria.",
    },
  ],
  geografia: [
    {
      univ: "pucp",
      prog: "Geografía y Medio Ambiente",
      unidad: "Facultad de Letras y Ciencias Humanas",
      enfoque:
        "Estudios territoriales, cambio climático, planificación urbana y sistemas de información geográfica.",
    },
  ],
  "educacion-inicial": [
    {
      univ: "pucp",
      prog: "Educación Inicial",
      unidad: "Facultad de Educación",
      enfoque:
        "Pedagogía de la primera infancia, innovación didáctica y práctica docente temprana.",
    },
    {
      univ: "upch",
      prog: "Educación Inicial",
      enfoque:
        "Enfoque neuroeducativo y desarrollo integral de la primera infancia.",
    },
    {
      univ: "unt",
      prog: "Educación Inicial",
      unidad: "Facultad de Educación y Ciencias de la Comunicación",
      enfoque:
        "Formación docente pública orientada al desarrollo infantil integral.",
    },
    {
      univ: "ucv",
      prog: "Educación Inicial",
      unidad: "Facultad de Derecho y Humanidades",
      enfoque: "Pedagogía infantil, desarrollo temprano y gestión educativa.",
    },
    {
      univ: "utp",
      prog: "Educación Inicial",
      unidad: "Facultad de Derecho y Ciencias Humanas",
      enfoque: "Diseño didáctico para la primera infancia e innovación pedagógica.",
    },
    {
      univ: "upn",
      prog: "Educación Inicial",
      unidad: "Facultad de Educación",
      enfoque: "Aprendizaje lúdico, estimulación temprana y neuroeducación.",
    },
    {
      univ: "unfv",
      prog: "Educación Inicial",
      unidad: "Facultad de Educación",
      enfoque: "Formación pública en pedagogía de la primera infancia.",
    },
  ],
  "educacion-primaria": [
    {
      univ: "pucp",
      prog: "Educación Primaria",
      unidad: "Facultad de Educación",
      enfoque:
        "Didáctica contemporánea, investigación educativa y diseño curricular.",
    },
    {
      univ: "upch",
      prog: "Educación Primaria",
      enfoque:
        "Integración de ciencias de la educación, innovación pedagógica e inclusión.",
    },
    {
      univ: "unt",
      prog: "Educación Primaria",
      unidad: "Facultad de Educación y Ciencias de la Comunicación",
      enfoque:
        "Formación pedagógica y gestión de aprendizajes en educación básica.",
    },
    {
      univ: "ucv",
      prog: "Educación Primaria",
      unidad: "Facultad de Derecho y Humanidades",
      enfoque: "Didáctica integral, evaluación formativa y gestión escolar.",
    },
    {
      univ: "utp",
      prog: "Educación Primaria",
      unidad: "Facultad de Derecho y Ciencias Humanas",
      enfoque: "Innovación educativa y gestión del aprendizaje en primaria.",
    },
    {
      univ: "upn",
      prog: "Educación Primaria",
      unidad: "Facultad de Educación",
      enfoque: "Metodologías activas, tecnología educativa y diseño curricular.",
    },
    {
      univ: "unfv",
      prog: "Educación Primaria",
      unidad: "Facultad de Educación",
      enfoque: "Formación pública en docencia y pedagogía de educación primaria.",
    },
  ],
  "educacion-secundaria": [
    {
      univ: "pucp",
      prog: "Educación Secundaria",
      unidad: "Facultad de Educación",
      enfoque:
        "Especialización disciplinar y didáctica para educación secundaria.",
    },
    {
      univ: "unt",
      prog: "Educación Secundaria",
      unidad: "Facultad de Educación y Ciencias de la Comunicación",
      enfoque:
        "Múltiples especialidades científicas y humanísticas para docencia secundaria.",
    },
    {
      univ: "unfv",
      prog: "Educación Secundaria",
      unidad: "Facultad de Educación",
      enfoque: "Especialidades en Matemática y Física, Lengua y Literatura, Computación, Inglés y más.",
    },
    {
      univ: "unsaac",
      prog: "Educación",
      unidad: "Área D: Ciencias Sociales y Educación",
      enfoque: "Especialidades en Matemática y Física, Ciencias Sociales, Lengua y Literatura y más.",
    },
  ],
};

/**
 * Devuelve la lista ordenada de universidades verificadas que ofrecen una carrera dada.
 * Siempre incluye primero a UNMSM (donde MATHUB tiene la malla interactiva cargada).
 */
export function obtenerOfertasPorCarrera(
  carrera: Carrera
): OfertaUniversidadCarrera[] {
  const unmsm = UNIV_BY_ID.unmsm;
  const ofertaBaseUnmsm: OfertaUniversidadCarrera = {
    universidad: unmsm,
    nombre_programa: carrera.nombre,
    enfoque:
      carrera.perfil_egreso ||
      carrera.descripcion ||
      "Malla curricular interactiva disponible directamente en MATHUB.",
    url_oficial: "https://www.unmsm.edu.pe",
    tiene_malla_local: true,
  };

  const externasRaw = OFERTAS_EXTERNAS_POR_CARRERA[carrera.id] || [];
  const externas: OfertaUniversidadCarrera[] = [];
  for (const entry of externasRaw) {
    const u = UNIV_BY_ID[entry.univ];
    if (!u) continue;
    const item: OfertaUniversidadCarrera = {
      universidad: u,
      nombre_programa: entry.prog || carrera.nombre,
      enfoque: entry.enfoque || u.enfoque_resumen,
      url_oficial: entry.url || u.url_carreras || u.sitio_web,
      tiene_malla_local: false,
    };
    if (entry.unidad) item.unidad_academica = entry.unidad;
    if (entry.nota) item.nota_equivalencia = entry.nota;
    externas.push(item);
  }

  return [ofertaBaseUnmsm, ...externas];
}

export function carreraDisponibleEnUniversidad(
  carrera: Carrera,
  universidadId: string
): boolean {
  if (universidadId === "TODAS" || universidadId === "unmsm") return true;
  const ofertas = OFERTAS_EXTERNAS_POR_CARRERA[carrera.id] || [];
  return ofertas.some((o) => o.univ === universidadId);
}

export function contarUniversidadesDeArea(carrerasArea: Carrera[]): number {
  const ids = new Set<string>();
  for (const car of carrerasArea) {
    for (const o of obtenerOfertasPorCarrera(car)) {
      ids.add(o.universidad.id);
    }
  }
  return ids.size;
}
