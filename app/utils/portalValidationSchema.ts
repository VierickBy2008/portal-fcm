import { z } from "zod";

const SAFE_DATA_IMAGE_REGEX = /^data:image\/(png|jpeg|jpg|webp|avif);base64,[A-Za-z0-9+/=]+$/i;
const SAFE_DATA_PDF_REGEX = /^data:application\/pdf;base64,[A-Za-z0-9+/=]+$/i;
const HEX_COLOR_REGEX = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;
const STRICT_EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function isSafeRelativePath(val: string): boolean {
  return (
    val.startsWith("/") &&
    !val.startsWith("//") &&
    !val.startsWith("/\\") &&
    !/[\u0000-\u001F\u007F"<>`\\]/.test(val)
  );
}

function isSafeHttpsUrl(val: string): boolean {
  try {
    const parsed = new URL(val);
    if (parsed.protocol === "https:") {
      return Boolean(parsed.hostname) && !parsed.username && !parsed.password;
    }
    if (
      parsed.protocol === "http:" &&
      process.env.NODE_ENV !== "production" &&
      (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1")
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

function hasValidBase64MagicBytes(dataUri: string, kind: "image" | "pdf"): boolean {
  const commaIdx = dataUri.indexOf(",");
  if (commaIdx === -1) return false;
  const b64Head = dataUri.slice(commaIdx + 1, commaIdx + 48);
  let bytes: Buffer;
  try {
    bytes = Buffer.from(b64Head, "base64");
  } catch {
    return false;
  }
  if (bytes.length < 5) return false;
  if (kind === "pdf") {
    return (
      bytes[0] === 0x25 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x44 &&
      bytes[3] === 0x46 &&
      bytes[4] === 0x2d
    );
  }
  // PNG
  if (bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
    return true;
  }
  // JPEG
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return true;
  }
  // WEBP
  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return true;
  }
  // AVIF (ftypavif)
  if (
    bytes.length >= 12 &&
    bytes[4] === 0x66 &&
    bytes[5] === 0x74 &&
    bytes[6] === 0x79 &&
    bytes[7] === 0x70 &&
    bytes[8] === 0x61 &&
    bytes[9] === 0x76 &&
    bytes[10] === 0x69 &&
    bytes[11] === 0x66
  ) {
    return true;
  }
  return false;
}

/**
 * URL estricta para hipervínculos externos/internos (NUNCA permite data:, javascript:, http:// o //).
 */
export const urlHttpSeguraSchema = z
  .string()
  .max(2048)
  .refine(
    (val) => {
      const trimmed = val.trim();
      if (trimmed === "") return true;
      return isSafeHttpsUrl(trimmed) || isSafeRelativePath(trimmed);
    },
    { message: "El enlace debe ser una URL https:// válida o una ruta interna segura." }
  );

/**
 * URL para imágenes (https://, ruta interna segura sin //, o data:image raster verificado por magic bytes).
 */
export const urlImagenSeguraSchema = z
  .string()
  .max(4_000_000)
  .refine(
    (val) => {
      const trimmed = val.trim();
      if (trimmed === "") return true;
      if (isSafeHttpsUrl(trimmed) || isSafeRelativePath(trimmed)) return true;
      if (SAFE_DATA_IMAGE_REGEX.test(trimmed)) {
        return hasValidBase64MagicBytes(trimmed, "image");
      }
      return false;
    },
    { message: "La imagen debe ser https://, ruta interna o imagen raster base64 válida (sin SVG)." }
  );

/**
 * URL para documentos PDF (https://, ruta interna segura sin //, o data:application/pdf verificado por %PDF-).
 */
export const urlPdfSeguraSchema = z
  .string()
  .max(4_000_000)
  .refine(
    (val) => {
      const trimmed = val.trim();
      if (trimmed === "") return true;
      if (isSafeHttpsUrl(trimmed) || isSafeRelativePath(trimmed)) return true;
      if (SAFE_DATA_PDF_REGEX.test(trimmed)) {
        return hasValidBase64MagicBytes(trimmed, "pdf");
      }
      return false;
    },
    { message: "El PDF debe ser https://, ruta interna o data:application/pdf base64 válido." }
  );

export const colorHexSchema = z
  .string()
  .max(20)
  .refine((v) => v.trim() === "" || HEX_COLOR_REGEX.test(v.trim()), {
    message: "Color hexadecimal inválido (usa formato #RGB o #RRGGBB).",
  });

export const carreraSchema = z.object({
  id: z.string().min(1).max(120),
  codigo_escuela: z.string().min(1).max(40),
  nombre: z.string().min(1).max(160),
  area_id: z.string().max(80).optional(),
  facultad_id: z.string().max(120).optional(),
  color_tema: z.enum(["blue", "red", "orange", "emerald", "purple", "teal", "indigo"]).optional(),
  grado_academico: z.string().min(1).max(160),
  titulo_profesional: z.string().min(1).max(160),
  descripcion: z.string().max(5000).optional(),
  perfil_egreso: z.string().max(5000).optional(),
  vision_carrera: z.string().max(5000).optional(),
  campo_laboral: z.string().max(5000).optional(),
  por_que_estudiar: z.string().max(5000).optional(),
  imagen_referencial_url: urlImagenSeguraSchema.optional().default(""),
  triptico_pdf_url: urlPdfSeguraSchema.optional().default(""),
  triptico_nombre_archivo: z.string().max(200).optional(),
  poster_pdf_url: urlPdfSeguraSchema.optional(),
  poster_nombre_archivo: z.string().max(200).optional(),
  subtitulo_bento: z.string().max(300).optional(),
  pilares_bento: z.array(z.string().min(1).max(200)).max(20).optional(),
  creditos_bento: z.coerce.number().min(100).max(500).optional(),
  duracion_bento: z.string().max(100).optional(),
  plan_estudios_anio: z.string().max(40).optional(),
});

// Alineado 1:1 con ActividadCalendario en app/types/portal.ts
export const actividadCalendarioSchema = z.object({
  id: z.string().min(1).max(120),
  semestre: z.enum(["2026-I", "2026-II"]),
  actividad: z.string().min(1, "La actividad no puede estar vacía").max(500),
  fecha: z.string().min(1, "La fecha no puede estar vacía").max(160),
  categoria: z
    .enum(["matricula", "evaluacion", "clases", "actas", "tramite"])
    .optional(),
  destacado: z.boolean().optional(),
});

// Alineado 1:1 con CalendarioSemestralConfig en app/types/portal.ts
export const calendarioConfigSchema = z.object({
  titulo: z.string().min(1).max(240),
  subtitulo: z.string().max(400),
  semestre_activo_default: z.enum(["2026-I", "2026-II", "ambos"]),
  actividades: z.array(actividadCalendarioSchema).max(200),
  nota_pie_1: z.string().max(500),
  nota_pie_2: z.string().max(500),
  nota_pie_3: z.string().max(500),
});

export const noticiaSchema = z.object({
  id: z.string().min(1).max(120),
  titulo: z.string().min(1).max(400),
  resumen: z.string().max(2000).optional(),
  contenido: z.string().min(1).max(30000),
  categoria: z.string().min(1).max(120),
  imagen_url: urlImagenSeguraSchema,
  fecha_publicacion: z.string().min(1).max(120),
  destacado: z.boolean(),
  en_carrusel_principal: z.boolean().optional(),
  color_fondo: colorHexSchema.optional(),
  fecha_evento: z.string().max(120).optional(),
  lugar: z.string().max(240).optional(),
  modalidad: z.string().max(120).optional(),
  dirigido_a: z.string().max(240).optional(),
  enlace_inscripcion: urlHttpSeguraSchema.optional(),
  fondo_imagen_url: urlImagenSeguraSchema.optional(),
  fondo_blur: z.number().min(0).max(40).optional(),
  fondo_overlay_opacity: z.number().min(0).max(100).optional(),
  fondo_overlay_color: colorHexSchema.optional(),
  auto_publicado: z.boolean().optional(),
  origen_rss_guid: z.string().max(600).optional(),
});

export const docenteSchema = z.object({
  id: z.string().min(1).max(120),
  nombre_completo: z.string().min(1).max(200),
  grado_academico: z.string().max(40),
  categoria_docente: z.string().min(1).max(80),
  condicion: z.string().min(1).max(80),
  universidad_id: z.string().max(80).optional(),
  universidad: z.string().max(160).optional(),
  carrera_id: z.string().min(1).max(120),
  especialidad: z.string().min(1).max(400),
  lineas_investigacion: z.string().max(1000),
  cursos_dictados: z.array(z.string().max(200)).max(60),
  correo: z
    .string()
    .max(160)
    .refine((v) => v.trim() === "" || v.trim() === "-" || STRICT_EMAIL_REGEX.test(v.trim()), {
      message: "Correo electrónico docente inválido.",
    }),
  horario_asesoria: z.string().max(240),
  foto_url: urlImagenSeguraSchema,
  cti_vitae_url: urlHttpSeguraSchema.optional(),
  orcid_url: urlHttpSeguraSchema.optional(),
  google_scholar_url: urlHttpSeguraSchema.optional(),
  linkedin_url: urlHttpSeguraSchema.optional(),
  scopus_url: urlHttpSeguraSchema.optional(),
  researchgate_url: urlHttpSeguraSchema.optional(),
  perfil_institucional_url: urlHttpSeguraSchema.optional(),
  departamento: z.string().max(200).optional(),
  rol_institucional: z.string().max(200).optional(),
  h_index: z.number().min(0).max(500).optional(),
  obras_count: z.number().min(0).max(50000).optional(),
  citaciones_count: z.number().min(0).max(5000000).optional(),
  es_externo_verificado: z.boolean().optional(),
  fuente_verificacion: z.string().max(120).optional(),
});

export const materialSchema = z.object({
  id: z.string().min(1).max(120),
  titulo: z.string().min(1).max(240),
  carrera_id: z.string().min(1).max(120),
  ciclo: z.coerce.number().int().min(1).max(14).optional(),
  curso_id: z.string().min(1).max(120),
  tipo_archivo: z.string().min(1).max(60),
  docente: z.string().max(200),
  autor_alias: z.string().max(120),
  fecha_subida: z.string().max(80).optional(),
  url_archivo: urlHttpSeguraSchema,
  estado: z.enum(["aprobado", "pendiente", "rechazado"]),
});

export const orgulloSchema = z.object({
  id: z.string().min(1).max(120),
  titulo: z.string().min(1).max(300),
  subtitulo_categoria: z.string().max(200).optional(),
  estudiante: z.string().max(240).optional(),
  universidad: z.string().max(240).optional(),
  carrera_id: z.string().min(1).max(120),
  carrera_nombre: z.string().max(240).optional(),
  descripcion: z.string().max(4000).optional(),
  foto_url: urlImagenSeguraSchema,
  tipo_tarjeta: z.enum(["afiche", "estudiante", "delegacion"]).optional(),
  enlace_nota: urlHttpSeguraSchema.optional(),
  anio: z.string().max(20).optional(),
  destacado: z.boolean().optional(),
  auto_publicado: z.boolean().optional(),
  fecha_publicacion: z.string().max(60).optional(),
  origen_rss_guid: z.string().max(500).optional(),
});

// Alineado 1:1 con DocumentoTransparencia en app/types/portal.ts
export const transparenciaSchema = z.object({
  id: z.string().min(1).max(120),
  codigo: z.string().max(120).optional(),
  titulo: z.string().min(1).max(300),
  categoria: z.string().min(1).max(160),
  anio: z.coerce.number().int().min(1990).max(2100),
  dependencia: z.string().max(200).optional(),
  fecha: z.string().min(1).max(80),
  tamano_archivo: z.string().max(60).optional(),
  url_pdf: urlPdfSeguraSchema,
  sumilla: z.string().max(2000).optional(),
});

export const resenaDocenteSchema = z.object({
  id: z.string().min(1).max(120),
  docente_id: z.string().min(1).max(120),
  puntuacion: z.coerce.number().min(1).max(5),
  comentario: z.string().max(1200),
  curso: z.string().max(200),
  autor_alias: z.string().max(120),
  fecha: z.string().max(80),
  estado: z.enum(["aprobado", "pendiente"]),
});

export const cursoMallaSchema = z.object({
  id: z.string().min(1).max(120),
  carrera_id: z.string().min(1).max(120),
  ciclo: z.coerce.number().int().min(1).max(14),
  codigo: z.string().min(1).max(40),
  nombre_curso: z.string().min(1).max(240),
  creditos: z.coerce.number().min(0).max(30),
  tipo_curso: z.enum(["O", "E"]),
  prerequisitos: z.array(z.string().max(120)).max(20),
});

export const ticketSoporteSchema = z.object({
  id: z.string().min(1).max(120),
  nombre: z.string().min(1).max(160),
  email: z.string().max(160).refine((v) => STRICT_EMAIL_REGEX.test(v.trim()), {
    message: "Correo electrónico de ticket inválido.",
  }),
  asunto: z.string().min(1).max(240),
  mensaje: z.string().min(1).max(4000),
  fecha: z.string().max(120),
  estado_atencion: z.enum(["pendiente", "en_proceso", "resuelto"]),
});

const faqAsistenteSchema = z.object({
  id: z.string().min(1).max(120),
  pregunta: z.string().min(1).max(400),
  palabras_clave: z.string().max(400),
  respuesta: z.string().min(1).max(3000),
  categoria: z.enum([
    "Matrícula",
    "Mallas y Cursos",
    "Trámites y Grados",
    "Servicios FCM",
    "General",
  ]),
  enlace_accion: urlHttpSeguraSchema.optional(),
  texto_enlace: z.string().max(160).optional(),
});

export const asistenteIaConfigSchema = z.object({
  habilitado: z.boolean(),
  nombre_bot: z.string().min(1).max(120),
  subtitulo_bot: z.string().max(240),
  mensaje_bienvenida: z.string().max(1000),
  preguntas_rapidas: z.array(z.string().max(240)).max(20),
  faqs: z.array(faqAsistenteSchema).max(200),
});

const heroBentoConfigSchema = z.object({
  hero_bg_url: urlImagenSeguraSchema,
  hero_blur: z.coerce.number().min(0).max(40),
  hero_overlay_opacity: z.coerce.number().min(0).max(100),
  hero_overlay_color: colorHexSchema,
  subtitulo_superior: z.string().max(240),
  titulo_principal: z.string().max(300),
});

const heroHarvardConfigSchema = z.object({
  hero_bg_url: urlImagenSeguraSchema,
  hero_blur: z.coerce.number().min(0).max(40),
  hero_overlay_opacity: z.coerce.number().min(0).max(100),
  hero_overlay_color: colorHexSchema,
  lema_institucional: z.string().max(240),
  subtitulo_escuela: z.string().max(240),
  titulo_editorial: z.string().max(300),
  cita_decanato: z.string().max(500),
});

const heroAcademicoConfigSchema = z.object({
  hero_bg_url: urlImagenSeguraSchema,
  hero_blur: z.coerce.number().min(0).max(40),
  hero_overlay_opacity: z.coerce.number().min(0).max(100),
  hero_overlay_color: colorHexSchema,
  etiqueta_campus: z.string().max(200),
  titulo_principal: z.string().max(300),
  descripcion_campus: z.string().max(1000),
  color_acento_principal: colorHexSchema.optional(),
  titulo_tablero: z.string().max(200).optional(),
  estado_tablero: z.string().max(200).optional(),
  metricas_personalizadas: z
    .array(z.object({ label: z.string().max(120), valor: z.string().max(60) }))
    .max(12)
    .optional(),
  metrica_1_valor: z.string().max(60).optional(),
  metrica_1_label: z.string().max(120).optional(),
  metrica_2_valor: z.string().max(60).optional(),
  metrica_2_label: z.string().max(120).optional(),
  metrica_3_valor: z.string().max(60).optional(),
  metrica_3_label: z.string().max(120).optional(),
  metrica_4_valor: z.string().max(60).optional(),
  metrica_4_label: z.string().max(120).optional(),
  noticia_principal_id: z.string().max(120).optional(),
  noticia_secundaria_1_id: z.string().max(120).optional(),
  noticia_secundaria_2_id: z.string().max(120).optional(),
});

const imagenStorageItemSchema = z.object({
  id: z
    .string()
    .min(1)
    .max(120)
    .refine((v) => !v.startsWith("__fcm_"), {
      message: "Las claves internas __fcm_* son gestionadas exclusivamente por el servidor.",
    }),
  nombre_archivo: z.string().min(1).max(240),
  categoria: z.string().min(1).max(120),
  url_publica: urlImagenSeguraSchema,
  tamano_kb: z.string().max(60),
  fecha_subida: z.string().max(80),
});

// Permitir metadatos de respaldo internos solo cuando tengan una forma estrictamente validada
const storageDataEntrySchema = z.union([
  imagenStorageItemSchema,
  z.object({
    id: z.literal("__fcm_orgullo_config__"),
    orgullo_items: z.array(orgulloSchema).max(500),
  }),
  z.object({
    id: z.literal("__fcm_transparencia_config__"),
    documentos: z.array(transparenciaSchema).max(500),
  }),
  z.object({
    id: z.literal("__fcm_calendario_config__"),
    calendario_config: calendarioConfigSchema,
  }),
  z.object({
    id: z.literal("__fcm_asistente_ia_config__"),
    asistente_config: asistenteIaConfigSchema,
  }),
]);

const accesibilidadConfigSchema = z
  .object({
    habilitado: z.boolean(),
    mostrar_lector_voz: z.boolean(),
    mostrar_alto_contraste: z.boolean(),
    mostrar_escala_grises: z.boolean(),
    mostrar_reduccion_animaciones: z.boolean(),
    texto_lectura_institucional: z.string().max(2000),
    tipografia_activa: z.enum(["inter", "merriweather", "outfit", "atkinson"]).optional(),
    diseno_portada_activo: z
      .enum(["bento_moderno", "harvard_editorial", "academico_moderno"])
      .optional(),
    hero_config_bento: heroBentoConfigSchema.optional(),
    hero_config_harvard: heroHarvardConfigSchema.optional(),
    hero_config_academico: heroAcademicoConfigSchema.optional(),
    tutorias_ia_config: z.record(z.string(), z.unknown()).optional(),
    modo_avance_1: z.boolean().optional(),
    estructura_unmsm: z.record(z.string(), z.unknown()).optional(),
  })
  .strict();

// Esquema raíz estricto: Zod descarta automáticamente cualquier clave no listada
export const portalConfigSyncSchema = z.object({
  logo_url: urlImagenSeguraSchema.optional(),
  hero_bg_url: urlImagenSeguraSchema.optional(),
  hero_blur: z.coerce.number().min(0).max(40).optional(),
  hero_overlay_opacity: z.coerce.number().min(0).max(100).optional(),
  hero_overlay_color: colorHexSchema.optional(),
  carreras_data: z.array(carreraSchema).max(200).optional(),
  calendario_data: calendarioConfigSchema.optional(),
  noticias_data: z.array(noticiaSchema).max(500).optional(),
  docentes_data: z.array(docenteSchema).max(500).optional(),
  materiales_data: z.array(materialSchema).max(1000).optional(),
  orgullo_data: z.array(orgulloSchema).max(500).optional(),
  transparencia_data: z.array(transparenciaSchema).max(500).optional(),
  resenas_docentes: z.array(resenaDocenteSchema).max(1000).optional(),
  malla_data: z.array(cursoMallaSchema).max(10000).optional(),
  tickets_data: z.array(ticketSoporteSchema).max(1000).optional(),
  storage_data: z.array(storageDataEntrySchema).max(500).optional(),
  asistente_ia_data: asistenteIaConfigSchema.optional(),
  accesibilidad_data: accesibilidadConfigSchema.optional(),
  tipografia_activa: z
    .enum(["inter", "merriweather", "outfit", "atkinson"])
    .optional(),
  diseno_portada_activo: z
    .enum(["bento_moderno", "harvard_editorial", "academico_moderno"])
    .optional(),
  hero_config_bento: heroBentoConfigSchema.optional(),
  hero_config_harvard: heroHarvardConfigSchema.optional(),
  hero_config_academico: heroAcademicoConfigSchema.optional(),
});
