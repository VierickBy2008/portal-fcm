import { z } from "zod";

const SAFE_DATA_IMAGE_REGEX = /^data:image\/(png|jpeg|jpg|webp|avif);base64,[A-Za-z0-9+/=]+$/i;
const SAFE_DATA_PDF_REGEX = /^data:application\/pdf;base64,[A-Za-z0-9+/=]+$/i;

/**
 * Valida URLs multimedia seguras:
 * - Solo https://, http:// (solo dev/legado), rutas relativas "/" o
 * - data: estrictamente restringido a imágenes raster (PNG/JPG/WEBP/AVIF) o PDF en base64.
 * Bloquea javascript:, vbscript:, data:text/html y data:image/svg+xml.
 */
const urlMultimediaSchema = z
  .string()
  .max(4_000_000)
  .refine(
    (val) => {
      const trimmed = val.trim();
      if (trimmed === "") return true;
      if (trimmed.startsWith("https://") || trimmed.startsWith("http://") || trimmed.startsWith("/")) {
        return true;
      }
      if (SAFE_DATA_IMAGE_REGEX.test(trimmed) || SAFE_DATA_PDF_REGEX.test(trimmed)) {
        return true;
      }
      return false;
    },
    {
      message:
        "La URL multimedia debe ser https://, ruta interna o imagen/PDF base64 válido (se bloquea SVG/HTML inline).",
    }
  );

export const carreraSchema = z
  .object({
    id: z.string().min(1).max(120),
    codigo_escuela: z.string().min(1).max(40),
    nombre: z.string().min(1).max(160),
    area_id: z.string().max(80).optional(),
    facultad_id: z.string().max(120).optional(),
    color_tema: z.string().max(30).optional(),
    grado_academico: z.string().min(1).max(160),
    titulo_profesional: z.string().min(1).max(160),
    descripcion: z.string().optional(),
    perfil_egreso: z.string().optional(),
    vision_carrera: z.string().optional(),
    campo_laboral: z.string().optional(),
    por_que_estudiar: z.string().optional(),
    imagen_referencial_url: urlMultimediaSchema.optional().default(""),
    triptico_pdf_url: urlMultimediaSchema.optional().default(""),
    poster_pdf_url: urlMultimediaSchema.optional(),
    subtitulo_bento: z.string().optional(),
    pilares_bento: z.array(z.string().min(1)).optional(),
    creditos_bento: z.number().min(100).max(500).optional(),
    duracion_bento: z.string().optional(),
    plan_estudios_anio: z.string().optional(),
  })
  .passthrough();

export const actividadCalendarioSchema = z
  .object({
    id: z.string().min(1),
    titulo: z.string().min(1, "El título de la actividad no puede estar vacío"),
    fecha: z.string().min(1, "La fecha de la actividad no puede estar vacía"),
    semestre: z.enum(["2026-I", "2026-II"]),
    categoria: z.enum([
      "matricula",
      "clases",
      "examenes",
      "tramites",
      "institucional",
    ]),
    descripcion: z.string(),
    destacado: z.boolean().optional(),
  })
  .passthrough();

export const calendarioConfigSchema = z
  .object({
    semestre_activo: z.enum(["2026-I", "2026-II"]),
    titulo_seccion: z.string().min(1),
    subtitulo_seccion: z.string(),
    resolucion_decanal: z.string(),
    pdf_oficial_url: urlMultimediaSchema.optional(),
    actividades: z.array(actividadCalendarioSchema),
  })
  .passthrough();

export const noticiaSchema = z
  .object({
    id: z.string().min(1),
    titulo: z.string().min(1),
    resumen: z.string().optional(),
    contenido: z.string().min(1),
    categoria: z.string().min(1),
    imagen_url: urlMultimediaSchema,
    fecha_publicacion: z.string().min(1),
    destacado: z.boolean(),
  })
  .passthrough();

export const docenteSchema = z
  .object({
    id: z.string().min(1),
    nombre_completo: z.string().min(1),
    grado_academico: z.string().min(1),
    categoria_docente: z.string().min(1),
    condicion: z.string().min(1),
    universidad_id: z.string().max(80).optional(),
    universidad: z.string().max(160).optional(),
    carrera_id: z.string().min(1).max(120),
    especialidad: z.string().min(1),
    lineas_investigacion: z.string(),
    cursos_dictados: z.array(z.string()),
    correo: z.string().min(1),
    horario_asesoria: z.string(),
    foto_url: urlMultimediaSchema,
  })
  .passthrough();

export const materialSchema = z
  .object({
    id: z.string().min(1),
    titulo: z.string().min(1),
    carrera_id: z.string().min(1),
    curso_id: z.string().min(1),
    tipo_archivo: z.string().min(1),
    docente: z.string(),
    autor_alias: z.string(),
    url_archivo: urlMultimediaSchema,
    estado: z.enum(["aprobado", "pendiente"]),
  })
  .passthrough();

export const orgulloSchema = z
  .object({
    id: z.string().min(1),
    titulo: z.string().min(1).max(300),
    subtitulo_categoria: z.string().max(200).optional(),
    estudiante: z.string().max(240).optional(),
    universidad: z.string().max(240).optional(),
    carrera_id: z.string().min(1).max(120),
    carrera_nombre: z.string().max(240).optional(),
    descripcion: z.string().max(4000).optional(),
    foto_url: urlMultimediaSchema,
    tipo_tarjeta: z.enum(["afiche", "estudiante", "delegacion"]).optional(),
    enlace_nota: urlMultimediaSchema.optional(),
    anio: z.string().max(20).optional(),
    destacado: z.boolean().optional(),
    auto_publicado: z.boolean().optional(),
    fecha_publicacion: z.string().max(60).optional(),
    origen_rss_guid: z.string().max(500).optional(),
  })
  .passthrough();

export const transparenciaSchema = z
  .object({
    id: z.string().min(1),
    titulo: z.string().min(1),
    categoria: z.string().min(1),
    anio: z.string().min(1),
    fecha_publicacion: z.string().min(1),
    archivo_url: urlMultimediaSchema,
  })
  .passthrough();

// Esquema raíz SIN .passthrough(): Zod elimina automáticamente cualquier campo desconocido
export const portalConfigSyncSchema = z.object({
  logo_url: urlMultimediaSchema.optional(),
  hero_bg_url: urlMultimediaSchema.optional(),
  hero_blur: z.number().min(0).max(40).optional(),
  hero_overlay_opacity: z.number().min(0).max(100).optional(),
  hero_overlay_color: z.string().max(40).optional(),
  carreras_data: z.array(carreraSchema).max(200).optional(),
  calendario_data: calendarioConfigSchema.optional(),
  noticias_data: z.array(noticiaSchema).max(500).optional(),
  docentes_data: z.array(docenteSchema).max(500).optional(),
  materiales_data: z.array(materialSchema).max(1000).optional(),
  orgullo_data: z.array(orgulloSchema).max(500).optional(),
  transparencia_data: z.array(transparenciaSchema).max(500).optional(),
  resenas_docentes: z.array(z.record(z.string(), z.unknown())).max(1000).optional(),
  resenas_data: z.array(z.record(z.string(), z.unknown())).max(1000).optional(),
  malla_data: z.array(z.record(z.string(), z.unknown())).max(10000).optional(),
  tickets_data: z.array(z.record(z.string(), z.unknown())).max(1000).optional(),
  storage_data: z.array(z.record(z.string(), z.unknown())).max(500).optional(),
  asistente_ia_data: z.record(z.string(), z.unknown()).optional(),
  accesibilidad_data: z.record(z.string(), z.unknown()).optional(),
  tipografia_activa: z
    .enum(["inter", "merriweather", "outfit", "atkinson"])
    .optional(),
  diseno_portada_activo: z
    .enum(["bento_moderno", "harvard_editorial", "academico_moderno"])
    .optional(),
  hero_config_bento: z.record(z.string(), z.unknown()).optional(),
  hero_config_harvard: z.record(z.string(), z.unknown()).optional(),
  hero_config_academico: z.record(z.string(), z.unknown()).optional(),
});
