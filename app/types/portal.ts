export type CarreraId = string;

export type AreaAcademicaId = string;

export type ColorTemaUnmsm =
  | "blue"
  | "red"
  | "orange"
  | "emerald"
  | "purple"
  | "teal"
  | "indigo";

export interface AreaAcademica {
  id: AreaAcademicaId;
  letra: string; // "A" | "B" | "C" | "D" | "E" | ...
  nombre: string;
  nombre_corto: string;
  descripcion: string;
  color_tema: ColorTemaUnmsm;
  imagen_url?: string;
}

export interface FacultadUnmsm {
  id: string;
  codigo: string;
  nombre: string;
  area_id: AreaAcademicaId;
  descripcion: string;
  color_tema?: ColorTemaUnmsm;
}

export interface EstructuraUnmsmConfig {
  version: number;
  areas: AreaAcademica[];
  facultades: FacultadUnmsm[];
}

export type TipografiaPortalId =
  | "inter"
  | "merriweather"
  | "outfit"
  | "atkinson";

export type DisenoPortadaId =
  | "bento_moderno"
  | "harvard_editorial"
  | "academico_moderno";

export type VistaPortal =
  | "/"
  | "/areas/[id]"
  | "/carreras/[id]"
  | "/noticias/[id]"
  | "/repositorio"
  | "/tesis"
  | "/recursos"
  | "/contacto"
  | "/admin"
  | "/docentes"
  | "/noticias"
  | "/orgullo"
  | "/transparencia"
  | "/tutorias";

export type TipoArchivo = "PDF" | "Examen" | "Apunte" | "Codigo" | "Video" | "Silabo";
export type EstadoMaterial = "pendiente" | "aprobado" | "rechazado";
export type EstadoAtencion = "pendiente" | "en_proceso" | "resuelto";

export interface Noticia {
  id: string;
  titulo: string;
  categoria: string;
  resumen?: string;
  contenido: string;
  imagen_url: string;
  fecha_publicacion: string;
  destacado: boolean;
  en_carrusel_principal?: boolean;
  color_fondo?: string;
  fecha_evento?: string;
  lugar?: string;
  modalidad?: string;
  dirigido_a?: string;
  enlace_inscripcion?: string;
  fondo_imagen_url?: string;
  fondo_blur?: number;
  fondo_overlay_opacity?: number;
  fondo_overlay_color?: string;
  auto_publicado?: boolean;
  origen_rss_guid?: string;
}

export interface Docente {
  id: string;
  nombre_completo: string;
  grado_academico: "Dr." | "Dra." | "Mg." | "Lic." | "Ing." | "";
  categoria_docente: "Principal" | "Asociado" | "Auxiliar" | "Investigador" | "Docente";
  condicion: "Nombrado" | "Contratado" | "Tiempo Completo" | "Por verificar";
  universidad_id?: string;
  universidad?: string;
  carrera_id: CarreraId;
  especialidad: string;
  lineas_investigacion: string;
  cursos_dictados: string[];
  correo: string;
  horario_asesoria: string;
  foto_url: string;
  cti_vitae_url?: string;
  orcid_url?: string;
  google_scholar_url?: string;
  linkedin_url?: string;
  scopus_url?: string;
  researchgate_url?: string;
  perfil_institucional_url?: string;
  departamento?: string;
  rol_institucional?: string;
  h_index?: number;
  obras_count?: number;
  citaciones_count?: number;
  es_externo_verificado?: boolean;
  fuente_verificacion?: string;
}

export interface OrgulloItem {
  id: string;
  titulo: string;
  subtitulo_categoria: string;
  estudiante: string;
  universidad?: string;
  carrera_id: CarreraId | "fcm" | "unmsm" | "general";
  carrera_nombre?: string;
  descripcion: string;
  foto_url: string;
  tipo_tarjeta: "afiche" | "estudiante" | "delegacion";
  enlace_nota?: string;
  anio: string;
  destacado?: boolean;
  auto_publicado?: boolean;
  fecha_publicacion?: string;
  origen_rss_guid?: string;
}

export interface DocumentoTransparencia {
  id: string;
  codigo: string;
  titulo: string;
  categoria:
    | "Resoluciones Decanales"
    | "Resoluciones Rectorales"
    | "Plan Operativo Institucional (POI)"
    | "Memorias de Gestión"
    | "Balances y Presupuesto"
    | "Actas de Consejo de Facultad"
    | "Convenios y Alianzas"
    | "Anuncios y Convocatorias";
  anio: number;
  dependencia: string;
  fecha: string;
  tamano_archivo: string;
  url_pdf: string;
  sumilla?: string;
}

export interface ResenaDocente {
  id: string;
  docente_id: string;
  puntuacion: number; // 1 a 5
  comentario: string;
  curso: string;
  autor_alias: string;
  fecha: string;
  estado: "aprobado" | "pendiente";
}

export interface Carrera {
  id: CarreraId;
  codigo_escuela: string;
  nombre: string;
  area_id?: AreaAcademicaId;
  facultad_id?: string;
  color_tema?: ColorTemaUnmsm;
  descripcion: string;
  perfil_egreso: string;
  grado_academico: string;
  titulo_profesional: string;
  vision_carrera: string;
  campo_laboral: string;
  por_que_estudiar: string;
  imagen_referencial_url: string;
  triptico_pdf_url: string;
  triptico_nombre_archivo?: string;
  poster_pdf_url?: string;
  poster_nombre_archivo?: string;
  subtitulo_bento?: string;
  pilares_bento?: string[];
  creditos_bento?: number;
  duracion_bento?: string;
  plan_estudios_anio?: string;
}

export interface UniversidadPeru {
  id: string;
  sigla: string;
  nombre: string;
  tipo: "Pública" | "Privada";
  ciudad: string;
  sitio_web: string;
  url_carreras: string;
  color_hex: string;
  enfoque_resumen: string;
  modalidades?: string;
  campus?: string;
  licenciada_sunedu?: boolean;
}

export interface MallaExternaVerificada {
  plan_anio: string;
  fuente_oficial_url: string;
  fuente_nota?: string;
  creditos_publicados?: boolean;
  cursos: CursoMalla[];
}

export interface OfertaUniversidadCarrera {
  universidad: UniversidadPeru;
  nombre_programa: string;
  unidad_academica?: string;
  enfoque: string;
  nota_equivalencia?: string;
  url_oficial: string;
  tiene_malla_local?: boolean;
}

export interface ActividadCalendario {
  id: string;
  semestre: "2026-I" | "2026-II";
  actividad: string;
  fecha: string;
  categoria?: "matricula" | "evaluacion" | "clases" | "actas" | "tramite";
  destacado?: boolean;
}

export interface CalendarioSemestralConfig {
  titulo: string;
  subtitulo: string;
  semestre_activo_default: "2026-I" | "2026-II" | "ambos";
  actividades: ActividadCalendario[];
  nota_pie_1: string;
  nota_pie_2: string;
  nota_pie_3: string;
}

export interface FaqAsistenteIA {
  id: string;
  pregunta: string;
  palabras_clave: string;
  respuesta: string;
  categoria: "Matrícula" | "Mallas y Cursos" | "Trámites y Grados" | "Servicios FCM" | "General";
  enlace_accion?: string;
  texto_enlace?: string;
}

export interface AsistenteIAConfig {
  habilitado: boolean;
  nombre_bot: string;
  subtitulo_bot: string;
  mensaje_bienvenida: string;
  preguntas_rapidas: string[];
  faqs: FaqAsistenteIA[];
}

export interface HeroBentoConfig {
  hero_bg_url: string;
  hero_blur: number;
  hero_overlay_opacity: number;
  hero_overlay_color: string;
  subtitulo_superior: string;
  titulo_principal: string;
}

export interface HeroHarvardConfig {
  hero_bg_url: string;
  hero_blur: number;
  hero_overlay_opacity: number;
  hero_overlay_color: string;
  lema_institucional: string;
  subtitulo_escuela: string;
  titulo_editorial: string;
  cita_decanato: string;
}

export interface HeroAcademicoConfig {
  hero_bg_url: string;
  hero_blur: number;
  hero_overlay_opacity: number;
  hero_overlay_color: string;
  etiqueta_campus: string;
  titulo_principal: string;
  descripcion_campus: string;
  color_acento_principal?: string;
  titulo_tablero?: string;
  estado_tablero?: string;
  metricas_personalizadas?: Array<{ label: string; valor: string }>;
  metrica_1_valor?: string;
  metrica_1_label?: string;
  metrica_2_valor?: string;
  metrica_2_label?: string;
  metrica_3_valor?: string;
  metrica_3_label?: string;
  metrica_4_valor?: string;
  metrica_4_label?: string;
  noticia_principal_id?: string;
  noticia_secundaria_1_id?: string;
  noticia_secundaria_2_id?: string;
}

export interface AccesibilidadConfig {
  habilitado: boolean;
  mostrar_lector_voz: boolean;
  mostrar_alto_contraste: boolean;
  mostrar_escala_grises: boolean;
  mostrar_reduccion_animaciones: boolean;
  texto_lectura_institucional: string;
  tipografia_activa?: TipografiaPortalId;
  diseno_portada_activo?: DisenoPortadaId;
  hero_config_bento?: HeroBentoConfig;
  hero_config_harvard?: HeroHarvardConfig;
  hero_config_academico?: HeroAcademicoConfig;
  tutorias_ia_config?: TutoriasIAConfig;
  modo_avance_1?: boolean;
  estructura_unmsm?: EstructuraUnmsmConfig;
}

export type DiaSemanaTutoria =
  | "Lunes"
  | "Martes"
  | "Miércoles"
  | "Jueves"
  | "Viernes"
  | "Sábado";

export interface FranjaHorariaTutoria {
  id: string;
  dia: DiaSemanaTutoria;
  hora_inicio: string;
  hora_fin: string;
  modalidad: "Virtual (Google Meet)" | "Presencial (Cubículo FCM)";
  ubicacion_detalle: string;
}

export interface DisponibilidadDocenteTutoria {
  docente_id: string;
  habilitado_tutoria: boolean;
  cupos_semanales: number;
  franjas: FranjaHorariaTutoria[];
  temas_especialidad: string[];
}

export interface SolicitudTutoria {
  id: string;
  estudiante_nombre: string;
  estudiante_correo: string;
  codigo_estudiante: string;
  carrera_id: CarreraId;
  ciclo: number;
  curso_id: string;
  curso_nombre: string;
  docente_id: string;
  docente_nombre: string;
  dia: DiaSemanaTutoria;
  bloque_horario: string;
  modalidad: "Virtual (Google Meet)" | "Presencial (Cubículo FCM)";
  motivo_consulta: string;
  estado: "pendiente" | "confirmada" | "completada" | "reprogramada";
  fecha_solicitud: string;
  puntaje_match_ia: number;
}

export interface TutoriasIAConfig {
  acceso_publico_habilitado: boolean;
  mensaje_restriccion: string;
  semestre_activo: string;
  requiere_correo_institucional: boolean;
  dominio_autorizado: string;
  disponibilidades: DisponibilidadDocenteTutoria[];
  solicitudes: SolicitudTutoria[];
}

export interface CursoMalla {
  id: string;
  carrera_id: CarreraId;
  ciclo: number;
  codigo: string;
  nombre_curso: string;
  creditos: number;
  tipo_curso: "O" | "E";
  prerequisitos: string[];
}

export interface MaterialRepositorio {
  id: string;
  titulo: string;
  tipo_archivo: TipoArchivo;
  url_archivo: string;
  carrera_id: CarreraId;
  ciclo: number;
  curso_id: string;
  docente: string;
  autor_alias: string;
  fecha_subida: string;
  estado: EstadoMaterial;
}

export interface ImagenStorage {
  id: string;
  nombre_archivo: string;
  categoria: "Logo Institucional" | "Banner Noticia" | "Foto Facultad" | "Fondo Hero Home";
  url_publica: string;
  tamano_kb: string;
  fecha_subida: string;
}

export interface TicketSoporte {
  id: string;
  nombre: string;
  email: string;
  asunto: string;
  mensaje: string;
  fecha: string;
  estado_atencion: EstadoAtencion;
}

export interface TemaCarreraConfig {
  headerBg: string;
  borderAccent: string;
  cardHoverBorder: string;
  badgeSolid: string;
  badgeSoft: string;
  iconWrap: string;
  textAccent: string;
  groupHoverText: string;
  tabActive: string;
  tabPillActive: string;
  cycleBtn: string;
  cyclePill: string;
}


// ============================================================================
// REPOSITORIO SEPARADO DE TESIS (IA) Y OTROS RECURSOS ACADÉMICOS
// ============================================================================

export type GradoTesis =
  | "Bachiller"
  | "Título Profesional"
  | "Maestría"
  | "Doctorado"
  | "Otro";

export type FuenteTesis =
  | "cybertesis_unmsm"
  | "alicia_concytec"
  | "openalex"
  | "oai_pmh"
  | "comunidad";

export interface TesisItem {
  id: string;
  titulo: string;
  autores: string[];
  asesores: string[];
  universidad: string;
  facultad_escuela: string;
  grado: GradoTesis;
  anio: number;
  area_conocimiento: string;
  temas: string[];
  resumen_original: string;
  resumen_ia: string;
  url_oficial: string;
  doi_o_handle?: string;
  fuente: FuenteTesis;
  estado: EstadoMaterial;
  aportado_por?: string;
  created_at?: string;
}

export type CategoriaRecurso =
  | "Artículo"
  | "Libro"
  | "Dataset"
  | "Software / Código"
  | "Guía / Manual";

export interface OtroRecursoItem {
  id: string;
  titulo: string;
  categoria: CategoriaRecurso;
  autores: string[];
  institucion: string;
  anio: number;
  temas: string[];
  descripcion: string;
  url_externa: string;
  fuente: "openalex" | "comunidad" | "admin";
  estado: EstadoMaterial;
  aportado_por?: string;
  created_at?: string;
}
