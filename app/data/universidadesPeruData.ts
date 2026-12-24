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
  ],
  obstetricia: [
    {
      univ: "upch",
      prog: "Obstetricia",
      enfoque:
        "Enfoque científico en salud sexual y reproductiva, atención materno-perinatal e investigación.",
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
  ],
  "trabajo-social": [
    {
      univ: "unt",
      prog: "Trabajo Social",
      unidad: "Facultad de Ciencias Sociales",
      enfoque:
        "Intervención social, bienestar familiar, políticas públicas y desarrollo comunitario.",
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
