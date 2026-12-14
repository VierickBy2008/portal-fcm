import type { TesisItem, OtroRecursoItem } from "@/app/types/portal";

/**
 * Registros iniciales verificados (enlaces oficiales reales) usados como respaldo
 * cuando aún no se ejecuta la migración SQL de fcm_tesis / fcm_otros_recursos.
 * En cuanto Supabase tenga las tablas migradas y cosechadas, los datos en vivo tienen prioridad.
 */
export const TESIS_INICIALES_VERIFICADAS: TesisItem[] = [
  {
    id: "tes-seed-unmsm-15058",
    titulo:
      "Segmentación de la cartera de clientes de una entidad financiera utilizando máquina de soporte vectorial",
    autores: ["Favarato Fraguela, Paola"],
    asesores: ["Luyo Sánchez, José Raúl"],
    universidad: "Universidad Nacional Mayor de San Marcos",
    facultad_escuela: "Facultad de Ciencias Matemáticas • Computación Científica",
    grado: "Título Profesional",
    anio: 2011,
    area_conocimiento: "Computación Científica",
    temas: [
      "Máquinas de soporte vectorial",
      "Inteligencia Artificial",
      "Redes Neuronales",
      "Finanzas Cuantitativas",
    ],
    resumen_original:
      "Tesis registrada en Cybertesis UNMSM sobre segmentación de clientes en entidades financieras mediante máquinas de soporte vectorial y modelos matemáticos de aprendizaje automático.",
    resumen_ia:
      "Aplica máquinas de soporte vectorial (SVM) y modelos matemáticos de inteligencia artificial para clasificar y segmentar la cartera de clientes en el sector financiero.",
    url_oficial: "https://hdl.handle.net/20.500.12672/15058",
    doi_o_handle: "20.500.12672/15058",
    fuente: "cybertesis_unmsm",
    estado: "aprobado",
    aportado_por: "Cybertesis UNMSM (Verificado)",
    created_at: "2026-01-10T00:00:00.000Z",
  },
];

export const OTROS_RECURSOS_INICIALES: OtroRecursoItem[] = [
  {
    id: "rec-seed-cybertesis-portal",
    titulo: "Cybertesis UNMSM — Repositorio Oficial de Tesis Digitales",
    categoria: "Guía / Manual",
    autores: ["Sistema de Bibliotecas y Biblioteca Central UNMSM"],
    institucion: "Universidad Nacional Mayor de San Marcos",
    anio: 2026,
    temas: ["Tesis UNMSM", "Acceso Abierto", "Investigación"],
    descripcion:
      "Portal institucional oficial donde se alojan las tesis de pregrado y posgrado de todas las facultades de la Universidad Nacional Mayor de San Marcos.",
    url_externa: "https://cybertesis.unmsm.edu.pe/",
    fuente: "admin",
    estado: "aprobado",
    aportado_por: "Administración MATHUB",
    created_at: "2026-01-10T00:00:00.000Z",
  },
  {
    id: "rec-seed-alicia-concytec",
    titulo: "ALICIA CONCYTEC — Acceso Libre a Información Científica para la Innovación",
    categoria: "Guía / Manual",
    autores: ["CONCYTEC Perú"],
    institucion: "Consejo Nacional de Ciencia, Tecnología e Innovación Tecnológica",
    anio: 2026,
    temas: ["Repositorio Nacional", "Tesis Perú", "Artículos Científicos"],
    descripcion:
      "Repositorio nacional digital que reúne tesis, artículos, libros y conjuntos de datos de acceso abierto de universidades peruanas.",
    url_externa: "https://alicia.concytec.gob.pe/",
    fuente: "admin",
    estado: "aprobado",
    aportado_por: "Administración MATHUB",
    created_at: "2026-01-10T00:00:00.000Z",
  },
  {
    id: "rec-seed-openalex",
    titulo: "OpenAlex — Catálogo Abierto Global de Artículos y Datasets Académicos",
    categoria: "Dataset",
    autores: ["OurResearch"],
    institucion: "OpenAlex",
    anio: 2026,
    temas: ["Open Access", "Ciencia de Datos", "Bibliometría"],
    descripcion:
      "Base de conocimiento bibliográfico abierta con millones de artículos científicos, autores, instituciones y citas consultables por tema y universidad.",
    url_externa: "https://openalex.org/",
    fuente: "admin",
    estado: "aprobado",
    aportado_por: "Administración MATHUB",
    created_at: "2026-01-10T00:00:00.000Z",
  },
];
