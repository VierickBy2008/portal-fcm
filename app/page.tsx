"use client";

import React, { useState, useMemo, useRef, useEffect, useCallback } from "react";
import {
  Search, GraduationCap, BookOpen, Newspaper, FolderGit2, LifeBuoy, Sparkles,
  ChevronRight, ChevronDown, ChevronLeft, Upload, FileText, Code2, Video, FileCheck2, Award, Trophy, Plus,
  CheckCircle2, Trash2, Lock, Unlock, Mail, Building2, Calendar, Filter, Layers,
  Download, AlertCircle, Star, Cpu, Sigma, BarChart3, Network, Printer,
  Image as ImageIcon, Copy, ExternalLink, Phone, UserCheck, ShoppingBag,
  FileSpreadsheet, Check, MapPin, Briefcase, Target, Lightbulb, Edit3,
  ArrowLeft, ArrowRight, Share2, Users, Clock, Globe, Bold, Italic, List, ListOrdered,
  Quote, Minus, Link2, Heading2, Menu, X, ShieldCheck, Sliders, Sun, Moon, Library,
} from "lucide-react";
import {
  AreaAcademica,
  CarreraId,
  FacultadUnmsm,
  VistaPortal,
  TipoArchivo,
  EstadoMaterial,
  EstadoAtencion,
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
  CalendarioSemestralConfig,
  AsistenteIAConfig,
  AccesibilidadConfig,
  TipografiaPortalId,
  DisenoPortadaId,
  HeroAcademicoConfig,
  HeroBentoConfig,
  HeroHarvardConfig,
  TutoriasIAConfig,
} from "@/app/types/portal";
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  formatearFechaEspanol,
  obtenerInicialesDocente,
  renderTextoEnriquecidoLinea,
  renderizarContenidoNoticia,
} from "@/app/utils/portalFormatters";
import {
  DOCUMENTOS_TRANSPARENCIA_INICIALES,
  LOGO_UNMSM_TRANSPARENTE_DEFAULT,
  HERO_BG_DEFAULT,
  CARRERAS_FCM_INICIALES,
  CARRERAS_INICIALES,
  NOTICIAS_INICIALES,
  IMAGENES_STORAGE_INICIALES,
  MALLA_INICIAL,
  MATERIALES_INICIALES,
  DOCENTES_INICIALES,
  DOCENTES_SUGERIDOS,
  RESENAS_DOCENTES_INICIALES,
  ORGULLO_INICIAL,
  TICKETS_INICIALES,
  TEMA_CARRERA,
} from "@/app/data/portalInitialData";
import {
  AREAS_UNMSM_INICIALES,
  FACULTADES_UNMSM_INICIALES,
  fusionarCarrerasConCatalogoUnmsm,
} from "@/app/data/unmsmEstructuraData";
import {
  CALENDARIO_SEMESTRAL_INICIAL,
  ASISTENTE_IA_INICIAL,
  ACCESIBILIDAD_INICIAL,
  BENTO_ESPECIALIZACIONES_DEFAULT,
  HERO_CONFIG_ACADEMICO_INICIAL,
  HERO_CONFIG_BENTO_INICIAL,
  HERO_CONFIG_HARVARD_INICIAL,
  TUTORIAS_IA_INICIAL,
} from "@/app/data/portalExtrasData";
import { AccesibilidadWidget } from "@/app/components/ui/AccesibilidadWidget";
import { AsistenteVirtualIA } from "@/app/components/ui/AsistenteVirtualIA";
import { CalendarioAcademicoSection } from "@/app/components/views/CalendarioAcademicoSection";
import { AdminExtrasTab } from "@/app/components/admin/AdminExtrasTab";
import { OptimizedImage } from "@/app/components/ui/OptimizedImage";
import { Footer } from "@/app/components/layout/Footer";
import { HemerotecaView } from "@/app/components/views/HemerotecaView";
import { OrgulloGalleryView } from "@/app/components/views/OrgulloGalleryView";
import { DocentesView } from "@/app/components/views/DocentesView";
import { RepositorioView } from "@/app/components/views/RepositorioView";
import { TransparenciaView } from "@/app/components/views/TransparenciaView";
import { ContactoView } from "@/app/components/views/ContactoView";
import { HomeView } from "@/app/components/views/HomeView";
import { BentoCarrerasHome } from "@/app/components/views/BentoCarrerasHome";
import { CarreraMallaView } from "@/app/components/views/CarreraMallaView";
import { DetalleNoticiaModal } from "@/app/components/modals/DetalleNoticiaModal";
import { SubirMaterialModal } from "@/app/components/modals/SubirMaterialModal";
import { OrgulloModal } from "@/app/components/modals/OrgulloModal";
import { DocenteModal } from "@/app/components/modals/DocenteModal";
import { AdminNavbar, AdminTabId } from "@/app/components/admin/AdminNavbar";
import { AdminHeroTab } from "@/app/components/admin/AdminHeroTab";
import { AdminNoticiasTab } from "@/app/components/admin/AdminNoticiasTab";
import { AdminDocentesTab } from "@/app/components/admin/AdminDocentesTab";
import { AdminMallaTab } from "@/app/components/admin/AdminMallaTab";
import { AdminRepositorioTab } from "@/app/components/admin/AdminRepositorioTab";
import { AdminOrgulloTab } from "@/app/components/admin/AdminOrgulloTab";
import { AdminTransparenciaTab } from "@/app/components/admin/AdminTransparenciaTab";
import { AdminStorageTab } from "@/app/components/admin/AdminStorageTab";
import { AdminTicketsTab } from "@/app/components/admin/AdminTicketsTab";
import { AdminFirewallTab } from "@/app/components/admin/AdminFirewallTab";
import { AdminAparienciaSelector } from "@/app/components/admin/AdminAparienciaSelector";
import { TutoriasView } from "@/app/components/views/TutoriasView";
import { AdminTutoriasIATab } from "@/app/components/admin/AdminTutoriasIATab";
import { TesisRepositorioView } from "@/app/components/views/TesisRepositorioView";
import { OtrosRecursosView } from "@/app/components/views/OtrosRecursosView";
import { AdminTesisIATab } from "@/app/components/admin/AdminTesisIATab";

export default function PortalFacultadCienciasMatematicas() {
  const [vistaActual, setVistaActual] = useState<VistaPortal>("/");
  const [carreraSeleccionadaId, setCarreraSeleccionadaId] = useState<CarreraId>("computacion-cientifica");
  const [noticiaSeleccionadaId, setNoticiaSeleccionadaId] = useState<string>(NOTICIAS_INICIALES[0].id);

  const normalizarCarrerasConBento = useCallback((lista: Carrera[]): Carrera[] => {
    return lista.map((c) => {
      const def = BENTO_ESPECIALIZACIONES_DEFAULT[c.id];
      return {
        ...c,
        subtitulo_bento: c.subtitulo_bento || def?.subtitulo,
        pilares_bento:
          Array.isArray(c.pilares_bento) && c.pilares_bento.length > 0
            ? c.pilares_bento.map((p) => (p === "Algoritmos Avanzados" ? "Ciberseguridad" : p))
            : def?.pilares,
        creditos_bento: c.creditos_bento || def?.creditos,
        duracion_bento: c.duracion_bento || def?.duracion,
      };
    });
  }, []);

  const [areasAcademicas, setAreasAcademicas] = useState<AreaAcademica[]>(AREAS_UNMSM_INICIALES);
  const [facultades, setFacultades] = useState<FacultadUnmsm[]>(FACULTADES_UNMSM_INICIALES);
  const [noticias, setNoticias] = useState<Noticia[]>(NOTICIAS_INICIALES);
  const [carreras, setCarreras] = useState<Carrera[]>(() =>
    CARRERAS_INICIALES.map((c) => {
      const def = BENTO_ESPECIALIZACIONES_DEFAULT[c.id];
      return {
        ...c,
        subtitulo_bento: c.subtitulo_bento || def?.subtitulo,
        pilares_bento: Array.isArray(c.pilares_bento) && c.pilares_bento.length > 0 ? c.pilares_bento : def?.pilares,
        creditos_bento: c.creditos_bento || def?.creditos,
        duracion_bento: c.duracion_bento || def?.duracion,
      };
    })
  );
  const [docentes, setDocentes] = useState<Docente[]>(DOCENTES_INICIALES);
  const [resenasDocentes, setResenasDocentes] = useState<ResenaDocente[]>(RESENAS_DOCENTES_INICIALES);
  const [malla, setMalla] = useState<CursoMalla[]>(MALLA_INICIAL);
  const [materiales, setMateriales] = useState<MaterialRepositorio[]>(MATERIALES_INICIALES);
  const [tickets, setTickets] = useState<TicketSoporte[]>(TICKETS_INICIALES);
  const [imagenesStorage, setImagenesStorage] = useState<ImagenStorage[]>(IMAGENES_STORAGE_INICIALES);

  // Módulos 1C (Calendario Académico 2026), 1B (Asistente IA FCM) y 4B (Accesibilidad WCAG 2.1)
  const [calendarioConfig, setCalendarioConfig] = useState<CalendarioSemestralConfig>(CALENDARIO_SEMESTRAL_INICIAL);
  const [asistenteConfig, setAsistenteConfig] = useState<AsistenteIAConfig>(ASISTENTE_IA_INICIAL);
  const [accesibilidadConfig, setAccesibilidadConfig] = useState<AccesibilidadConfig>(ACCESIBILIDAD_INICIAL);
  const [tipografiaActiva, setTipografiaActiva] = useState<TipografiaPortalId>("inter");
  const [disenoPortadaActivo, setDisenoPortadaActivo] = useState<DisenoPortadaId>("bento_moderno");
  const [modoAvance1, setModoAvance1] = useState<boolean>(true);
  const [heroConfigBento, setHeroConfigBento] = useState<HeroBentoConfig>(HERO_CONFIG_BENTO_INICIAL);
  const [heroConfigHarvard, setHeroConfigHarvard] = useState<HeroHarvardConfig>(HERO_CONFIG_HARVARD_INICIAL);
  const [heroConfigAcademico, setHeroConfigAcademico] = useState<HeroAcademicoConfig>(HERO_CONFIG_ACADEMICO_INICIAL);
  const [tutoriasConfig, setTutoriasConfig] = useState<TutoriasIAConfig>(TUTORIAS_IA_INICIAL);
  const [modoSimuladorTutorias, setModoSimuladorTutorias] = useState<boolean>(false);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-portal-font", tipografiaActiva);
    }
  }, [tipografiaActiva]);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-portal-theme", disenoPortadaActivo);
    }
  }, [disenoPortadaActivo]);

  const [orgulloItems, setOrgulloItems] = useState<OrgulloItem[]>(ORGULLO_INICIAL);
  const [modalDetalleOrgullo, setModalDetalleOrgullo] = useState<OrgulloItem | null>(null);
  const [modalOrgulloFormAbierto, setModalOrgulloFormAbierto] = useState<boolean>(false);
  const [editandoOrgulloId, setEditandoOrgulloId] = useState<string | null>(null);
  const [formOrgullo, setFormOrgullo] = useState<Omit<OrgulloItem, "carrera_nombre">>({
    id: "",
    titulo: "",
    subtitulo_categoria: "SELECCIONADO POR IBRO 2026",
    estudiante: "",
    carrera_id: "computacion-cientifica",
    descripcion: "",
    foto_url: "",
    tipo_tarjeta: "afiche",
    enlace_nota: "",
    anio: "2026",
    destacado: true,
  });
  const [subiendoFotoOrgullo, setSubiendoFotoOrgullo] = useState<boolean>(false);

  // Filtros de la Galería Completa de Orgullo San Marquino (/orgullo)
  const [filtroOrgulloCarrera, setFiltroOrgulloCarrera] = useState<"TODAS" | CarreraId | "fcm">("TODAS");
  const [busquedaOrgullo, setBusquedaOrgullo] = useState<string>("");

  const orgulloFiltrados = useMemo(() => {
    return orgulloItems.filter((item) => {
      const coincideCarrera =
        filtroOrgulloCarrera === "TODAS" ||
        item.carrera_id === filtroOrgulloCarrera ||
        (filtroOrgulloCarrera === "fcm" && item.carrera_id === "fcm");

      const q = busquedaOrgullo.trim().toLowerCase();
      const coincideBusqueda =
        !q ||
        item.titulo.toLowerCase().includes(q) ||
        item.estudiante.toLowerCase().includes(q) ||
        (item.carrera_nombre && item.carrera_nombre.toLowerCase().includes(q)) ||
        item.subtitulo_categoria.toLowerCase().includes(q) ||
        item.descripcion.toLowerCase().includes(q);

      return coincideCarrera && coincideBusqueda;
    });
  }, [orgulloItems, filtroOrgulloCarrera, busquedaOrgullo]);


  const [logoUrl, setLogoUrl] = useState<string>(LOGO_UNMSM_TRANSPARENTE_DEFAULT);
  const [heroBgUrl, setHeroBgUrl] = useState<string>(HERO_BG_DEFAULT);
  const [heroBgInputUrl, setHeroBgInputUrl] = useState<string>(HERO_BG_DEFAULT);
  const [heroBlur, setHeroBlur] = useState<number>(1);
  const [heroOverlayOpacity, setHeroOverlayOpacity] = useState<number>(45);
  const [heroOverlayColor, setHeroOverlayColor] = useState<string>("#0f172a");
  const [cargandoConfig, setCargandoConfig] = useState<boolean>(false);

  // Filtros y modal de la sección Plana Docente + Calificaciones y Reseñas
  const [filtroDocenteCarrera, setFiltroDocenteCarrera] = useState<"TODAS" | CarreraId>("TODAS");
  const [busquedaDocentes, setBusquedaDocentes] = useState<string>("");
  const [docenteModalActivo, setDocenteModalActivo] = useState<Docente | null>(null);
  const [hoverEstrellaDocente, setHoverEstrellaDocente] = useState<number>(0);
  const [formResenaDocente, setFormResenaDocente] = useState({
    puntuacion: 5,
    curso: "",
    autor_alias: "",
    esAnonimo: false,
    comentario: "",
    bot_trap: "",
  });
  const [errorResenaDocente, setErrorResenaDocente] = useState<string>("");
  // Transparencia Institucional (/transparencia)
  const [documentosTransparencia, setDocumentosTransparencia] = useState<DocumentoTransparencia[]>(DOCUMENTOS_TRANSPARENCIA_INICIALES);
  const [filtroTransparenciaCategoria, setFiltroTransparenciaCategoria] = useState<string>("TODAS");
  const [filtroTransparenciaAnio, setFiltroTransparenciaAnio] = useState<string>("TODOS");
  const [busquedaTransparencia, setBusquedaTransparencia] = useState<string>("");
  const [paginaTransparencia, setPaginaTransparencia] = useState<number>(1);
  const [modalTransparenciaFormAbierto, setModalTransparenciaFormAbierto] = useState<boolean>(false);
  const [editandoTransparenciaId, setEditandoTransparenciaId] = useState<string | null>(null);
  const [formTransparencia, setFormTransparencia] = useState<{
    codigo: string;
    titulo: string;
    categoria: DocumentoTransparencia["categoria"];
    anio: number;
    dependencia: string;
    fecha: string;
    tamano_archivo: string;
    url_pdf: string;
    sumilla: string;
  }>({
    codigo: "",
    titulo: "",
    categoria: "Resoluciones Decanales",
    anio: 2026,
    dependencia: "Decanato FCM",
    fecha: "2026-03-15",
    tamano_archivo: "1.5 MB",
    url_pdf: "https://matematicas.unmsm.edu.pe",
    sumilla: "",
  });

  const [exitoResenaDocente, setExitoResenaDocente] = useState<boolean>(false);

  // Carrusel Institucional Superior de Noticias y Comunicados (Slider tipo San Marcos)
  const [slideActivoHero, setSlideActivoHero] = useState<number>(0);
  const [pausarSliderHero, setPausarSliderHero] = useState<boolean>(false);
  const [direccionSlide, setDireccionSlide] = useState<"next" | "prev">("next");
  const [animandoSlide, setAnimandoSlide] = useState<boolean>(false);
  const [modalHeroFondoAbierto, setModalHeroFondoAbierto] = useState<boolean>(false);
  const touchStartXRef = useRef<number | null>(null);

  // Buscador Compacto en Navbar Superior con atajo de teclado (Ctrl+K / Cmd+K)
  const [busquedaNavbar, setBusquedaNavbar] = useState<string>("");
  const [navbarBuscadorAbierto, setNavbarBuscadorAbierto] = useState<boolean>(false);
  const [navbarResultadosAbiertos, setNavbarResultadosAbiertos] = useState<boolean>(false);
  const inputNavbarRef = useRef<HTMLInputElement | null>(null);
  const contenedorNavbarSearchRef = useRef<HTMLDivElement | null>(null);

  // Menú Móvil Hamburguesa Responsive
  const [menuMovilAbierto, setMenuMovilAbierto] = useState<boolean>(false);

  const [dropdownServicioAbierto, setDropdownServicioAbierto] = useState(false);
  const menuServicioRef = useRef<HTMLDivElement | null>(null);
  const timeoutServicioRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Menú Desplegable: Formación Académica (Pregrado, Posgrado, Docentes)
  const [dropdownFormacionAbierto, setDropdownFormacionAbierto] = useState(false);
  const menuFormacionRef = useRef<HTMLDivElement | null>(null);
  const timeoutFormacionRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Modo Oscuro (Dark Mode)
  const [modoOscuro, setModoOscuro] = useState<boolean>(false);

  const [servicioModalInfo, setServicioModalInfo] = useState<{
    titulo: string; sigla: string; descripcion: string; correo: string; anexo: string; horario: string;
  } | null>(null);

  const [busquedaGlobal, setBusquedaGlobal] = useState("");
  const [modoMalla, setModoMalla] = useState<"acordeon" | "roadmap">("acordeon");
  const [ciclosAbiertos, setCiclosAbiertos] = useState<number[]>([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

  const [repoFiltroCarrera, setRepoFiltroCarrera] = useState<"TODAS" | CarreraId>("TODAS");
  const [repoFiltroCiclo, setRepoFiltroCiclo] = useState<"TODOS" | number>("TODOS");
  const [repoFiltroCurso, setRepoFiltroCurso] = useState<string>("TODOS");
  const [repoFiltroTipo, setRepoFiltroTipo] = useState<"TODOS" | TipoArchivo>("TODOS");
  const [repoBusquedaTexto, setRepoBusquedaTexto] = useState("");
  const [repoPaginaActual, setRepoPaginaActual] = useState(1);

  const [modalSubirAbierto, setModalSubirAbierto] = useState(false);
  const [formSubidaAnon, setFormSubidaAnon] = useState({
    carrera_id: "computacion-cientifica" as CarreraId,
    ciclo: 3,
    curso_id: "cc-301",
    modoDocente: "lista" as "lista" | "manual",
    docenteSeleccionado: DOCENTES_SUGERIDOS[0],
    docenteManual: "",
    titulo: "",
    tipo_archivo: "Examen" as TipoArchivo,
    url_archivo: "",
    autor_alias: "",
    bot_trap: "",
  });
  const [exitoSubidaModal, setExitoSubidaModal] = useState(false);

  const [formContacto, setFormContacto] = useState({ nombre: "", email: "", asunto: "", mensaje: "", bot_trap: "" });
  const [ticketEnviadoOk, setTicketEnviadoOk] = useState(false);
  const [ultimoTicketEnviado, setUltimoTicketEnviado] = useState<{
    nombre: string;
    email: string;
    asunto: string;
    mensaje: string;
  } | null>(null);

  const [adminAutenticado, setAdminAutenticado] = useState(false);
  const [cargandoAuthAdmin, setCargandoAuthAdmin] = useState(false);
  const [pinAdmin, setPinAdmin] = useState("");
  const [errorPin, setErrorPin] = useState("");
  const [bloqueoSegundosRestantes, setBloqueoSegundosRestantes] = useState<number>(0);
  const [tabAdmin, setTabAdmin] = useState<AdminTabId>("dashboard");

  const [adminCarreraEditId, setAdminCarreraEditId] = useState<CarreraId>("computacion-cientifica");
  const carreraAdminSeleccionada = useMemo(
    () => carreras.find((c) => c.id === adminCarreraEditId) || CARRERAS_INICIALES[0],
    [carreras, adminCarreraEditId]
  );
  const [urlImagenCarreraInput, setUrlImagenCarreraInput] = useState(CARRERAS_INICIALES[0].imagen_referencial_url);
  const [urlTripticoCarreraInput, setUrlTripticoCarreraInput] = useState(CARRERAS_INICIALES[0].triptico_pdf_url);
  const [urlPosterCarreraInput, setUrlPosterCarreraInput] = useState(CARRERAS_INICIALES[0].poster_pdf_url || "");
  const [subiendoAssetCarrera, setSubiendoAssetCarrera] = useState(false);
  const inputImagenCarreraRef = useRef<HTMLInputElement | null>(null);
  const inputTripticoPdfRef = useRef<HTMLInputElement | null>(null);
  const inputPosterPdfRef = useRef<HTMLInputElement | null>(null);

  // Estado inicial de noticias con fecha_publicacion: "" (sin new Date() en declaración de estado)
  const [formNoticia, setFormNoticia] = useState({
    id: "",
    titulo: "",
    categoria: "Comunicado Oficial",
    resumen: "",
    fecha_publicacion: "",
    contenido: "",
    imagen_url: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80",
    destacado: true,
    en_carrusel_principal: true,
    color_fondo: "#4d0713",
    fecha_evento: "",
    lugar: "",
    modalidad: "",
    dirigido_a: "",
    enlace_inscripcion: "",
    fondo_imagen_url: "",
    fondo_blur: 4,
    fondo_overlay_opacity: 60,
    fondo_overlay_color: "#002855",
  });
  const inputImagenNoticiaRef = useRef<HTMLInputElement | null>(null);
  const inputFondoNoticiaRef = useRef<HTMLInputElement | null>(null);
  const textareaNoticiaRef = useRef<HTMLTextAreaElement | null>(null);

  // Filtro de categoría docente para directorio
  const [filtroCategoriaDocente, setFiltroCategoriaDocente] = useState<string>("TODAS");

  // Filtros para vista dedicada de Hemeroteca (/noticias)
  const [busquedaHemeroteca, setBusquedaHemeroteca] = useState<string>("");
  const [filtroCategoriaHemeroteca, setFiltroCategoriaHemeroteca] = useState<string>("TODAS");

  // Estado de formulario CMS para Plana Docente
  const [adminFiltroCarreraDocentes, setAdminFiltroCarreraDocentes] = useState<"TODAS" | CarreraId>("TODAS");
  const [formDocente, setFormDocente] = useState({
    id: "",
    nombre_completo: "",
    grado_academico: "Dr." as "Dr." | "Dra." | "Mg." | "Lic.",
    categoria_docente: "Principal" as "Principal" | "Asociado" | "Auxiliar",
    condicion: "Nombrado" as "Nombrado" | "Contratado",
    carrera_id: "computacion-cientifica" as CarreraId,
    especialidad: "",
    lineas_investigacion: "",
    cursos_dictados_texto: "",
    correo: "",
    horario_asesoria: "",
    foto_url: "",
    cti_vitae_url: "",
    orcid_url: "",
    google_scholar_url: "",
    linkedin_url: "",
  });
  const inputFotoDocenteRef = useRef<HTMLInputElement | null>(null);
  const [subiendoFotoDocente, setSubiendoFotoDocente] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [categoriaNuevaImagen, setCategoriaNuevaImagen] = useState<"Logo Institucional" | "Banner Noticia" | "Foto Facultad" | "Fondo Hero Home">("Banner Noticia");
  const [subiendoStorage, setSubiendoStorage] = useState(false);
  const [urlCopiadaId, setUrlCopiadaId] = useState<string | null>(null);

  const [adminFiltroCarreraMalla, setAdminFiltroCarreraMalla] = useState<CarreraId>("computacion-cientifica");
  const [formCursoMalla, setFormCursoMalla] = useState({
    id: "",
    carrera_id: "computacion-cientifica" as CarreraId,
    ciclo: 3,
    codigo: "",
    nombre_curso: "",
    creditos: 4.0,
    tipo_curso: "O" as "O" | "E",
    prerequisitosTexto: "",
  });

  const [toast, setToast] = useState<string | null>(null);
  const lanzarToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4200);
  };

  // ==========================================================================
  // 4. NAVEGACIÓN HISTÓRICA CON RETROCESOS (BOTÓN "ATRÁS" DEL NAVEGADOR)
  // ==========================================================================
  const modalesAbiertosRef = useRef(false);
  useEffect(() => {
    modalesAbiertosRef.current = Boolean(docenteModalActivo || servicioModalInfo || modalSubirAbierto);
  }, [docenteModalActivo, servicioModalInfo, modalSubirAbierto]);

  const aplicarHashAEstado = useCallback((hashRaw: string) => {
    const hash = (hashRaw || "").replace(/^#/, "").trim();
    if (!hash || hash === "/") {
      setVistaActual("/");
      return;
    }
    if (hash.startsWith("/carreras/")) {
      const id = decodeURIComponent(hash.replace("/carreras/", "").trim()) as CarreraId;
      if (id) {
        setCarreraSeleccionadaId(id);
      }
      setVistaActual("/carreras/[id]");
      return;
    }
    if (hash.startsWith("/noticias/")) {
      const idNot = hash.replace("/noticias/", "").trim();
      if (idNot) setNoticiaSeleccionadaId(idNot);
      setVistaActual("/noticias/[id]");
      return;
    }
    if (hash === "/noticias") {
      setVistaActual("/noticias");
      return;
    }
    if (hash === "/orgullo" || hash.startsWith("/orgullo")) {
      setVistaActual("/orgullo");
      return;
    }
    if (hash === "/docentes" || hash.startsWith("/docentes/")) {
      const idCar = decodeURIComponent(hash.replace("/docentes/", "").replace("/docentes", "").trim());
      if (idCar) {
        setFiltroDocenteCarrera(idCar as "TODAS" | CarreraId);
      }
      setVistaActual("/docentes");
      return;
    }
    if (hash === "/repositorio") {
      setVistaActual("/repositorio");
      return;
    }
    if (hash === "/tesis" || hash.startsWith("/tesis")) {
      setVistaActual("/tesis");
      return;
    }
    if (hash === "/recursos" || hash.startsWith("/recursos")) {
      setVistaActual("/recursos");
      return;
    }
    if (hash === "/transparencia" || hash.startsWith("/transparencia")) {
      setVistaActual("/transparencia");
      return;
    }
    if (hash === "/contacto") {
      setVistaActual("/contacto");
      return;
    }
    if (hash === "/tutorias" || hash.startsWith("/tutorias")) {
      setVistaActual("/tutorias");
      return;
    }
    if (hash === "/admin") {
      setVistaActual("/admin");
      return;
    }
    setVistaActual("/");
  }, []);

  const navegar = useCallback(
    (
      nuevaVista: VistaPortal,
      params?: {
        carreraId?: CarreraId;
        noticiaId?: string;
        docenteCarrera?: "TODAS" | CarreraId;
        skipScroll?: boolean;
      }
    ) => {
      const idCarreraFinal = params?.carreraId || carreraSeleccionadaId;
      const idNoticiaFinal = params?.noticiaId || noticiaSeleccionadaId;

      if (params?.carreraId) setCarreraSeleccionadaId(params.carreraId);
      if (params?.noticiaId) setNoticiaSeleccionadaId(params.noticiaId);
      if (params?.docenteCarrera) setFiltroDocenteCarrera(params.docenteCarrera);

      setVistaActual(nuevaVista);

      if (typeof window !== "undefined") {
        let nuevoHash = "#/";
        if (nuevaVista === "/carreras/[id]") {
          nuevoHash = `#/carreras/${idCarreraFinal}`;
        } else if (nuevaVista === "/noticias/[id]") {
          nuevoHash = `#/noticias/${idNoticiaFinal}`;
        } else if (nuevaVista === "/repositorio") {
          nuevoHash = "#/repositorio";
        } else if (nuevaVista === "/tesis") {
          nuevoHash = "#/tesis";
        } else if (nuevaVista === "/recursos") {
          nuevoHash = "#/recursos";
        } else if (nuevaVista === "/transparencia") {
        nuevoHash = "#/transparencia";
      } else if (nuevaVista === "/contacto") {
          nuevoHash = "#/contacto";
        } else if (nuevaVista === "/admin") {
          nuevoHash = "#/admin";
        } else if (nuevaVista === "/noticias") {
          nuevoHash = "#/noticias";
        } else if (nuevaVista === "/orgullo") {
          nuevoHash = "#/orgullo";
        } else if (nuevaVista === "/tutorias") {
          nuevoHash = "#/tutorias";
        } else if (nuevaVista === "/docentes") {
          const escId = params?.docenteCarrera || filtroDocenteCarrera;
          nuevoHash = escId && escId !== "TODAS" ? `#/docentes/${escId}` : "#/docentes";
        }

        if (window.location.hash !== nuevoHash) {
          window.history.pushState(
            {
              vista: nuevaVista,
              carreraId: idCarreraFinal,
              noticiaId: idNoticiaFinal,
              docenteCarrera: params?.docenteCarrera || filtroDocenteCarrera,
            },
            "",
            nuevoHash
          );
        }
        if (!params?.skipScroll) {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }
    },
    [carreraSeleccionadaId, noticiaSeleccionadaId, filtroDocenteCarrera]
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hash && window.location.hash !== "#/") {
      aplicarHashAEstado(window.location.hash);
    } else if (window.location.pathname && window.location.pathname !== "/") {
      aplicarHashAEstado(window.location.pathname);
    } else {
      window.history.replaceState({ vista: "/" }, "", "#/");
    }

    const handlePopState = () => {
      if (modalesAbiertosRef.current) {
        setDocenteModalActivo(null);
        setServicioModalInfo(null);
        setModalSubirAbierto(false);
        return;
      }
      aplicarHashAEstado(window.location.hash || window.location.pathname);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [aplicarHashAEstado]);

  // ==========================================================================
  // 1. PERSISTENCIA REAL EN SUPABASE (`portal_config`) Y CARGA INICIAL
  // ==========================================================================
  useEffect(() => {
    let activo = true;
    const aplicarHeroCfgDesdeString = (rawUrl: string) => {
      const [cleanUrl, cfgHash] = rawUrl.split("#fcm_cfg=");
      const urlFinal = cleanUrl || HERO_BG_DEFAULT;
      setHeroBgUrl(urlFinal);
      setHeroBgInputUrl(urlFinal);
      if (cfgHash) {
        const [bStr, opStr, colStr] = cfgHash.split("|");
        const bVal = Number(bStr);
        const opVal = Number(opStr);
        if (!Number.isNaN(bVal) && bVal >= 0 && bVal <= 12) setHeroBlur(bVal);
        if (!Number.isNaN(opVal) && opVal >= 0 && opVal <= 95) setHeroOverlayOpacity(opVal);
        if (colStr) setHeroOverlayColor(decodeURIComponent(colStr));
      }
    };

    const cargarConfiguracionDesdeSupabase = async () => {
      try {
        if (typeof window !== "undefined") {
          const localLogo = window.localStorage.getItem("fcm_logo_url");
          const localHeroBg = window.localStorage.getItem("fcm_hero_bg_url");
          const localHeroBlur = window.localStorage.getItem("fcm_hero_blur");
          const localHeroOpacity = window.localStorage.getItem("fcm_hero_overlay_opacity");
          const localHeroColor = window.localStorage.getItem("fcm_hero_overlay_color");
          const localCarreras = window.localStorage.getItem("fcm_carreras_data");
          const localNoticias = window.localStorage.getItem("fcm_noticias_data");
          const localStorageImgs = window.localStorage.getItem("fcm_storage_data");
          const localDocentes = window.localStorage.getItem("fcm_docentes_data");
          const localResenas = window.localStorage.getItem("fcm_resenas_docentes");
          const localMateriales = window.localStorage.getItem("fcm_materiales_data");

          const localOrgullo = window.localStorage.getItem("fcm_orgullo_data");
          if (localOrgullo && activo) {
            try {
              const parsedOrg = JSON.parse(localOrgullo);
              if (Array.isArray(parsedOrg) && parsedOrg.length > 0) setOrgulloItems(parsedOrg);
            } catch {}
          }

          const localTransparencia = window.localStorage.getItem("fcm_transparencia_data");
          if (localTransparencia && activo) {
            try {
              const parsedTrans = JSON.parse(localTransparencia);
              if (Array.isArray(parsedTrans) && parsedTrans.length > 0) setDocumentosTransparencia(parsedTrans);
            } catch {}
          }

          if (localLogo && activo) setLogoUrl(localLogo);
          if (localHeroBg && activo) {
            aplicarHeroCfgDesdeString(localHeroBg);
          }
          if (localHeroBlur !== null && activo) {
            const b = Number(localHeroBlur);
            if (!Number.isNaN(b)) setHeroBlur(b);
          }
          if (localHeroOpacity !== null && activo) {
            const op = Number(localHeroOpacity);
            if (!Number.isNaN(op)) setHeroOverlayOpacity(op);
          }
          if (localHeroColor && activo) {
            setHeroOverlayColor(localHeroColor);
          }
          const localAccesibilidad = window.localStorage.getItem("fcm_accesibilidad_data");
          let tieneEstructuraLocal = false;
          if (localAccesibilidad && activo) {
            try {
              const parsedAcc = JSON.parse(localAccesibilidad);
              if (parsedAcc?.estructura_unmsm) {
                tieneEstructuraLocal = Boolean(parsedAcc.estructura_unmsm.version);
                if (Array.isArray(parsedAcc.estructura_unmsm.areas) && parsedAcc.estructura_unmsm.areas.length > 0) {
                  setAreasAcademicas(parsedAcc.estructura_unmsm.areas);
                }
                if (Array.isArray(parsedAcc.estructura_unmsm.facultades) && parsedAcc.estructura_unmsm.facultades.length > 0) {
                  setFacultades(parsedAcc.estructura_unmsm.facultades);
                }
              }
            } catch {}
          }
          if (localCarreras && activo) {
            try {
              const parsed = JSON.parse(localCarreras);
              if (Array.isArray(parsed) && parsed.length > 0) {
                const combinadas = fusionarCarrerasConCatalogoUnmsm(
                  CARRERAS_FCM_INICIALES,
                  parsed,
                  tieneEstructuraLocal
                );
                setCarreras(normalizarCarrerasConBento(combinadas));
              }
            } catch {}
          }
          const localCalendario = window.localStorage.getItem("fcm_calendario_data");
          if (localCalendario && activo) {
            try {
              const parsedCal = JSON.parse(localCalendario);
              if (parsedCal && Array.isArray(parsedCal.actividades)) setCalendarioConfig(parsedCal);
            } catch {}
          }
          const localAsistente = window.localStorage.getItem("fcm_asistente_ia_data");
          if (localAsistente && activo) {
            try {
              const parsedAsist = JSON.parse(localAsistente);
              if (parsedAsist && Array.isArray(parsedAsist.faqs)) setAsistenteConfig(parsedAsist);
            } catch {}
          }
          if (localAccesibilidad && activo) {
            try {
              const parsedAcc = JSON.parse(localAccesibilidad);
              if (parsedAcc && typeof parsedAcc.habilitado === "boolean") {
                const tieneModoExplicito = typeof parsedAcc.modo_avance_1 === "boolean";
                const modoAvanceLocal = tieneModoExplicito ? parsedAcc.modo_avance_1 : true;
                const disenoLocal: DisenoPortadaId =
                  tieneModoExplicito &&
                  ["bento_moderno", "harvard_editorial", "academico_moderno"].includes(parsedAcc.diseno_portada_activo)
                    ? parsedAcc.diseno_portada_activo
                    : modoAvanceLocal
                    ? "bento_moderno"
                    : "academico_moderno";
                setAccesibilidadConfig({ ...parsedAcc, diseno_portada_activo: disenoLocal, modo_avance_1: modoAvanceLocal });
                if (parsedAcc.tipografia_activa) setTipografiaActiva(parsedAcc.tipografia_activa);
                setModoAvance1(modoAvanceLocal);
                setDisenoPortadaActivo(disenoLocal);
                if (parsedAcc.tutorias_ia_config && Array.isArray(parsedAcc.tutorias_ia_config.disponibilidades)) {
                  setTutoriasConfig(parsedAcc.tutorias_ia_config);
                }
                if (parsedAcc.hero_config_bento && parsedAcc.hero_config_bento.hero_bg_url) {
                  setHeroConfigBento(parsedAcc.hero_config_bento);
                }
                if (parsedAcc.hero_config_harvard && parsedAcc.hero_config_harvard.hero_bg_url) {
                  setHeroConfigHarvard(parsedAcc.hero_config_harvard);
                }
                if (parsedAcc.hero_config_academico && parsedAcc.hero_config_academico.hero_bg_url) {
                  setHeroConfigAcademico(parsedAcc.hero_config_academico);
                }
              }
            } catch {}
          }
          const localHeroBento = window.localStorage.getItem("fcm_hero_config_bento");
          if (localHeroBento && activo) {
            try {
              const parsedBento = JSON.parse(localHeroBento);
              if (parsedBento && typeof parsedBento.hero_bg_url === "string") {
                setHeroConfigBento(parsedBento);
              }
            } catch {}
          }
          const localHeroHarvard = window.localStorage.getItem("fcm_hero_config_harvard");
          if (localHeroHarvard && activo) {
            try {
              const parsedHarvard = JSON.parse(localHeroHarvard);
              if (parsedHarvard && typeof parsedHarvard.hero_bg_url === "string") {
                setHeroConfigHarvard(parsedHarvard);
              }
            } catch {}
          }
          const localHeroAcademico = window.localStorage.getItem("fcm_hero_config_academico");
          if (localHeroAcademico && activo) {
            try {
              const parsedAcademico = JSON.parse(localHeroAcademico);
              if (parsedAcademico && typeof parsedAcademico.hero_bg_url === "string") {
                setHeroConfigAcademico(parsedAcademico);
              }
            } catch {}
          }
          const localTipografia = window.localStorage.getItem("fcm_tipografia_activa") as TipografiaPortalId | null;
          if (
            localTipografia &&
            ["inter", "merriweather", "outfit", "atkinson"].includes(localTipografia) &&
            activo
          ) {
            setTipografiaActiva(localTipografia);
          }
          const localTutoriasIA = window.localStorage.getItem("fcm_tutorias_ia_data");
          if (localTutoriasIA && activo) {
            try {
              const parsedTut = JSON.parse(localTutoriasIA);
              if (parsedTut && Array.isArray(parsedTut.disponibilidades)) {
                setTutoriasConfig(parsedTut);
              }
            } catch {}
          }
          if (localNoticias && activo) {
            const parsed = JSON.parse(localNoticias);
            if (Array.isArray(parsed) && parsed.length > 0) setNoticias(parsed);
          }
          if (localStorageImgs && activo) {
            const parsed = JSON.parse(localStorageImgs);
            if (Array.isArray(parsed) && parsed.length > 0) setImagenesStorage(parsed);
          }
          if (localDocentes && activo) {
            const parsed = JSON.parse(localDocentes);
            if (Array.isArray(parsed) && parsed.length > 0) setDocentes(parsed);
          }
          if (localResenas && activo) {
            const parsed = JSON.parse(localResenas);
            if (Array.isArray(parsed) && parsed.length > 0) setResenasDocentes(parsed);
          }
          if (localMateriales && activo) {
            const parsed = JSON.parse(localMateriales);
            if (Array.isArray(parsed)) {
              const limpios = parsed.filter(
                (m: MaterialRepositorio) =>
                  m.id !== "mat-pend-1" &&
                  m.id !== "mat-pend-2" &&
                  (!m.estado || m.estado === "aprobado")
              );
              setMateriales(limpios);
            }
          }
          // SEGURIDAD PII: Limpiar residuos legados de tickets privados en localStorage público
          window.localStorage.removeItem("fcm_tickets_data");
        }

        // SEGURIDAD PII: Leer configuración pública filtrada desde /api/public/config
        // (nunca consultar SELECT * a portal_config directamente desde el navegador con clave anon)
        const respPublic = await fetch("/api/public/config", { cache: "no-store" });
        const jsonPublic = respPublic.ok ? await respPublic.json() : null;
        const data = jsonPublic?.ok ? jsonPublic.data : null;
        const error = !respPublic.ok;

        if (!error && data && activo) {
          if (data.logo_url && typeof data.logo_url === "string") {
            setLogoUrl(data.logo_url);
            if (typeof window !== "undefined") window.localStorage.setItem("fcm_logo_url", data.logo_url);
          }
          if (data.hero_bg_url && typeof data.hero_bg_url === "string") {
            aplicarHeroCfgDesdeString(data.hero_bg_url);
            if (typeof window !== "undefined") window.localStorage.setItem("fcm_hero_bg_url", data.hero_bg_url);
          }
          if (typeof data.hero_blur === "number") {
            setHeroBlur(data.hero_blur);
            if (typeof window !== "undefined") window.localStorage.setItem("fcm_hero_blur", String(data.hero_blur));
          }
          if (typeof data.hero_overlay_opacity === "number") {
            setHeroOverlayOpacity(data.hero_overlay_opacity);
            if (typeof window !== "undefined") window.localStorage.setItem("fcm_hero_overlay_opacity", String(data.hero_overlay_opacity));
          }
          if (typeof data.hero_overlay_color === "string" && data.hero_overlay_color) {
            setHeroOverlayColor(data.hero_overlay_color);
            if (typeof window !== "undefined") window.localStorage.setItem("fcm_hero_overlay_color", data.hero_overlay_color);
          }
          const estructuraRemotaPrevia =
            data.accesibilidad_data?.estructura_unmsm ||
            (Array.isArray(data.storage_data)
              ? data.storage_data.find((x: { id?: string; accesibilidad_config?: AccesibilidadConfig }) => x && x.id === "__fcm_accesibilidad_config__")?.accesibilidad_config?.estructura_unmsm
              : undefined);
          if (estructuraRemotaPrevia) {
            if (Array.isArray(estructuraRemotaPrevia.areas) && estructuraRemotaPrevia.areas.length > 0) {
              setAreasAcademicas(estructuraRemotaPrevia.areas);
            }
            if (Array.isArray(estructuraRemotaPrevia.facultades) && estructuraRemotaPrevia.facultades.length > 0) {
              setFacultades(estructuraRemotaPrevia.facultades);
            }
          }
          if (Array.isArray(data.carreras_data) && data.carreras_data.length > 0) {
            const combinadasRemotas = fusionarCarrerasConCatalogoUnmsm(
              CARRERAS_FCM_INICIALES,
              data.carreras_data,
              Boolean(estructuraRemotaPrevia?.version)
            );
            const carrerasNorm = normalizarCarrerasConBento(combinadasRemotas);
            setCarreras(carrerasNorm);
            const inicial = carrerasNorm.find((c: Carrera) => c.id === "computacion-cientifica") || carrerasNorm[0];
            if (inicial) {
              setUrlImagenCarreraInput(inicial.imagen_referencial_url);
              setUrlTripticoCarreraInput(inicial.triptico_pdf_url);
              setUrlPosterCarreraInput(inicial.poster_pdf_url || "");
            }
            if (typeof window !== "undefined") window.localStorage.setItem("fcm_carreras_data", JSON.stringify(carrerasNorm));
          }
          if (Array.isArray(data.noticias_data) && data.noticias_data.length > 0) {
            setNoticias(data.noticias_data);
            if (typeof window !== "undefined") window.localStorage.setItem("fcm_noticias_data", JSON.stringify(data.noticias_data));
          }
          if (Array.isArray(data.storage_data) && data.storage_data.length > 0) {
            setImagenesStorage(data.storage_data);
            if (typeof window !== "undefined") window.localStorage.setItem("fcm_storage_data", JSON.stringify(data.storage_data));
          }
          if (Array.isArray(data.docentes_data) && data.docentes_data.length > 0) {
            setDocentes(data.docentes_data);
            if (typeof window !== "undefined") window.localStorage.setItem("fcm_docentes_data", JSON.stringify(data.docentes_data));
          }
          if (Array.isArray(data.resenas_docentes) && data.resenas_docentes.length > 0) {
            setResenasDocentes(data.resenas_docentes);
            if (typeof window !== "undefined") window.localStorage.setItem("fcm_resenas_docentes", JSON.stringify(data.resenas_docentes));
          }
          
          if (Array.isArray(data.orgullo_data) && data.orgullo_data.length > 0) {
            setOrgulloItems(data.orgullo_data);
            if (typeof window !== "undefined") window.localStorage.setItem("fcm_orgullo_data", JSON.stringify(data.orgullo_data));
          } else if (Array.isArray(data.storage_data)) {
            const metaOrg = data.storage_data.find((x: { id?: string; orgullo_items?: OrgulloItem[] }) => x && x.id === "__fcm_orgullo_config__");
            if (metaOrg && Array.isArray(metaOrg.orgullo_items) && metaOrg.orgullo_items.length > 0) {
              setOrgulloItems(metaOrg.orgullo_items);
              if (typeof window !== "undefined") window.localStorage.setItem("fcm_orgullo_data", JSON.stringify(metaOrg.orgullo_items));
            }
          }

          if (Array.isArray(data.transparencia_data) && data.transparencia_data.length > 0) {
            setDocumentosTransparencia(data.transparencia_data);
            if (typeof window !== "undefined") window.localStorage.setItem("fcm_transparencia_data", JSON.stringify(data.transparencia_data));
          } else if (Array.isArray(data.storage_data)) {
            const metaTrans = data.storage_data.find((x: { id?: string; transparencia_items?: DocumentoTransparencia[] }) => x && x.id === "__fcm_transparencia_config__");
            if (metaTrans && Array.isArray(metaTrans.transparencia_items) && metaTrans.transparencia_items.length > 0) {
              setDocumentosTransparencia(metaTrans.transparencia_items);
              if (typeof window !== "undefined") window.localStorage.setItem("fcm_transparencia_data", JSON.stringify(metaTrans.transparencia_items));
            }
          }

          if (Array.isArray(data.materiales_data) && data.materiales_data.length > 0) {
            const limpios = data.materiales_data.filter((m: MaterialRepositorio) => m.id !== "mat-pend-1" && m.id !== "mat-pend-2");
            setMateriales(limpios);
            if (typeof window !== "undefined") window.localStorage.setItem("fcm_materiales_data", JSON.stringify(limpios));
          }

          if (data.calendario_data && Array.isArray(data.calendario_data.actividades)) {
            setCalendarioConfig(data.calendario_data);
            if (typeof window !== "undefined") window.localStorage.setItem("fcm_calendario_data", JSON.stringify(data.calendario_data));
          } else if (Array.isArray(data.storage_data)) {
            const metaCal = data.storage_data.find((x: { id?: string; calendario_config?: CalendarioSemestralConfig }) => x && x.id === "__fcm_calendario_config__");
            if (metaCal?.calendario_config && Array.isArray(metaCal.calendario_config.actividades)) {
              setCalendarioConfig(metaCal.calendario_config);
              if (typeof window !== "undefined") window.localStorage.setItem("fcm_calendario_data", JSON.stringify(metaCal.calendario_config));
            }
          }

          if (data.asistente_ia_data && Array.isArray(data.asistente_ia_data.faqs)) {
            setAsistenteConfig(data.asistente_ia_data);
            if (typeof window !== "undefined") window.localStorage.setItem("fcm_asistente_ia_data", JSON.stringify(data.asistente_ia_data));
          } else if (Array.isArray(data.storage_data)) {
            const metaAsist = data.storage_data.find((x: { id?: string; asistente_ia_config?: AsistenteIAConfig }) => x && x.id === "__fcm_asistente_ia_config__");
            if (metaAsist?.asistente_ia_config && Array.isArray(metaAsist.asistente_ia_config.faqs)) {
              setAsistenteConfig(metaAsist.asistente_ia_config);
              if (typeof window !== "undefined") window.localStorage.setItem("fcm_asistente_ia_data", JSON.stringify(metaAsist.asistente_ia_config));
            }
          }

          const remoteAcc: AccesibilidadConfig | undefined =
            data.accesibilidad_data && typeof data.accesibilidad_data.habilitado === "boolean"
              ? data.accesibilidad_data
              : Array.isArray(data.storage_data)
              ? data.storage_data.find((x: { id?: string; accesibilidad_config?: AccesibilidadConfig }) => x && x.id === "__fcm_accesibilidad_config__")?.accesibilidad_config
              : undefined;

          if (remoteAcc && typeof remoteAcc.habilitado === "boolean") {
            const tieneModoExplicito = typeof remoteAcc.modo_avance_1 === "boolean";
            const modoAvanceRemoto = tieneModoExplicito ? Boolean(remoteAcc.modo_avance_1) : true;
            const disenoRemoto: DisenoPortadaId =
              tieneModoExplicito &&
              remoteAcc.diseno_portada_activo &&
              ["bento_moderno", "harvard_editorial", "academico_moderno"].includes(remoteAcc.diseno_portada_activo)
                ? remoteAcc.diseno_portada_activo
                : modoAvanceRemoto
                ? "bento_moderno"
                : "academico_moderno";

            const accNormalizado: AccesibilidadConfig = {
              ...remoteAcc,
              modo_avance_1: modoAvanceRemoto,
              diseno_portada_activo: disenoRemoto,
            };
            setAccesibilidadConfig(accNormalizado);
            setModoAvance1(modoAvanceRemoto);
            setDisenoPortadaActivo(disenoRemoto);
            if (typeof window !== "undefined") {
              window.localStorage.setItem("fcm_accesibilidad_data", JSON.stringify(accNormalizado));
            }
            if (
              remoteAcc.tutorias_ia_config &&
              Array.isArray(remoteAcc.tutorias_ia_config.disponibilidades)
            ) {
              setTutoriasConfig(remoteAcc.tutorias_ia_config);
              if (typeof window !== "undefined")
                window.localStorage.setItem("fcm_tutorias_ia_data", JSON.stringify(remoteAcc.tutorias_ia_config));
            }
            if (
              remoteAcc.tipografia_activa &&
              ["inter", "merriweather", "outfit", "atkinson"].includes(remoteAcc.tipografia_activa)
            ) {
              setTipografiaActiva(remoteAcc.tipografia_activa);
              if (typeof window !== "undefined")
                window.localStorage.setItem("fcm_tipografia_activa", remoteAcc.tipografia_activa);
            }
          }

          if (
            typeof data.tipografia_activa === "string" &&
            ["inter", "merriweather", "outfit", "atkinson"].includes(data.tipografia_activa)
          ) {
            setTipografiaActiva(data.tipografia_activa as TipografiaPortalId);
            if (typeof window !== "undefined")
              window.localStorage.setItem("fcm_tipografia_activa", data.tipografia_activa);
          }

          const remoteHeroBento =
            data.hero_config_bento || data.accesibilidad_data?.hero_config_bento;
          if (remoteHeroBento && typeof remoteHeroBento.hero_bg_url === "string") {
            setHeroConfigBento(remoteHeroBento);
            if (typeof window !== "undefined")
              window.localStorage.setItem("fcm_hero_config_bento", JSON.stringify(remoteHeroBento));
          } else if (data.hero_bg_url && typeof data.hero_bg_url === "string") {
            const cleanUrl = (data.hero_bg_url.split("#fcm_cfg=")[0] || "").trim() || HERO_BG_DEFAULT;
            setHeroConfigBento((prev) => ({
              ...prev,
              hero_bg_url: cleanUrl,
              hero_blur: typeof data.hero_blur === "number" ? data.hero_blur : prev.hero_blur,
              hero_overlay_opacity:
                typeof data.hero_overlay_opacity === "number"
                  ? data.hero_overlay_opacity
                  : prev.hero_overlay_opacity,
              hero_overlay_color:
                typeof data.hero_overlay_color === "string" && data.hero_overlay_color
                  ? data.hero_overlay_color
                  : prev.hero_overlay_color,
            }));
          }

          const remoteHeroHarvard =
            data.hero_config_harvard || data.accesibilidad_data?.hero_config_harvard;
          if (remoteHeroHarvard && typeof remoteHeroHarvard.hero_bg_url === "string") {
            setHeroConfigHarvard(remoteHeroHarvard);
            if (typeof window !== "undefined")
              window.localStorage.setItem("fcm_hero_config_harvard", JSON.stringify(remoteHeroHarvard));
          }

          const remoteHeroAcademico =
            data.hero_config_academico || data.accesibilidad_data?.hero_config_academico;
          if (remoteHeroAcademico && typeof remoteHeroAcademico.hero_bg_url === "string") {
            setHeroConfigAcademico(remoteHeroAcademico);
            if (typeof window !== "undefined")
              window.localStorage.setItem("fcm_hero_config_academico", JSON.stringify(remoteHeroAcademico));
          }
        }
      } catch {
        // Mantiene estado por defecto si la tabla aún no fue creada
      } finally {
        if (activo) setCargandoConfig(false);
      }
    };
    cargarConfiguracionDesdeSupabase();

    // Verificación de sesión de administrador segura en servidor al cargar
    fetch("/api/admin/auth")
      .then((r) => r.json())
      .then((d) => {
        if (d?.authenticated) setAdminAutenticado(true);
        if (d?.locked && typeof d?.retryAfterSeconds === "number" && d.retryAfterSeconds > 0) {
          setBloqueoSegundosRestantes(d.retryAfterSeconds);
        }
      })
      .catch(() => {});

    return () => { activo = false; };
  }, []);

  // Hidratación de datos privados (tickets, tutorías y colas pendientes) EXCLUSIVA para sesión admin autenticada
  useEffect(() => {
    if (!adminAutenticado) return;
    let mounted = true;
    fetch("/api/admin/config", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (!mounted || !res?.ok || !res.data) return;
        if (Array.isArray(res.data.tickets_data)) {
          setTickets(res.data.tickets_data);
        }
        if (Array.isArray(res.data.resenas_docentes) && res.data.resenas_docentes.length > 0) {
          setResenasDocentes(res.data.resenas_docentes);
        }
        if (Array.isArray(res.data.materiales_data) && res.data.materiales_data.length > 0) {
          const limpios = res.data.materiales_data.filter(
            (m: MaterialRepositorio) => m.id !== "mat-pend-1" && m.id !== "mat-pend-2"
          );
          setMateriales(limpios);
        }
        if (
          res.data.tutorias_ia_config &&
          Array.isArray(res.data.tutorias_ia_config.disponibilidades)
        ) {
          setTutoriasConfig(res.data.tutorias_ia_config);
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [adminAutenticado]);

  // Temporizador en tiempo real para desbloqueo de IP tras ataques de fuerza bruta (Pilar 6)
  useEffect(() => {
    if (bloqueoSegundosRestantes <= 0) return;
    const timer = setInterval(() => {
      setBloqueoSegundosRestantes((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [bloqueoSegundosRestantes]);

  const sincronizarPortalConfigSupabase = async (cambios: {
    logo_url?: string;
    hero_bg_url?: string;
    hero_blur?: number;
    hero_overlay_opacity?: number;
    hero_overlay_color?: string;
    carreras_data?: Carrera[];
    noticias_data?: Noticia[];
    storage_data?: ImagenStorage[];
    docentes_data?: Docente[];
    resenas_docentes?: ResenaDocente[];
    materiales_data?: MaterialRepositorio[];
    tickets_data?: TicketSoporte[];
    orgullo_data?: OrgulloItem[];
    transparencia_data?: DocumentoTransparencia[];
    calendario_data?: CalendarioSemestralConfig;
    asistente_ia_data?: AsistenteIAConfig;
    accesibilidad_data?: AccesibilidadConfig;
    tipografia_activa?: TipografiaPortalId;
    diseno_portada_activo?: DisenoPortadaId;
    hero_config_bento?: HeroBentoConfig;
    hero_config_harvard?: HeroHarvardConfig;
    hero_config_academico?: HeroAcademicoConfig;
  }): Promise<boolean> => {
    if (typeof window !== "undefined" && cambios.transparencia_data) {
      window.localStorage.setItem("fcm_transparencia_data", JSON.stringify(cambios.transparencia_data));
    }
    if (typeof window !== "undefined") {
      if (cambios.logo_url) window.localStorage.setItem("fcm_logo_url", cambios.logo_url);
      if (cambios.hero_bg_url) window.localStorage.setItem("fcm_hero_bg_url", cambios.hero_bg_url);
      if (typeof cambios.hero_blur === "number") window.localStorage.setItem("fcm_hero_blur", String(cambios.hero_blur));
      if (typeof cambios.hero_overlay_opacity === "number") window.localStorage.setItem("fcm_hero_overlay_opacity", String(cambios.hero_overlay_opacity));
      if (cambios.hero_overlay_color) window.localStorage.setItem("fcm_hero_overlay_color", cambios.hero_overlay_color);
      if (cambios.carreras_data) window.localStorage.setItem("fcm_carreras_data", JSON.stringify(cambios.carreras_data));
      if (cambios.noticias_data) window.localStorage.setItem("fcm_noticias_data", JSON.stringify(cambios.noticias_data));
      if (cambios.storage_data) window.localStorage.setItem("fcm_storage_data", JSON.stringify(cambios.storage_data));
      if (cambios.docentes_data) window.localStorage.setItem("fcm_docentes_data", JSON.stringify(cambios.docentes_data));
      if (cambios.resenas_docentes) window.localStorage.setItem("fcm_resenas_docentes", JSON.stringify(cambios.resenas_docentes));
      if (cambios.materiales_data) window.localStorage.setItem("fcm_materiales_data", JSON.stringify(cambios.materiales_data));
      if (cambios.orgullo_data) window.localStorage.setItem("fcm_orgullo_data", JSON.stringify(cambios.orgullo_data));
      if (cambios.calendario_data) window.localStorage.setItem("fcm_calendario_data", JSON.stringify(cambios.calendario_data));
      if (cambios.asistente_ia_data) window.localStorage.setItem("fcm_asistente_ia_data", JSON.stringify(cambios.asistente_ia_data));
      if (cambios.accesibilidad_data) window.localStorage.setItem("fcm_accesibilidad_data", JSON.stringify(cambios.accesibilidad_data));
      if (cambios.tipografia_activa) window.localStorage.setItem("fcm_tipografia_activa", cambios.tipografia_activa);
      if (cambios.diseno_portada_activo) window.localStorage.setItem("fcm_diseno_portada_activo", cambios.diseno_portada_activo);
      if (cambios.hero_config_bento) window.localStorage.setItem("fcm_hero_config_bento", JSON.stringify(cambios.hero_config_bento));
      if (cambios.hero_config_harvard) window.localStorage.setItem("fcm_hero_config_harvard", JSON.stringify(cambios.hero_config_harvard));
      if (cambios.hero_config_academico) window.localStorage.setItem("fcm_hero_config_academico", JSON.stringify(cambios.hero_config_academico));
    }

    // Sincronización exclusiva por Servidor Seguro (Route Handler /api/admin/sync con cookie HMAC y RLS)
    try {
      const res = await fetch("/api/admin/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cambios),
      });
      if (res.ok) {
        const data = await res.json();
        return Boolean(data.ok);
      }
      return false;
    } catch {
      return false;
    }
  };

  // Guardar configuración independiente del Hero Bento Moderno
  const handleGuardarHeroBento = async (nuevaCfgBento: HeroBentoConfig) => {
    setHeroConfigBento(nuevaCfgBento);
    setHeroBgUrl(nuevaCfgBento.hero_bg_url);
    setHeroBgInputUrl(nuevaCfgBento.hero_bg_url);
    setHeroBlur(nuevaCfgBento.hero_blur);
    setHeroOverlayOpacity(nuevaCfgBento.hero_overlay_opacity);
    setHeroOverlayColor(nuevaCfgBento.hero_overlay_color);

    const nuevaAcc: AccesibilidadConfig = {
      ...accesibilidadConfig,
      hero_config_bento: nuevaCfgBento,
      hero_config_harvard: heroConfigHarvard,
    };
    setAccesibilidadConfig(nuevaAcc);

    const urlConConfig = `${nuevaCfgBento.hero_bg_url}#fcm_cfg=${nuevaCfgBento.hero_blur}|${nuevaCfgBento.hero_overlay_opacity}|${encodeURIComponent(nuevaCfgBento.hero_overlay_color)}`;
    await sincronizarPortalConfigSupabase({
      hero_bg_url: urlConConfig,
      hero_blur: nuevaCfgBento.hero_blur,
      hero_overlay_opacity: nuevaCfgBento.hero_overlay_opacity,
      hero_overlay_color: nuevaCfgBento.hero_overlay_color,
      hero_config_bento: nuevaCfgBento,
      accesibilidad_data: nuevaAcc,
    });
    lanzarToast("🔹 Carrusel Bento Moderno actualizado de forma independiente en Supabase.");
  };

  // Guardar configuración independiente del Banner Editorial Harvard
  const handleGuardarHeroHarvard = async (nuevaCfgHarvard: HeroHarvardConfig) => {
    setHeroConfigHarvard(nuevaCfgHarvard);

    const nuevaAcc: AccesibilidadConfig = {
      ...accesibilidadConfig,
      hero_config_bento: heroConfigBento,
      hero_config_harvard: nuevaCfgHarvard,
      hero_config_academico: heroConfigAcademico,
    };
    setAccesibilidadConfig(nuevaAcc);

    await sincronizarPortalConfigSupabase({
      hero_config_harvard: nuevaCfgHarvard,
      accesibilidad_data: nuevaAcc,
    });
    lanzarToast("🏛️ Banner Editorial Harvard actualizado de forma independiente en Supabase.");
  };

  // Guardar configuración independiente del Hero Campus Académico Moderno
  const handleGuardarHeroAcademico = async (nuevaCfgAcademico: HeroAcademicoConfig) => {
    setHeroConfigAcademico(nuevaCfgAcademico);

    const nuevaAcc: AccesibilidadConfig = {
      ...accesibilidadConfig,
      hero_config_bento: heroConfigBento,
      hero_config_harvard: heroConfigHarvard,
      hero_config_academico: nuevaCfgAcademico,
    };
    setAccesibilidadConfig(nuevaAcc);

    await sincronizarPortalConfigSupabase({
      hero_config_academico: nuevaCfgAcademico,
      accesibilidad_data: nuevaAcc,
    });
    lanzarToast("🎓 Hero Campus Académico Moderno actualizado de forma independiente en Supabase.");
  };

  // Botón "Usar como Logo" del CMS conectado a Supabase con upsert + alert
  const handleUsarComoLogo = async (nuevaUrlLogo: string) => {
    setLogoUrl(nuevaUrlLogo);
    const guardadoEnBd = await sincronizarPortalConfigSupabase({ logo_url: nuevaUrlLogo });
    lanzarToast("🛡️ Logo institucional actualizado y persistido en portal_config.");
    if (typeof window !== "undefined") {
      window.alert(
        guardadoEnBd
          ? "✅ Logo actualizado y guardado permanentemente en la tabla portal_config de Supabase."
          : "✅ Logo actualizado y persistido en la configuración del portal."
      );
    }
  };

  // Botón para establecer imagen y personalización de difuminado/color en el Hero del Home
  const handleUsarComoFondoHero = async (
    nuevaUrlHero: string,
    blurCustom?: number,
    opacityCustom?: number,
    colorCustom?: string
  ) => {
    const limpia = (nuevaUrlHero.split("#fcm_cfg=")[0] || "").trim() || HERO_BG_DEFAULT;
    const bFinal = typeof blurCustom === "number" ? blurCustom : heroBlur;
    const opFinal = typeof opacityCustom === "number" ? opacityCustom : heroOverlayOpacity;
    const colFinal = colorCustom || heroOverlayColor;

    setHeroBgUrl(limpia);
    setHeroBgInputUrl(limpia);
    setHeroBlur(bFinal);
    setHeroOverlayOpacity(opFinal);
    setHeroOverlayColor(colFinal);

    const urlConConfig = `${limpia}#fcm_cfg=${bFinal}|${opFinal}|${encodeURIComponent(colFinal)}`;
    await sincronizarPortalConfigSupabase({
      hero_bg_url: urlConConfig,
      hero_blur: bFinal,
      hero_overlay_opacity: opFinal,
      hero_overlay_color: colFinal,
    });
    lanzarToast("🖼️ Personalización del Hero (imagen, difuminado y color) guardada en Supabase.");
  };

  const abrirMenuServicioConHover = () => {
    if (timeoutServicioRef.current) {
      clearTimeout(timeoutServicioRef.current);
      timeoutServicioRef.current = null;
    }
    setDropdownServicioAbierto(true);
  };

  const cerrarMenuServicioConRetraso = () => {
    if (timeoutServicioRef.current) clearTimeout(timeoutServicioRef.current);
    timeoutServicioRef.current = setTimeout(() => setDropdownServicioAbierto(false), 260);
  };

  const abrirMenuFormacionConHover = () => {
    if (timeoutFormacionRef.current) {
      clearTimeout(timeoutFormacionRef.current);
      timeoutFormacionRef.current = null;
    }
    setDropdownFormacionAbierto(true);
  };

  const cerrarMenuFormacionConRetraso = () => {
    if (timeoutFormacionRef.current) clearTimeout(timeoutFormacionRef.current);
    timeoutFormacionRef.current = setTimeout(() => setDropdownFormacionAbierto(false), 260);
  };

  // Sincronización del Modo Oscuro con LocalStorage y Media Query
  useEffect(() => {
    try {
      const guardado = localStorage.getItem("fcm_theme");
      if (guardado === "dark") {
        setModoOscuro(true);
        document.documentElement.classList.add("dark");
      } else if (guardado === "light") {
        setModoOscuro(false);
        document.documentElement.classList.remove("dark");
      } else if (typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        setModoOscuro(true);
        document.documentElement.classList.add("dark");
      }
    } catch {
      // Ignorar en entornos restringidos
    }
  }, []);

  const toggleModoOscuro = () => {
    setModoOscuro((prev) => {
      const nuevo = !prev;
      try {
        localStorage.setItem("fcm_theme", nuevo ? "dark" : "light");
        if (nuevo) {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      } catch {}
      return nuevo;
    });
  };

  
  // Scroll-Reveal: Revelado animado fluido al bajar por la página
  useEffect(() => {
    if (typeof window === "undefined") return;
    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  entry.target.classList.add("is-visible");
                }
              });
            },
            {
              threshold: 0.02,
              rootMargin: "0px 0px 50px 0px",
            }
          )
        : null;

    const aplicarObservador = () => {
      const elementos = document.querySelectorAll(".reveal-on-scroll");
      elementos.forEach((el) => {
        if (observer) {
          observer.observe(el);
        } else {
          el.classList.add("is-visible");
        }
      });
    };

    aplicarObservador();
    const timeout = setTimeout(aplicarObservador, 100);

    return () => {
      clearTimeout(timeout);
      if (observer) observer.disconnect();
    };
  }, [vistaActual, carreraSeleccionadaId, cargandoConfig]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuServicioRef.current && !menuServicioRef.current.contains(event.target as Node)) {
        setDropdownServicioAbierto(false);
      }
      if (menuFormacionRef.current && !menuFormacionRef.current.contains(event.target as Node)) {
        setDropdownFormacionAbierto(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownServicioAbierto(false);
        setDropdownFormacionAbierto(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
      if (timeoutServicioRef.current) clearTimeout(timeoutServicioRef.current);
      if (timeoutFormacionRef.current) clearTimeout(timeoutFormacionRef.current);
    };
  }, []);

  const handleSeleccionarCarreraEnAdmin = (id: CarreraId) => {
    setAdminCarreraEditId(id);
    const encontrada = carreras.find((c) => c.id === id);
    if (encontrada) {
      setUrlImagenCarreraInput(encontrada.imagen_referencial_url);
      setUrlTripticoCarreraInput(encontrada.triptico_pdf_url);
      setUrlPosterCarreraInput(encontrada.poster_pdf_url || "");
    }
  };

  const cursosDependientesSubida = useMemo(
    () => malla.filter((c) => c.carrera_id === formSubidaAnon.carrera_id && c.ciclo === Number(formSubidaAnon.ciclo)),
    [malla, formSubidaAnon.carrera_id, formSubidaAnon.ciclo]
  );

  const carreraActiva = useMemo(
    () => carreras.find((c) => c.id === carreraSeleccionadaId) || CARRERAS_INICIALES[0],
    [carreras, carreraSeleccionadaId]
  );

  const cursosDeCarreraActiva = useMemo(
    () => malla.filter((c) => c.carrera_id === carreraActiva.id),
    [malla, carreraActiva.id]
  );

  const materialesAprobados = useMemo(() => materiales.filter((m) => m.estado === "aprobado"), [materiales]);
  const materialesPendientes = useMemo(() => materiales.filter((m) => m.estado === "pendiente"), [materiales]);
  const resenasPendientes = useMemo(() => resenasDocentes.filter((r) => r.estado === "pendiente"), [resenasDocentes]);

  const obtenerEstadisticasDocente = useCallback(
    (docenteId: string) => {
      const aprobadas = resenasDocentes.filter((r) => r.docente_id === docenteId && r.estado === "aprobado");
      const total = aprobadas.length;
      const promedio = total > 0 ? aprobadas.reduce((acc, item) => acc + item.puntuacion, 0) / total : 0;
      const distribucion = [5, 4, 3, 2, 1].map((estrellas) => {
        const cantidad = aprobadas.filter((r) => r.puntuacion === estrellas).length;
        const porcentaje = total > 0 ? Math.round((cantidad / total) * 100) : 0;
        return { estrellas, cantidad, porcentaje };
      });
      return { aprobadas, total, promedio, distribucion };
    },
    [resenasDocentes]
  );

  const abrirModalDocente = (doc: Docente) => {
    setDocenteModalActivo(doc);
    setHoverEstrellaDocente(0);
    setErrorResenaDocente("");
    setExitoResenaDocente(false);
    setFormResenaDocente({
      puntuacion: 5,
      curso: doc.cursos_dictados[0] || "Asignatura de la Escuela",
      autor_alias: "",
      esAnonimo: false,
      comentario: "",
      bot_trap: "",
    });
  };

  const handleEnviarResenaDocente = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!docenteModalActivo) return;

    // Protección Honeypot Anti-Spam / Bots
    if (formResenaDocente.bot_trap && formResenaDocente.bot_trap.trim() !== "") {
      setExitoResenaDocente(true);
      return;
    }

    const comentarioLimpio = formResenaDocente.comentario.trim().replace(/<[^>]*>?/gm, "");
    if (formResenaDocente.puntuacion < 1 || formResenaDocente.puntuacion > 5) {
      setErrorResenaDocente("Por favor selecciona una calificación entre 1 y 5 estrellas.");
      return;
    }
    if (comentarioLimpio.length < 10) {
      setErrorResenaDocente("El comentario debe tener al menos 10 caracteres explicando tu valoración.");
      return;
    }

    const aliasFinal = formResenaDocente.esAnonimo
      ? "Estudiante Anónimo FCM"
      : formResenaDocente.autor_alias.trim().replace(/<[^>]*>?/gm, "") || "Estudiante Anónimo FCM";

    if (adminAutenticado) {
      const nuevaResena: ResenaDocente = {
        id: `res-${Date.now()}`,
        docente_id: docenteModalActivo.id,
        puntuacion: formResenaDocente.puntuacion as 1 | 2 | 3 | 4 | 5,
        comentario: comentarioLimpio,
        curso: formResenaDocente.curso.trim() || docenteModalActivo.cursos_dictados[0] || "Asignatura General",
        autor_alias: aliasFinal,
        fecha: new Date().toISOString().split("T")[0],
        estado: "aprobado",
      };

      const nuevasResenas = [nuevaResena, ...resenasDocentes];
      setResenasDocentes(nuevasResenas);
      await sincronizarPortalConfigSupabase({ resenas_docentes: nuevasResenas });
      lanzarToast(`⭐ ¡Publicada! Reseña para ${docenteModalActivo.grado_academico} ${docenteModalActivo.nombre_completo}.`);
    } else {
      try {
        const resp = await fetch("/api/public/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            tipo: "resena",
            payload: {
              docente_id: docenteModalActivo.id,
              puntuacion: formResenaDocente.puntuacion,
              comentario: comentarioLimpio,
              curso: formResenaDocente.curso.trim() || docenteModalActivo.cursos_dictados[0] || "Asignatura General",
              autor_alias: aliasFinal,
              bot_trap: formResenaDocente.bot_trap,
            },
          }),
        });
        const resJson = await resp.json().catch(() => null);
        if (!resp.ok || !resJson?.ok) {
          setErrorResenaDocente(resJson?.error || "Error al enviar la reseña.");
          return;
        }
        if (resJson.item) {
          setResenasDocentes((prev) => [resJson.item, ...prev]);
        }
        lanzarToast(`⭐ ¡Gracias! Tu reseña para ${docenteModalActivo.grado_academico} ${docenteModalActivo.nombre_completo} ha sido registrada y enviada a moderación.`);
      } catch {
        setErrorResenaDocente("Error de conexión al registrar la reseña.");
        return;
      }
    }

    setErrorResenaDocente("");
    setExitoResenaDocente(true);
    setHoverEstrellaDocente(0);
    setFormResenaDocente({
      puntuacion: 5,
      curso: docenteModalActivo.cursos_dictados[0] || "Asignatura de la Escuela",
      autor_alias: "",
      esAnonimo: false,
      comentario: "",
      bot_trap: "",
    });
    setTimeout(() => setExitoResenaDocente(false), 5000);
  };

  const handleCambiarEstadoResenaAdmin = async (idResena: string, nuevoEstado: "aprobado" | "pendiente") => {
    const actualizadas = resenasDocentes.map((r) => (r.id === idResena ? { ...r, estado: nuevoEstado } : r));
    setResenasDocentes(actualizadas);
    await sincronizarPortalConfigSupabase({ resenas_docentes: actualizadas });
    lanzarToast(
      nuevoEstado === "aprobado"
        ? "✅ Reseña docente aprobada y visible públicamente."
        : "⏸️ Reseña docente marcada como pendiente."
    );
  };

  const handleEliminarResenaDocenteAdmin = async (idResena: string) => {
    const filtradas = resenasDocentes.filter((r) => r.id !== idResena);
    setResenasDocentes(filtradas);
    await sincronizarPortalConfigSupabase({ resenas_docentes: filtradas });
    lanzarToast("🗑️ Reseña de docente eliminada permanentemente de Supabase.");
  };

  const resultadosBusquedaHero = useMemo(() => {
    const q = busquedaGlobal.trim().toLowerCase();
    if (!q) return { cursos: [], materiales: [] };
    return {
      cursos: malla.filter((c) => c.codigo.toLowerCase().includes(q) || c.nombre_curso.toLowerCase().includes(q)).slice(0, 6),
      materiales: materialesAprobados.filter((m) => m.titulo.toLowerCase().includes(q) || m.docente.toLowerCase().includes(q)).slice(0, 4),
    };
  }, [busquedaGlobal, malla, materialesAprobados]);

  const cursosDisponiblesFiltroRepo = useMemo(
    () =>
      malla.filter((c) => {
        const okCarrera = repoFiltroCarrera === "TODAS" || c.carrera_id === repoFiltroCarrera;
        const okCiclo = repoFiltroCiclo === "TODOS" || c.ciclo === repoFiltroCiclo;
        return okCarrera && okCiclo;
      }),
    [malla, repoFiltroCarrera, repoFiltroCiclo]
  );

  const materialesFiltradosRepo = useMemo(
    () =>
      materialesAprobados.filter((m) => {
        const curso = malla.find((c) => c.id === m.curso_id);
        const cicloMat = m.ciclo || curso?.ciclo;
        if (repoFiltroCarrera !== "TODAS" && m.carrera_id !== repoFiltroCarrera) return false;
        if (repoFiltroCiclo !== "TODOS" && cicloMat !== repoFiltroCiclo) return false;
        if (repoFiltroCurso !== "TODOS" && m.curso_id !== repoFiltroCurso) return false;
        if (repoFiltroTipo !== "TODOS" && m.tipo_archivo !== repoFiltroTipo) return false;
        if (repoBusquedaTexto.trim() !== "") {
          const q = repoBusquedaTexto.toLowerCase();
          return (
            m.titulo.toLowerCase().includes(q) ||
            m.docente.toLowerCase().includes(q) ||
            Boolean(curso?.codigo.toLowerCase().includes(q)) ||
            Boolean(curso?.nombre_curso.toLowerCase().includes(q))
          );
        }
        return true;
      }),
    [materialesAprobados, malla, repoFiltroCarrera, repoFiltroCiclo, repoFiltroCurso, repoFiltroTipo, repoBusquedaTexto]
  );

  useEffect(() => {
    setRepoPaginaActual(1);
  }, [repoFiltroCarrera, repoFiltroCiclo, repoFiltroCurso, repoFiltroTipo, repoBusquedaTexto]);

  const ITEMS_POR_PAGINA_REPO = 6;
  const totalPaginasRepo = Math.max(1, Math.ceil(materialesFiltradosRepo.length / ITEMS_POR_PAGINA_REPO));
  const inicioIndiceRepo = (repoPaginaActual - 1) * ITEMS_POR_PAGINA_REPO;
  const finIndiceRepo = Math.min(inicioIndiceRepo + ITEMS_POR_PAGINA_REPO, materialesFiltradosRepo.length);
  const materialesPaginadosRepo = useMemo(() => {
    return materialesFiltradosRepo.slice(inicioIndiceRepo, inicioIndiceRepo + ITEMS_POR_PAGINA_REPO);
  }, [materialesFiltradosRepo, inicioIndiceRepo]);

  const obtenerNumerosPaginaRepo = () => {
    const paginas: (number | "...")[] = [];
    if (totalPaginasRepo <= 7) {
      for (let i = 1; i <= totalPaginasRepo; i++) paginas.push(i);
    } else {
      paginas.push(1);
      if (repoPaginaActual > 3) paginas.push("...");
      const inicio = Math.max(2, repoPaginaActual - 1);
      const fin = Math.min(totalPaginasRepo - 1, repoPaginaActual + 1);
      for (let i = inicio; i <= fin; i++) {
        if (!paginas.includes(i)) paginas.push(i);
      }
      if (repoPaginaActual < totalPaginasRepo - 2) paginas.push("...");
      paginas.push(totalPaginasRepo);
    }
    return paginas;
  };

  const cambiarPaginaRepo = (nuevaPagina: number) => {
    if (nuevaPagina < 1 || nuevaPagina > totalPaginasRepo) return;
    setRepoPaginaActual(nuevaPagina);
    const contenedor = document.getElementById("seccion-recursos-repo");
    if (contenedor) {
      contenedor.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const subirArchivoASupabaseStorage = async (file: File, carpeta: string): Promise<string> => {
    try {
      // Subida exclusiva vía Route Handler autenticado con validación de magic bytes y tamaño (<= 5 MB)
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", carpeta);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const json = await res.json();
        if (json?.ok && typeof json.url === "string" && json.url) {
          return json.url;
        }
      } else {
        const errJson = await res.json().catch(() => null);
        if (errJson?.error) {
          lanzarToast(`⚠️ ${errJson.error}`);
        }
      }
    } catch (err) {
      console.warn("Fallo upload autenticado a /api/admin/upload:", err);
    }

    // Fallback seguro solo para imágenes raster pequeñas (< 800 KB) en modo local sin Storage
    const allowedFallbackMimes = ["image/png", "image/jpeg", "image/webp", "image/avif"];
    if (!allowedFallbackMimes.includes(file.type) || file.size > 800 * 1024) {
      return "";
    }

    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        resolve(reader.result as string);
      };
      reader.onerror = () => {
        resolve("");
      };
      reader.readAsDataURL(file);
    });
  };

  const handleSubirImagenCarreraStorage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSubiendoAssetCarrera(true);
    try {
      const publicUrl = await subirArchivoASupabaseStorage(file, `carreras/${adminCarreraEditId}`);
      setUrlImagenCarreraInput(publicUrl);
      const nuevasCarreras = carreras.map((c) => (c.id === adminCarreraEditId ? { ...c, imagen_referencial_url: publicUrl } : c));
      setCarreras(nuevasCarreras);
      await sincronizarPortalConfigSupabase({ carreras_data: nuevasCarreras });
      lanzarToast(`✅ Imagen referencial de ${carreraAdminSeleccionada.nombre} guardada en Supabase.`);
    } finally {
      setSubiendoAssetCarrera(false);
      if (inputImagenCarreraRef.current) inputImagenCarreraRef.current.value = "";
    }
  };

  const handleSubirTripticoPdfStorage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSubiendoAssetCarrera(true);
    try {
      const publicUrl = await subirArchivoASupabaseStorage(file, `tripticos/${adminCarreraEditId}`);
      setUrlTripticoCarreraInput(publicUrl);
      const nuevasCarreras = carreras.map((c) =>
        c.id === adminCarreraEditId ? { ...c, triptico_pdf_url: publicUrl, triptico_nombre_archivo: file.name } : c
      );
      setCarreras(nuevasCarreras);
      await sincronizarPortalConfigSupabase({ carreras_data: nuevasCarreras });
      lanzarToast(`📥 Tríptico PDF "${file.name}" guardado en Supabase para ${carreraAdminSeleccionada.nombre}.`);
    } finally {
      setSubiendoAssetCarrera(false);
      if (inputTripticoPdfRef.current) inputTripticoPdfRef.current.value = "";
    }
  };

  const handleSubirPosterPdfStorage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSubiendoAssetCarrera(true);
    try {
      const publicUrl = await subirArchivoASupabaseStorage(file, `posters/${adminCarreraEditId}`);
      setUrlPosterCarreraInput(publicUrl);
      const nuevasCarreras = carreras.map((c) =>
        c.id === adminCarreraEditId ? { ...c, poster_pdf_url: publicUrl, poster_nombre_archivo: file.name } : c
      );
      setCarreras(nuevasCarreras);
      await sincronizarPortalConfigSupabase({ carreras_data: nuevasCarreras });
      lanzarToast(`📥 Póster de Estudios PDF "${file.name}" guardado en Supabase para ${carreraAdminSeleccionada.nombre}.`);
    } finally {
      setSubiendoAssetCarrera(false);
      if (inputPosterPdfRef.current) inputPosterPdfRef.current.value = "";
    }
  };

  const handleGuardarDatosCarreraAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    const nuevasCarreras = carreras.map((c) =>
      c.id === adminCarreraEditId
        ? {
            ...c,
            imagen_referencial_url: urlImagenCarreraInput.trim() || c.imagen_referencial_url,
            triptico_pdf_url: urlTripticoCarreraInput.trim(),
            poster_pdf_url: urlPosterCarreraInput.trim(),
          }
        : c
    );
    setCarreras(nuevasCarreras);
    await sincronizarPortalConfigSupabase({ carreras_data: nuevasCarreras });
    lanzarToast(`✅ Recursos multimedia de ${carreraAdminSeleccionada.nombre} guardados en Supabase.`);
  };

  const handleGuardarEstructuraUnmsm = async (
    nuevasAreas: AreaAcademica[],
    nuevasFacultades: FacultadUnmsm[]
  ) => {
    setAreasAcademicas(nuevasAreas);
    setFacultades(nuevasFacultades);
    const nuevaAcc: AccesibilidadConfig = {
      ...accesibilidadConfig,
      estructura_unmsm: {
        version: 1,
        areas: nuevasAreas,
        facultades: nuevasFacultades,
      },
    };
    setAccesibilidadConfig(nuevaAcc);
    await sincronizarPortalConfigSupabase({
      accesibilidad_data: nuevaAcc,
      carreras_data: carreras,
    });
    lanzarToast("🏛️ Estructura de Áreas Académicas y Facultades UNMSM guardada en Supabase.");
  };

  const handleCrearNuevaCarrera = async (nuevaCarrera: Carrera) => {
    const [normalizada] = normalizarCarrerasConBento([nuevaCarrera]);
    const nuevasCarreras = [...carreras, normalizada];
    const nuevaAcc: AccesibilidadConfig = {
      ...accesibilidadConfig,
      estructura_unmsm: {
        version: 1,
        areas: areasAcademicas,
        facultades,
      },
    };
    setCarreras(nuevasCarreras);
    setAccesibilidadConfig(nuevaAcc);
    setAdminCarreraEditId(normalizada.id);
    setUrlImagenCarreraInput(normalizada.imagen_referencial_url);
    setUrlTripticoCarreraInput(normalizada.triptico_pdf_url);
    setUrlPosterCarreraInput(normalizada.poster_pdf_url || "");
    await sincronizarPortalConfigSupabase({
      carreras_data: nuevasCarreras,
      accesibilidad_data: nuevaAcc,
    });
    lanzarToast(`✅ Escuela Profesional "${normalizada.nombre}" creada y sincronizada en Supabase.`);
  };

  const handleEliminarCarrera = async (carreraId: CarreraId) => {
    if (carreras.length <= 1) {
      lanzarToast("⚠️ Debe quedar al menos una Escuela Profesional registrada.");
      return;
    }
    const objetivo = carreras.find((c) => c.id === carreraId);
    const filtradas = carreras.filter((c) => c.id !== carreraId);
    const nuevaAcc: AccesibilidadConfig = {
      ...accesibilidadConfig,
      estructura_unmsm: {
        version: 1,
        areas: areasAcademicas,
        facultades,
      },
    };
    setCarreras(filtradas);
    setAccesibilidadConfig(nuevaAcc);
    if (adminCarreraEditId === carreraId && filtradas[0]) {
      setAdminCarreraEditId(filtradas[0].id);
      setUrlImagenCarreraInput(filtradas[0].imagen_referencial_url);
      setUrlTripticoCarreraInput(filtradas[0].triptico_pdf_url);
      setUrlPosterCarreraInput(filtradas[0].poster_pdf_url || "");
    }
    if (carreraSeleccionadaId === carreraId && filtradas[0]) {
      setCarreraSeleccionadaId(filtradas[0].id);
    }
    await sincronizarPortalConfigSupabase({
      carreras_data: filtradas,
      accesibilidad_data: nuevaAcc,
    });
    lanzarToast(`🗑️ Escuela "${objetivo?.nombre || carreraId}" eliminada de Supabase.`);
  };

  const handleActualizarCarreraCompleta = async (carreraActualizada: Carrera) => {
    const nuevasCarreras = carreras.map((c) => (c.id === carreraActualizada.id ? carreraActualizada : c));
    const nuevaAcc: AccesibilidadConfig = {
      ...accesibilidadConfig,
      estructura_unmsm: {
        version: 1,
        areas: areasAcademicas,
        facultades,
      },
    };
    setCarreras(nuevasCarreras);
    setAccesibilidadConfig(nuevaAcc);
    setUrlImagenCarreraInput(carreraActualizada.imagen_referencial_url);
    setUrlTripticoCarreraInput(carreraActualizada.triptico_pdf_url);
    setUrlPosterCarreraInput(carreraActualizada.poster_pdf_url || "");
    await sincronizarPortalConfigSupabase({
      carreras_data: nuevasCarreras,
      accesibilidad_data: nuevaAcc,
    });
    lanzarToast(`✅ Tarjeta, área/facultad y ficha de ${carreraActualizada.nombre} guardadas en Supabase.`);
  };

  const handleSubirImagenPortadaNoticia = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const publicUrl = await subirArchivoASupabaseStorage(file, "noticias");
    setFormNoticia((prev) => ({ ...prev, imagen_url: publicUrl }));
    lanzarToast("✅ Imagen de portada cargada en el formulario de la noticia.");
    if (inputImagenNoticiaRef.current) inputImagenNoticiaRef.current.value = "";
  };

  const handleSubirFondoNoticiaStorage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const publicUrl = await subirArchivoASupabaseStorage(file, "noticias-fondos");
      if (publicUrl && !publicUrl.startsWith("blob:")) {
        setFormNoticia((prev) => ({ ...prev, fondo_imagen_url: publicUrl }));
        lanzarToast("✅ Fondo de carrusel cargado y persistente.");
      } else {
        lanzarToast("⚠️ No se pudo generar una URL persistente.");
      }
    } catch {
      lanzarToast("❌ Error al procesar imagen de fondo.");
    } finally {
      if (inputFondoNoticiaRef.current) inputFondoNoticiaRef.current.value = "";
    }
  };

  const handleDescargarTripticoCarrera = () => {
    if (carreraActiva.triptico_pdf_url && carreraActiva.triptico_pdf_url.trim() !== "") {
      const link = document.createElement("a");
      link.href = carreraActiva.triptico_pdf_url;
      link.target = "_blank";
      link.download = carreraActiva.triptico_nombre_archivo || `Triptico_${carreraActiva.id}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      lanzarToast(`📥 Descargando Tríptico PDF oficial de ${carreraActiva.nombre}...`);
      return;
    }

    if (carreraActiva.id === "computacion-cientifica") {
      window.open("/tripticos/triptico-computacion-cientifica.html", "_blank");
      lanzarToast("💻 Abriendo Tríptico Oficial de Computación Científica (2 caras listas para imprimir/PDF)...");
      return;
    }

    const win = window.open("", "_blank", "width=1050,height=800");
    if (!win) {
      window.print();
      return;
    }
    const primerosCursos = cursosDeCarreraActiva
      .filter((c) => c.ciclo <= 4)
      .slice(0, 10)
      .map((c) => `<li><strong>[${c.codigo}]</strong> ${c.nombre_curso} (Ciclo ${c.ciclo})</li>`)
      .join("");

    win.document.write(`<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8" /><title>Tríptico - ${carreraActiva.nombre}</title><style>body{font-family:'Segoe UI',Arial,sans-serif;margin:20px;color:#0F172A}.grid-triptico{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;border:2px solid #002855;border-radius:12px;padding:20px}.col{border-right:1px dashed #CBD5E1;padding-right:16px}.col:last-child{border-right:none;padding-right:0}h1{font-size:18px;color:#002855;margin:6px 0}h2{font-size:13px;color:#B91C1C;text-transform:uppercase;border-bottom:2px solid #002855;padding-bottom:4px;margin-top:14px}p,li{font-size:12px;line-height:1.55;color:#334155}</style></head><body><div class="grid-triptico"><div class="col"><div style="background:#002855;color:#FFF;padding:14px;border-radius:8px;border-bottom:4px solid #B91C1C"><div style="font-size:10px;font-weight:700;color:#FCA5A5">UNIVERSIDAD NACIONAL MAYOR DE SAN MARCOS</div><h1 style="color:#FFF;margin:4px 0">Escuela Profesional de ${carreraActiva.nombre}</h1><div style="font-size:11px;color:#BFDBFE">${carreraActiva.codigo_escuela} • Plan 2026</div></div><h2>Presentación</h2><p>${carreraActiva.descripcion}</p><h2>Visión Académica</h2><p>${carreraActiva.vision_carrera}</p></div><div class="col"><h2>Perfil del Egresado</h2><p>${carreraActiva.perfil_egreso}</p><h2>Campo Laboral</h2><p>${carreraActiva.campo_laboral}</p><h2>¿Por qué estudiar ${carreraActiva.nombre}?</h2><p>${carreraActiva.por_que_estudiar}</p></div><div class="col"><h2>Grados y Títulos Oficiales</h2><p><strong>Duración:</strong> 10 Semestres Académicos</p><p><strong>Grado:</strong> ${carreraActiva.grado_academico}</p><p><strong>Título:</strong> ${carreraActiva.titulo_profesional}</p><h2>Asignaturas Base</h2><ul style="padding-left:16px">${primerosCursos}</ul></div></div><script>window.onload=function(){setTimeout(function(){window.print()},250)}</script></body></html>`);
    win.document.close();
    lanzarToast(`📥 Generando Tríptico PDF de ${carreraActiva.nombre}...`);
  };

  const handleDescargarTripticoPorCarrera = (car: Carrera, e: React.MouseEvent) => {
    e.stopPropagation();
    if (car.triptico_pdf_url && car.triptico_pdf_url.trim() !== "") {
      const link = document.createElement("a");
      link.href = car.triptico_pdf_url;
      link.target = "_blank";
      link.download = car.triptico_nombre_archivo || `Triptico_${car.id}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      lanzarToast(`📥 Descargando Tríptico PDF oficial de ${car.nombre}...`);
      return;
    }
    if (car.id === "computacion-cientifica") {
      window.open("/tripticos/triptico-computacion-cientifica.html", "_blank");
      lanzarToast("💻 Abriendo Tríptico Oficial de Computación Científica (2 caras listas para imprimir/PDF)...");
      return;
    }
    const cursosCar = malla
      .filter((c) => c.carrera_id === car.id && c.ciclo <= 4)
      .slice(0, 10)
      .map((c) => `<li><strong>[${c.codigo}]</strong> ${c.nombre_curso} (Ciclo ${c.ciclo})</li>`)
      .join("");
    const win = window.open("", "_blank", "width=1050,height=800");
    if (!win) {
      window.print();
      return;
    }
    win.document.write(`<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8" /><title>Tríptico - ${car.nombre}</title><style>body{font-family:'Segoe UI',Arial,sans-serif;margin:20px;color:#0F172A}.grid-triptico{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;border:2px solid #002855;border-radius:12px;padding:20px}.col{border-right:1px dashed #CBD5E1;padding-right:16px}.col:last-child{border-right:none;padding-right:0}h1{font-size:18px;color:#002855;margin:6px 0}h2{font-size:13px;color:#B91C1C;text-transform:uppercase;border-bottom:2px solid #002855;padding-bottom:4px;margin-top:14px}p,li{font-size:12px;line-height:1.55;color:#334155}</style></head><body><div class="grid-triptico"><div class="col"><div style="background:#002855;color:#FFF;padding:14px;border-radius:8px;border-bottom:4px solid #B91C1C"><div style="font-size:10px;font-weight:700;color:#FCA5A5">UNIVERSIDAD NACIONAL MAYOR DE SAN MARCOS</div><h1 style="color:#FFF;margin:4px 0">Escuela Profesional de ${car.nombre}</h1><div style="font-size:11px;color:#BFDBFE">${car.codigo_escuela} • Plan 2026</div></div><h2>Presentación</h2><p>${car.descripcion}</p><h2>Visión Académica</h2><p>${car.vision_carrera}</p></div><div class="col"><h2>Perfil del Egresado</h2><p>${car.perfil_egreso}</p><h2>Campo Laboral</h2><p>${car.campo_laboral}</p><h2>¿Por qué estudiar ${car.nombre}?</h2><p>${car.por_que_estudiar}</p></div><div class="col"><h2>Grados y Títulos Oficiales</h2><p><strong>Duración:</strong> 10 Semestres Académicos</p><p><strong>Grado:</strong> ${car.grado_academico}</p><p><strong>Título:</strong> ${car.titulo_profesional}</p><h2>Asignaturas Base</h2><ul style="padding-left:16px">${cursosCar}</ul></div></div><script>window.onload=function(){setTimeout(function(){window.print()},250)}</script></body></html>`);
    win.document.close();
    lanzarToast(`📥 Generando Tríptico PDF de ${car.nombre}...`);
  };

  const handleDescargarPosterEstudios = () => {
    if (carreraActiva.poster_pdf_url && carreraActiva.poster_pdf_url.trim() !== "") {
      const link = document.createElement("a");
      link.href = carreraActiva.poster_pdf_url;
      link.target = "_blank";
      link.download = carreraActiva.poster_nombre_archivo || `Poster_Estudios_${carreraActiva.id}_Plan2026.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      lanzarToast(`📥 Descargando Póster Oficial de Estudios de ${carreraActiva.nombre}...`);
      return;
    }

    setCiclosAbiertos([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    const totalCreditosCarrera = cursosDeCarreraActiva.reduce((acc, c) => acc + c.creditos, 0);
    const totalObligatorios = cursosDeCarreraActiva.filter((c) => c.tipo_curso === "O").length;
    const totalElectivos = cursosDeCarreraActiva.filter((c) => c.tipo_curso === "E").length;

    const ventanaImpresion = window.open("", "_blank", "width=1200,height=900");
    if (!ventanaImpresion) {
      window.print();
      return;
    }

    const bloquesCiclosHtml = Array.from({ length: 10 }, (_, i) => i + 1)
      .map((numCiclo) => {
        const cursosCiclo = cursosDeCarreraActiva.filter((c) => c.ciclo === numCiclo);
        const credCiclo = cursosCiclo.reduce((acc, c) => acc + c.creditos, 0);
        const filasHtml = cursosCiclo
          .map(
            (cur) => `
              <div style="background:#ffffff;border:1px solid #E2E8F0;border-left:3.5px solid ${cur.tipo_curso === 'O' ? '#002855' : '#B91C1C'};padding:6px 8px;border-radius:6px;margin-bottom:6px;box-shadow:0 1px 2px rgba(0,0,0,0.04)">
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:10px;margin-bottom:2px">
                  <span style="font-family:monospace;font-weight:800;color:#002855">[${cur.codigo}]</span>
                  <span style="font-weight:700;color:${cur.tipo_curso === 'O' ? '#1E3A8A' : '#991B1B'};background:${cur.tipo_curso === 'O' ? '#EFF6FF' : '#FEF2F2'};padding:1px 5px;border-radius:4px">${cur.creditos.toFixed(1)} cr</span>
                </div>
                <div style="font-size:10.5px;font-weight:700;color:#1E293B;line-height:1.25">${cur.nombre_curso}</div>
                <div style="font-size:9px;color:#64748B;margin-top:2px;font-family:monospace">Req: ${cur.prerequisitos.length > 0 ? cur.prerequisitos.join(', ') : 'Ninguno'}</div>
              </div>
            `
          )
          .join("");

        return `
          <div style="background:#F8FAFC;border:1px solid #CBD5E1;border-radius:10px;padding:8px;display:flex;flex-direction:column">
            <div style="background:#002855;color:#ffffff;padding:6px 10px;border-radius:6px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center">
              <strong style="font-size:11px;letter-spacing:0.5px">CICLO ${numCiclo}</strong>
              <span style="font-size:9.5px;color:#93C5FD">${credCiclo.toFixed(1)} cr</span>
            </div>
            <div style="flex:1">${filasHtml}</div>
          </div>
        `;
      })
      .join("");

    ventanaImpresion.document.write(`
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8" />
        <title>Póster Oficial de Estudios — ${carreraActiva.nombre} (Plan 2026)</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap');
          * { box-sizing: border-box; margin: 0; padding: 0; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          @page { size: A3 landscape; margin: 8mm; }
          body { font-family: 'Inter', -apple-system, sans-serif; background: #ffffff; color: #0F172A; padding: 14px; }
          .header { border-bottom: 3px solid #B91C1C; padding-bottom: 12px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: flex-end; }
          .grid-poster { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; }
          @media print {
            body { padding: 0; }
            .no-print { display: none !important; }
          }
        </style>
      </head>
      <body>
        <div class="no-print" style="position:fixed;bottom:20px;right:20px;z-index:9999;display:flex;gap:10px">
          <button onclick="window.print()" style="background:#002855;color:#ffffff;border:none;padding:12px 24px;border-radius:12px;font-weight:800;font-size:14px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,0.3)">🖨️ Imprimir / Guardar Póster en PDF</button>
        </div>
        <div class="header">
          <div>
            <div style="font-size:11px;font-weight:900;color:#B91C1C;letter-spacing:1px;text-transform:uppercase">Universidad Nacional Mayor de San Marcos • Decana de América</div>
            <h1 style="font-size:22px;color:#002855;font-weight:900;margin:3px 0">FACULTAD DE CIENCIAS MATEMÁTICAS (${carreraActiva.codigo_escuela})</h1>
            <h2 style="font-size:15px;color:#334155;font-weight:800">PÓSTER OFICIAL DE ESTUDIOS — ${carreraActiva.nombre.toUpperCase()} (PLAN 2026)</h2>
          </div>
          <div style="text-align:right;font-size:11px;color:#334155;background:#F1F5F9;padding:8px 14px;border-radius:8px;border:1px solid #CBD5E1">
            <div><strong>Duración:</strong> 10 Semestres • <strong>Total Créditos:</strong> ${totalCreditosCarrera.toFixed(1)}</div>
            <div><strong>Asignaturas:</strong> ${cursosDeCarreraActiva.length} (${totalObligatorios} Obligatorias, ${totalElectivos} Electivas)</div>
            <div style="color:#002855;font-weight:700">Grado: ${carreraActiva.grado_academico}</div>
          </div>
        </div>
        <div class="grid-poster">
          ${bloquesCiclosHtml}
        </div>
        <script>
          window.onload = function() {
            setTimeout(function() { window.print(); }, 400);
          }
        </script>
      </body>
      </html>
    `);
    ventanaImpresion.document.close();
    lanzarToast(`📊 Abriendo Póster Oficial de Estudios de ${carreraActiva.nombre}...`);
  };

  const handleDescargarMallaPDF = () => {
    setCiclosAbiertos([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    const totalCreditosCarrera = cursosDeCarreraActiva.reduce((acc, c) => acc + c.creditos, 0);
    const ventanaImpresion = window.open("", "_blank", "width=1050,height=850");
    if (!ventanaImpresion) {
      window.print();
      return;
    }
    const bloquesCiclosHtml = Array.from({ length: 10 }, (_, i) => i + 1)
      .map((numCiclo) => {
        const cursosCiclo = cursosDeCarreraActiva.filter((c) => c.ciclo === numCiclo);
        const credCiclo = cursosCiclo.reduce((acc, c) => acc + c.creditos, 0);
        const filasHtml = cursosCiclo
          .map(
            (cur) =>
              `<tr><td style="font-family:monospace;font-weight:700;color:#002855">${cur.codigo}</td><td style="font-weight:600">${cur.nombre_curso}</td><td style="text-align:center">${cur.creditos.toFixed(1)}</td><td style="text-align:center">${cur.tipo_curso === "O" ? "OBLIGATORIO" : "ELECTIVO"}</td><td style="font-family:monospace;font-size:11px">${cur.prerequisitos.length > 0 ? cur.prerequisitos.join(", ") : "Ninguno"}</td></tr>`
          )
          .join("");
        return `<div style="margin-bottom:16px;page-break-inside:avoid;border:1px solid #CBD5E1;border-radius:8px;overflow:hidden"><div style="background:#002855;color:#FFF;padding:8px 14px;display:flex;justify-content:space-between"><strong>CICLO ${numCiclo}</strong><span>${cursosCiclo.length} Asignaturas • ${credCiclo.toFixed(1)} Créditos</span></div><table style="width:100%;border-collapse:collapse;font-size:12px"><tbody>${filasHtml}</tbody></table></div>`;
      })
      .join("");

    ventanaImpresion.document.write(`<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8" /><title>Malla Curricular - ${carreraActiva.nombre}</title><style>body{font-family:'Segoe UI',Arial,sans-serif;color:#0F172A;margin:24px}td{padding:6px 10px;border-bottom:1px solid #E2E8F0}</style></head><body><div style="border-bottom:3px solid #B91C1C;padding-bottom:12px;margin-bottom:18px;display:flex;justify-content:space-between"><div><div style="font-size:11px;font-weight:700;color:#B91C1C">UNIVERSIDAD NACIONAL MAYOR DE SAN MARCOS</div><h1 style="margin:4px 0;font-size:20px;color:#002855">FACULTAD DE CIENCIAS MATEMÁTICAS (${carreraActiva.codigo_escuela})</h1><h2 style="margin:2px 0;font-size:15px">PLAN DE ESTUDIOS 2026 — ${carreraActiva.nombre.toUpperCase()}</h2></div><div style="text-align:right;font-size:11px"><div><strong>Asignaturas:</strong> ${cursosDeCarreraActiva.length}</div><div><strong>Créditos:</strong> ${totalCreditosCarrera.toFixed(1)}</div></div></div>${bloquesCiclosHtml}<script>window.onload=function(){setTimeout(function(){window.print()},250)}</script></body></html>`);
    ventanaImpresion.document.close();
  };

  const handleCambiarCarreraSubida = (nuevaCarrera: CarreraId) => {
    const compatibles = malla.filter((c) => c.carrera_id === nuevaCarrera && c.ciclo === formSubidaAnon.ciclo);
    setFormSubidaAnon((prev) => ({ ...prev, carrera_id: nuevaCarrera, curso_id: compatibles.length > 0 ? compatibles[0].id : "" }));
  };

  const handleCambiarCicloSubida = (nuevoCiclo: number) => {
    const compatibles = malla.filter((c) => c.carrera_id === formSubidaAnon.carrera_id && c.ciclo === nuevoCiclo);
    setFormSubidaAnon((prev) => ({ ...prev, ciclo: nuevoCiclo, curso_id: compatibles.length > 0 ? compatibles[0].id : "" }));
  };

  const handleSubidaRepositorioAnonima = async (e: React.FormEvent) => {
    e.preventDefault();

    // Protección Honeypot Anti-Spam / Bots
    if (formSubidaAnon.bot_trap && formSubidaAnon.bot_trap.trim() !== "") {
      setExitoSubidaModal(true);
      return;
    }

    const docenteFinal = formSubidaAnon.modoDocente === "manual" ? formSubidaAnon.docenteManual.trim() : formSubidaAnon.docenteSeleccionado;
    if (!formSubidaAnon.titulo.trim() || !formSubidaAnon.url_archivo.trim() || !formSubidaAnon.curso_id || !docenteFinal) {
      lanzarToast("Por favor completa todos los campos obligatorios.");
      return;
    }

    // Validación de Seguridad Anti-Phishing y Protocolos Seguros para URLs
    const urlLimpia = formSubidaAnon.url_archivo.trim();
    const esUrlSegura = (() => {
      try {
        const parsed = new URL(urlLimpia);
        if (parsed.protocol !== "https:") return false;
        const extensionesPeligrosas = /\.(exe|bat|cmd|sh|vbs|msi|scr|ps1|jar|apk)$/i;
        if (extensionesPeligrosas.test(parsed.pathname)) return false;
        return true;
      } catch {
        return false;
      }
    })();

    if (!esUrlSegura) {
      lanzarToast("⚠️ Enlace no permitido. Por seguridad, la URL debe comenzar con https:// y no puede contener archivos ejecutables.");
      return;
    }

    if (adminAutenticado) {
      const nuevoMat: MaterialRepositorio = {
        id: `mat-${Date.now()}`,
        titulo: formSubidaAnon.titulo.trim().replace(/<[^>]*>?/gm, ""),
        tipo_archivo: formSubidaAnon.tipo_archivo,
        url_archivo: urlLimpia,
        carrera_id: formSubidaAnon.carrera_id,
        ciclo: Number(formSubidaAnon.ciclo),
        curso_id: formSubidaAnon.curso_id,
        docente: docenteFinal.replace(/<[^>]*>?/gm, ""),
        autor_alias: formSubidaAnon.autor_alias.trim().replace(/<[^>]*>?/gm, "") || "Estudiante Anónimo FCM",
        fecha_subida: new Date().toISOString().split("T")[0],
        estado: "pendiente",
      };
      const nuevosMateriales = [nuevoMat, ...materiales];
      setMateriales(nuevosMateriales);
      await sincronizarPortalConfigSupabase({ materiales_data: nuevosMateriales });
      setExitoSubidaModal(true);
      lanzarToast("📥 Material clasificado, guardado en Supabase y enviado a moderación.");
    } else {
      try {
        const resp = await fetch("/api/public/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            tipo: "material",
            payload: {
              titulo: formSubidaAnon.titulo.trim(),
              tipo_archivo: formSubidaAnon.tipo_archivo,
              url_archivo: urlLimpia,
              carrera_id: formSubidaAnon.carrera_id,
              ciclo: Number(formSubidaAnon.ciclo),
              curso_id: formSubidaAnon.curso_id,
              docente: docenteFinal,
              autor_alias: formSubidaAnon.autor_alias.trim(),
              bot_trap: formSubidaAnon.bot_trap,
            },
          }),
        });
        const resJson = await resp.json().catch(() => null);
        if (!resp.ok || !resJson?.ok) {
          lanzarToast(resJson?.error || "Error al enviar el material para moderación.");
          return;
        }
        if (resJson.item) {
          setMateriales((prev) => [resJson.item, ...prev]);
        }
        setExitoSubidaModal(true);
        lanzarToast("📥 Material recibido con éxito y remitido a moderación institucional FCM.");
      } catch {
        lanzarToast("Error de conexión al enviar el material al repositorio.");
        return;
      }
    }
  };

  const handleAprobarMaterialAdmin = async (idMat: string) => {
    const actualizados = materiales.map((item) =>
      item.id === idMat ? { ...item, estado: "aprobado" as EstadoMaterial } : item
    );
    setMateriales(actualizados);
    await sincronizarPortalConfigSupabase({ materiales_data: actualizados });
    lanzarToast("✅ Material aprobado y guardado permanentemente en Supabase.");
  };

  const handleEliminarMaterialAdmin = async (idMat: string) => {
    const filtrados = materiales.filter((item) => item.id !== idMat);
    setMateriales(filtrados);
    await sincronizarPortalConfigSupabase({ materiales_data: filtrados });
    lanzarToast("🗑️ Material eliminado permanentemente del repositorio y Supabase.");
  };

  const handleSubirArchivoStorage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSubiendoStorage(true);
    try {
      const publicUrl = await subirArchivoASupabaseStorage(file, "general");
      const nuevaImagen: ImagenStorage = {
        id: `img-${Date.now()}`,
        nombre_archivo: file.name,
        categoria: categoriaNuevaImagen,
        url_publica: publicUrl,
        tamano_kb: `${Math.max(1, Math.round(file.size / 1024))} KB`,
        fecha_subida: new Date().toISOString().split("T")[0],
      };
      const nuevaListaStorage = [nuevaImagen, ...imagenesStorage];
      setImagenesStorage(nuevaListaStorage);
      if (categoriaNuevaImagen === "Logo Institucional") {
        setLogoUrl(publicUrl);
        await sincronizarPortalConfigSupabase({ logo_url: publicUrl, storage_data: nuevaListaStorage });
        lanzarToast("✅ Imagen subida a Storage y guardada como Logo en Supabase.");
      } else if (categoriaNuevaImagen === "Fondo Hero Home") {
        setHeroBgUrl(publicUrl);
        setHeroBgInputUrl(publicUrl);
        await sincronizarPortalConfigSupabase({ hero_bg_url: publicUrl, storage_data: nuevaListaStorage });
        lanzarToast("🖼️ Imagen subida y establecida como Fondo Difuminado del Hero en Supabase.");
      } else {
        await sincronizarPortalConfigSupabase({ storage_data: nuevaListaStorage });
        lanzarToast(`✅ Imagen "${file.name}" subida al bucket 'fcm-assets' con URL pública.`);
      }
    } finally {
      setSubiendoStorage(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const noticiaActiva = useMemo(
    () => noticias.find((n) => n.id === noticiaSeleccionadaId) || noticias[0] || NOTICIAS_INICIALES[0],
    [noticias, noticiaSeleccionadaId]
  );

  const docentesFiltradosHome = useMemo(() => {
    const q = busquedaDocentes.trim().toLowerCase();
    return docentes.filter((doc) => {
      const okCarrera = filtroDocenteCarrera === "TODAS" || doc.carrera_id === filtroDocenteCarrera;
      if (!okCarrera) return false;
      const okCategoria = filtroCategoriaDocente === "TODAS" || doc.categoria_docente === filtroCategoriaDocente;
      if (!okCategoria) return false;
      if (!q) return true;
      return (
        doc.nombre_completo.toLowerCase().includes(q) ||
        doc.especialidad.toLowerCase().includes(q) ||
        doc.lineas_investigacion.toLowerCase().includes(q) ||
        doc.cursos_dictados.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [docentes, filtroDocenteCarrera, filtroCategoriaDocente, busquedaDocentes]);

  const noticiasFiltradasHemeroteca = useMemo(() => {
    return noticias.filter((not) => {
      const okCat = filtroCategoriaHemeroteca === "TODAS" || not.categoria === filtroCategoriaHemeroteca;
      if (!okCat) return false;
      if (!busquedaHemeroteca.trim()) return true;
      const q = busquedaHemeroteca.toLowerCase().trim();
      return (
        not.titulo.toLowerCase().includes(q) ||
        not.contenido.toLowerCase().includes(q) ||
        (not.resumen && not.resumen.toLowerCase().includes(q))
      );
    });
  }, [noticias, filtroCategoriaHemeroteca, busquedaHemeroteca]);

  const navegarACarrera = (id: CarreraId) => {
    navegar("/carreras/[id]", { carreraId: id });
  };

  const abrirNoticiaDetalle = (idNoticia: string) => {
    navegar("/noticias/[id]", { noticiaId: idNoticia });
  };

  const handleCompartirNoticia = async (noticia: Noticia) => {
    if (typeof window === "undefined") return;
    const urlCompartir = `${window.location.origin}${window.location.pathname}#/noticias/${noticia.id}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${noticia.titulo} | FCM UNMSM`,
          text: noticia.resumen || noticia.titulo,
          url: urlCompartir,
        });
        return;
      } catch {
        // Continúa al respaldo de portapapeles
      }
    }
    navigator.clipboard?.writeText(urlCompartir);
    lanzarToast("🔗 Enlace directo de la noticia copiado al portapapeles.");
  };

  const insertarFormatoNoticia = (
    tipo: "bold" | "italic" | "h2" | "ul" | "ol" | "link" | "quote" | "hr"
  ) => {
    const textarea = textareaNoticiaRef.current;
    const valorActual = formNoticia.contenido;
    const start = textarea ? textarea.selectionStart : valorActual.length;
    const end = textarea ? textarea.selectionEnd : valorActual.length;
    const seleccionado = valorActual.slice(start, end);

    let reemplazo = "";
    switch (tipo) {
      case "bold":
        reemplazo = `**${seleccionado || "texto en negrita"}**`;
        break;
      case "italic":
        reemplazo = `*${seleccionado || "texto en cursiva"}*`;
        break;
      case "h2":
        reemplazo = `\n## ${seleccionado || "Subtítulo de Sección"}\n`;
        break;
      case "ul":
        reemplazo = seleccionado
          ? seleccionado
              .split("\n")
              .map((l) => `- ${l}`)
              .join("\n")
          : `\n- Primer punto clave\n- Segundo punto clave\n`;
        break;
      case "ol":
        reemplazo = seleccionado
          ? seleccionado
              .split("\n")
              .map((l, i) => `${i + 1}. ${l}`)
              .join("\n")
          : `\n1. Primer paso o requisito\n2. Segundo paso o requisito\n`;
        break;
      case "link":
        reemplazo = `[${seleccionado || "Texto del enlace"}](https://unmsm.edu.pe)`;
        break;
      case "quote":
        reemplazo = `\n> ${seleccionado || "Aviso o nota destacada para los estudiantes."}\n`;
        break;
      case "hr":
        reemplazo = `\n---\n`;
        break;
    }

    const nuevoContenido = valorActual.slice(0, start) + reemplazo + valorActual.slice(end);
    setFormNoticia((prev) => ({ ...prev, contenido: nuevoContenido }));
    setTimeout(() => {
      if (textarea) {
        textarea.focus();
        const nuevaPos = start + reemplazo.length;
        textarea.setSelectionRange(nuevaPos, nuevaPos);
      }
    }, 20);
  };

  const toggleCicloAcordeon = (ciclo: number) => {
    setCiclosAbiertos((prev) => (prev.includes(ciclo) ? prev.filter((c) => c !== ciclo) : [...prev, ciclo]));
  };

  const handleEnviarContacto = async (e: React.FormEvent) => {
    e.preventDefault();

    // Protección Honeypot Anti-Spam / Bots
    if (formContacto.bot_trap && formContacto.bot_trap.trim() !== "") {
      setTicketEnviadoOk(true);
      setFormContacto({ nombre: "", email: "", asunto: "", mensaje: "", bot_trap: "" });
      return;
    }

    const payloadTicket = {
      nombre: formContacto.nombre.trim(),
      email: formContacto.email.trim(),
      asunto: formContacto.asunto.trim(),
      mensaje: formContacto.mensaje.trim(),
      bot_trap: formContacto.bot_trap,
    };

    setUltimoTicketEnviado(payloadTicket);

    // Intentar abrir automáticamente Gmail Web para enviar a Decanato con 1 clic
    const destinatarioDecanato = "decanato.matematicas@unmsm.edu.pe";
    const asuntoFinal = `[Mesa de Ayuda FCM] ${payloadTicket.asunto}`;
    const cuerpoEmail = `Estimado Decanato de la Facultad de Ciencias Matemáticas - UNMSM,

Por medio de la presente, me dirijo a su despacho para remitir la siguiente consulta a través de la Mesa de Ayuda del portal oficial:

--------------------------------------------------
ESTUDIANTE: ${payloadTicket.nombre}
CORREO INSTITUCIONAL: ${payloadTicket.email}
FECHA: ${new Date().toLocaleDateString("es-PE")}
ASUNTO: ${payloadTicket.asunto}
--------------------------------------------------

DETALLE DE LA CONSULTA:
${payloadTicket.mensaje}

--------------------------------------------------
Atentamente,
${payloadTicket.nombre}
Facultad de Ciencias Matemáticas
Universidad Nacional Mayor de San Marcos`;

    const urlGmailWeb = `https://mail.google.com/mail/?view=cm&fs=1&to=${destinatarioDecanato}&su=${encodeURIComponent(
      asuntoFinal
    )}&body=${encodeURIComponent(cuerpoEmail)}`;

    try {
      window.open(urlGmailWeb, "_blank", "noopener,noreferrer");
    } catch {}

    try {
      const resp = await fetch("/api/public/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tipo: "ticket",
          payload: payloadTicket,
        }),
      });
      const data = await resp.json().catch(() => null);
      if (data?.item) {
        setTickets((prev) => [data.item, ...prev]);
      } else {
        const nuevoTicket: TicketSoporte = {
          id: `tck-${Date.now()}`,
          nombre: formContacto.nombre.trim(),
          email: formContacto.email.trim(),
          asunto: formContacto.asunto.trim(),
          mensaje: formContacto.mensaje.trim(),
          fecha: new Date().toISOString().slice(0, 16).replace("T", " "),
          estado_atencion: "pendiente",
        };
        setTickets((prev) => [nuevoTicket, ...prev]);
      }
    } catch {
      const nuevoTicket: TicketSoporte = {
        id: `tck-${Date.now()}`,
        nombre: formContacto.nombre.trim(),
        email: formContacto.email.trim(),
        asunto: formContacto.asunto.trim(),
        mensaje: formContacto.mensaje.trim(),
        fecha: new Date().toISOString().slice(0, 16).replace("T", " "),
        estado_atencion: "pendiente",
      };
      setTickets((prev) => [nuevoTicket, ...prev]);
    }

    setTicketEnviadoOk(true);
    setFormContacto({ nombre: "", email: "", asunto: "", mensaje: "", bot_trap: "" });
    lanzarToast("✅ Mensaje recibido con éxito. Tu ticket ha sido canalizado a Mesa de Partes FCM.");
  };

  const handleCambiarEstadoTicket = async (id: string, nuevoEstado: EstadoAtencion) => {
    const actualizados = tickets.map((t) => (t.id === id ? { ...t, estado_atencion: nuevoEstado } : t));
    setTickets(actualizados);
    await sincronizarPortalConfigSupabase({ tickets_data: actualizados });
    lanzarToast(`Ticket marcado como ${nuevoEstado}.`);
  };

  const handleEliminarTicket = async (id: string) => {
    const actualizados = tickets.filter((t) => t.id !== id);
    setTickets(actualizados);
    await sincronizarPortalConfigSupabase({ tickets_data: actualizados });
    lanzarToast("Ticket eliminado.");
  };

  const handleGuardarNoticia = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formNoticia.titulo.trim() || !formNoticia.contenido.trim()) return;
    let nuevasNoticias: Noticia[];
    const payloadNoticia: Noticia = {
      id: formNoticia.id || `not-${Date.now()}`,
      titulo: formNoticia.titulo.trim(),
      categoria: formNoticia.categoria.trim() || "Comunicado Oficial",
      resumen: formNoticia.resumen.trim(),
      contenido: formNoticia.contenido.trim(),
      imagen_url:
        formNoticia.imagen_url.trim() ||
        "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80",
      fecha_publicacion: formNoticia.fecha_publicacion || new Date().toISOString().split("T")[0],
      destacado: formNoticia.destacado,
      en_carrusel_principal: formNoticia.en_carrusel_principal ?? true,
      color_fondo: formNoticia.color_fondo || "#4d0713",
      fecha_evento: formNoticia.fecha_evento.trim(),
      lugar: formNoticia.lugar.trim(),
      modalidad: formNoticia.modalidad.trim(),
      dirigido_a: formNoticia.dirigido_a.trim(),
      enlace_inscripcion: formNoticia.enlace_inscripcion.trim(),
      fondo_imagen_url: formNoticia.fondo_imagen_url?.trim() || "",
      fondo_blur: typeof formNoticia.fondo_blur === "number" ? formNoticia.fondo_blur : 4,
      fondo_overlay_opacity: typeof formNoticia.fondo_overlay_opacity === "number" ? formNoticia.fondo_overlay_opacity : 60,
      fondo_overlay_color: formNoticia.fondo_overlay_color || formNoticia.color_fondo || "#002855",
    };

    if (formNoticia.id) {
      nuevasNoticias = noticias.map((n) => (n.id === formNoticia.id ? payloadNoticia : n));
      setNoticias(nuevasNoticias);
      lanzarToast("✅ Noticia actualizada y persistida en Supabase.");
    } else {
      nuevasNoticias = [payloadNoticia, ...noticias];
      setNoticias(nuevasNoticias);
      lanzarToast("📰 Nueva noticia publicada y guardada en Supabase.");
    }
    await sincronizarPortalConfigSupabase({ noticias_data: nuevasNoticias });
    setFormNoticia({
      id: "",
      titulo: "",
      categoria: "Comunicado Oficial",
      resumen: "",
      fecha_publicacion: "",
      contenido: "",
      imagen_url: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80",
      destacado: true,
      en_carrusel_principal: true,
      color_fondo: "#4d0713",
      fecha_evento: "",
      lugar: "",
      modalidad: "",
      dirigido_a: "",
      enlace_inscripcion: "",
      fondo_imagen_url: "",
      fondo_blur: 4,
      fondo_overlay_opacity: 60,
      fondo_overlay_color: "#002855",
    });
  };

  const handleToggleCarruselPrincipal = async (idNoticia: string) => {
    const actualizadas = noticias.map((n) =>
      n.id === idNoticia ? { ...n, en_carrusel_principal: !(n.en_carrusel_principal ?? true) } : n
    );
    setNoticias(actualizadas);
    await sincronizarPortalConfigSupabase({ noticias_data: actualizadas });
    lanzarToast("🔄 Estado de noticia en carrusel principal actualizado.");
  };

  const handleSubirFotoDocenteStorage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSubiendoFotoDocente(true);
    try {
      const publicUrl = await subirArchivoASupabaseStorage(file, "docentes");
      setFormDocente((prev) => ({ ...prev, foto_url: publicUrl }));
      lanzarToast("✅ Fotografía del docente subida a Supabase Storage.");
    } finally {
      setSubiendoFotoDocente(false);
      if (inputFotoDocenteRef.current) inputFotoDocenteRef.current.value = "";
    }
  };

  const handleGuardarDocente = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formDocente.nombre_completo.trim() || !formDocente.especialidad.trim()) return;
    const cursosArray = formDocente.cursos_dictados_texto
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const nuevoDocenteObj: Docente = {
      id: formDocente.id || `doc-${Date.now()}`,
      nombre_completo: formDocente.nombre_completo.trim(),
      grado_academico: formDocente.grado_academico,
      categoria_docente: formDocente.categoria_docente,
      condicion: formDocente.condicion,
      carrera_id: formDocente.carrera_id,
      especialidad: formDocente.especialidad.trim(),
      lineas_investigacion: formDocente.lineas_investigacion.trim() || formDocente.especialidad.trim(),
      cursos_dictados: cursosArray.length > 0 ? cursosArray : ["Asignatura de Especialidad FCM"],
      correo: formDocente.correo.trim() || "docente.fcm@unmsm.edu.pe",
      horario_asesoria: formDocente.horario_asesoria.trim() || "Previa coordinación por correo institucional",
      foto_url: formDocente.foto_url.trim(),
      cti_vitae_url: formDocente.cti_vitae_url.trim(),
      orcid_url: formDocente.orcid_url.trim(),
      google_scholar_url: formDocente.google_scholar_url.trim(),
      linkedin_url: formDocente.linkedin_url.trim(),
    };

    const nuevaListaDocentes = formDocente.id
      ? docentes.map((d) => (d.id === formDocente.id ? nuevoDocenteObj : d))
      : [nuevoDocenteObj, ...docentes];

    setDocentes(nuevaListaDocentes);
    await sincronizarPortalConfigSupabase({ docentes_data: nuevaListaDocentes });
    lanzarToast(
      formDocente.id
        ? "✅ Ficha del docente actualizada y guardada en Supabase."
        : "👨‍🏫 Nuevo docente registrado en la Plana Docente y persistido en Supabase."
    );
    setFormDocente({
      id: "",
      nombre_completo: "",
      grado_academico: "Dr.",
      categoria_docente: "Principal",
      condicion: "Nombrado",
      carrera_id: "computacion-cientifica",
      especialidad: "",
      lineas_investigacion: "",
      cursos_dictados_texto: "",
      correo: "",
      horario_asesoria: "",
      foto_url: "",
      cti_vitae_url: "",
      orcid_url: "",
      google_scholar_url: "",
      linkedin_url: "",
    });
  };

  const handleEditarDocenteEnAdmin = (doc: Docente) => {
    setFormDocente({
      id: doc.id,
      nombre_completo: doc.nombre_completo,
      grado_academico: doc.grado_academico,
      categoria_docente: doc.categoria_docente,
      condicion: doc.condicion,
      carrera_id: doc.carrera_id,
      especialidad: doc.especialidad,
      lineas_investigacion: doc.lineas_investigacion,
      cursos_dictados_texto: doc.cursos_dictados.join(", "),
      correo: doc.correo,
      horario_asesoria: doc.horario_asesoria,
      foto_url: doc.foto_url,
      cti_vitae_url: doc.cti_vitae_url || "",
      orcid_url: doc.orcid_url || "",
      google_scholar_url: doc.google_scholar_url || "",
      linkedin_url: doc.linkedin_url || "",
    });
  };

  const handleEliminarDocenteEnAdmin = async (idDocente: string) => {
    const filtrados = docentes.filter((d) => d.id !== idDocente);
    setDocentes(filtrados);
    await sincronizarPortalConfigSupabase({ docentes_data: filtrados });
    lanzarToast("🗑️ Docente eliminado de Supabase.");
  };

  const handleGuardarCursoMalla = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formCursoMalla.codigo.trim() || !formCursoMalla.nombre_curso.trim()) return;
    const prereqArray = formCursoMalla.prerequisitosTexto.split(",").map((s) => s.trim().toUpperCase()).filter(Boolean);
    const nuevoCurso: CursoMalla = {
      id: `cur-${Date.now()}`,
      carrera_id: formCursoMalla.carrera_id,
      ciclo: Number(formCursoMalla.ciclo),
      codigo: formCursoMalla.codigo.trim().toUpperCase(),
      nombre_curso: formCursoMalla.nombre_curso.trim().toUpperCase(),
      creditos: Number(formCursoMalla.creditos),
      tipo_curso: formCursoMalla.tipo_curso,
      prerequisitos: prereqArray,
    };
    setMalla((prev) => [...prev, nuevoCurso]);
    lanzarToast(`Curso [${nuevoCurso.codigo}] añadido al Ciclo ${nuevoCurso.ciclo}.`);
    setFormCursoMalla({ id: "", carrera_id: adminFiltroCarreraMalla, ciclo: 3, codigo: "", nombre_curso: "", creditos: 4.0, tipo_curso: "O", prerequisitosTexto: "" });
  };

  const temaActivo = TEMA_CARRERA[carreraActiva.id];

  const renderIconoCarrera = (id: CarreraId) => {
    switch (id) {
      case "computacion-cientifica": return <Cpu className="w-6 h-6 text-blue-700" />;
      case "matematica": return <Sigma className="w-6 h-6 text-red-700" />;
      case "estadistica": return <BarChart3 className="w-6 h-6 text-orange-600" />;
      case "investigacion-operativa": return <Network className="w-6 h-6 text-emerald-700" />;
    }
  };

  const renderIconoArchivo = (tipo: TipoArchivo) => {
    switch (tipo) {
      case "PDF": return <FileText className="w-5 h-5 text-red-700" />;
      case "Examen": return <FileCheck2 className="w-5 h-5 text-red-600" />;
      case "Apunte": return <BookOpen className="w-5 h-5 text-blue-800" />;
      case "Codigo": return <Code2 className="w-5 h-5 text-blue-900" />;
      case "Silabo": return <Award className="w-5 h-5 text-red-700" />;
      case "Video": return <Video className="w-5 h-5 text-blue-700" />;
    }
  };

  // ==========================================================================
  // CARRUSEL INSTITUCIONAL HERO (NOTICIAS Y COMUNICADOS DESTACADOS)
  // ==========================================================================
  const noticiasDestacadas = useMemo(() => {
    const explicitas = noticias.filter((n) => n.en_carrusel_principal);
    if (explicitas.length > 0) return explicitas;
    const destacadas = noticias.filter((n) => n.destacado);
    return destacadas.length > 0 ? destacadas : noticias.slice(0, 4);
  }, [noticias]);

  const totalSlidesHero = useMemo(() => 1 + noticiasDestacadas.length, [noticiasDestacadas.length]);

  const cambiarSlideHero = useCallback((nuevoIndice: number) => {
    setSlideActivoHero(nuevoIndice);
  }, []);

  const siguienteSlideHero = useCallback(() => {
    if (totalSlidesHero <= 1) return;
    setSlideActivoHero((prev) => (prev + 1) % totalSlidesHero);
  }, [totalSlidesHero]);

  const anteriorSlideHero = useCallback(() => {
    if (totalSlidesHero <= 1) return;
    setSlideActivoHero((prev) => (prev - 1 + totalSlidesHero) % totalSlidesHero);
  }, [totalSlidesHero]);

  useEffect(() => {
    if (pausarSliderHero || totalSlidesHero <= 1) return;
    const timer = setInterval(() => {
      siguienteSlideHero();
    }, 6000);
    return () => clearInterval(timer);
  }, [pausarSliderHero, totalSlidesHero, siguienteSlideHero, slideActivoHero]);

  // ==========================================================================
  // BUSCADOR COMPACTO NAVBAR CON ACCESO RÁPIDO CTRL + K / CMD + K
  // ==========================================================================
  const resultadosBusquedaNavbar = useMemo(() => {
    const q = busquedaNavbar.trim().toLowerCase();
    if (!q || q.length < 2) return null;

    const cursosEncontrados = malla
      .filter((c) => c.nombre_curso.toLowerCase().includes(q) || c.codigo.toLowerCase().includes(q))
      .slice(0, 4);

    const docentesEncontrados = docentes
      .filter(
        (d) =>
          d.nombre_completo.toLowerCase().includes(q) ||
          d.especialidad.toLowerCase().includes(q) ||
          d.cursos_dictados.some((cd) => cd.toLowerCase().includes(q))
      )
      .slice(0, 3);

    const noticiasEncontradas = noticias
      .filter(
        (n) =>
          n.titulo.toLowerCase().includes(q) ||
          (n.resumen || "").toLowerCase().includes(q) ||
          (n.categoria || "").toLowerCase().includes(q)
      )
      .slice(0, 3);

    const materialesEncontrados = materiales
      .filter(
        (m) =>
          m.titulo.toLowerCase().includes(q) ||
          (m.docente || "").toLowerCase().includes(q) ||
          (m.tipo_archivo || "").toLowerCase().includes(q)
      )
      .slice(0, 3);

    const total =
      cursosEncontrados.length +
      docentesEncontrados.length +
      noticiasEncontradas.length +
      materialesEncontrados.length;

    return {
      cursos: cursosEncontrados,
      docentes: docentesEncontrados,
      noticias: noticiasEncontradas,
      materiales: materialesEncontrados,
      total,
    };
  }, [busquedaNavbar, malla, docentes, noticias, materiales]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setNavbarBuscadorAbierto(true);
        setNavbarResultadosAbiertos(true);
        setTimeout(() => {
          inputNavbarRef.current?.focus();
        }, 50);
      }
      if (e.key === "Escape") {
        setNavbarResultadosAbiertos(false);
        setNavbarBuscadorAbierto(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        contenedorNavbarSearchRef.current &&
        !contenedorNavbarSearchRef.current.contains(e.target as Node)
      ) {
        setNavbarResultadosAbiertos(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // ==========================================================================
  // AUTENTICACIÓN SEGURA DE ADMINISTRADOR EN SERVIDOR (ROUTE HANDLER + PILAR 6)
  // ==========================================================================
  const handleLoginAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (bloqueoSegundosRestantes > 0) {
      setErrorPin(
        `Acceso temporalmente bloqueado por exceso de intentos. Espera ${Math.floor(
          bloqueoSegundosRestantes / 60
        )}m ${bloqueoSegundosRestantes % 60}s.`
      );
      return;
    }
    const entered = pinAdmin.trim();
    if (!entered) {
      setErrorPin("Por favor ingresa la contraseña maestra de administrador.");
      return;
    }
    setCargandoAuthAdmin(true);
    setErrorPin("");
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: entered }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setAdminAutenticado(true);
        setBloqueoSegundosRestantes(0);
        setErrorPin("");
        setPinAdmin("");
        lanzarToast("🔓 Sesión de Administrador iniciada y validada en servidor.");
      } else if (res.status === 429 || data?.locked) {
        const segundos =
          typeof data?.retryAfterSeconds === "number" && data.retryAfterSeconds > 0
            ? data.retryAfterSeconds
            : 900;
        setBloqueoSegundosRestantes(segundos);
        setErrorPin(
          data?.error ||
            "Demasiados intentos fallidos. IP bloqueada temporalmente durante 15 minutos."
        );
      } else {
        setErrorPin(data?.error || "Contraseña maestra incorrecta.");
      }
    } catch {
      setErrorPin("Error de conexión al verificar con el servidor de autenticación.");
    } finally {
      setCargandoAuthAdmin(false);
    }
  };

  const handleCerrarSesionAdmin = async () => {
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
    } catch {
      // noop
    }
    setAdminAutenticado(false);
    navegar("/");
    lanzarToast("🔒 Sesión de administrador cerrada.");
  };

  const handleToggleModoAvance1 = async (activar: boolean) => {
    const nuevoDiseno: DisenoPortadaId = activar ? "bento_moderno" : "academico_moderno";
    setModoAvance1(activar);
    setDisenoPortadaActivo(nuevoDiseno);
    const nuevaAcc: AccesibilidadConfig = {
      ...accesibilidadConfig,
      modo_avance_1: activar,
      diseno_portada_activo: nuevoDiseno,
      tipografia_activa: tipografiaActiva,
    };
    setAccesibilidadConfig(nuevaAcc);
    await sincronizarPortalConfigSupabase({
      diseno_portada_activo: nuevoDiseno,
      accesibilidad_data: nuevaAcc,
    });
    lanzarToast(
      activar
        ? "🎯 Modo Presentación 1er. Avance activado (Versión Primera Imagen + Núcleo Curricular)."
        : "🚀 Modo Proyecto Completo activado (Todos los módulos del portal habilitados)."
    );
  };

  const handleCambiarDisenoPortada = async (nuevoDiseno: DisenoPortadaId) => {
    setDisenoPortadaActivo(nuevoDiseno);
    const nuevaAcc: AccesibilidadConfig = {
      ...accesibilidadConfig,
      modo_avance_1: modoAvance1,
      diseno_portada_activo: nuevoDiseno,
      tipografia_activa: tipografiaActiva,
    };
    setAccesibilidadConfig(nuevaAcc);
    await sincronizarPortalConfigSupabase({
      diseno_portada_activo: nuevoDiseno,
      accesibilidad_data: nuevaAcc,
    });
    lanzarToast(
      nuevoDiseno === "harvard_editorial"
        ? "🏛️ Diseño global cambiado a 'Harvard / Ivy League Editorial' y sincronizado en Supabase."
        : nuevoDiseno === "academico_moderno"
        ? "🎓 Diseño global cambiado a 'Campus Académico Moderno' en todas las secciones y sincronizado en Supabase."
        : "✨ Diseño global cambiado a 'Moderno Bento Grid FCM 2026' y sincronizado en Supabase."
    );
  };

  const handleCambiarTipografiaPortal = async (nuevaTipografia: TipografiaPortalId) => {
    setTipografiaActiva(nuevaTipografia);
    const nuevaAcc: AccesibilidadConfig = {
      ...accesibilidadConfig,
      modo_avance_1: modoAvance1,
      tipografia_activa: nuevaTipografia,
      diseno_portada_activo: disenoPortadaActivo,
    };
    setAccesibilidadConfig(nuevaAcc);
    await sincronizarPortalConfigSupabase({
      tipografia_activa: nuevaTipografia,
      accesibilidad_data: nuevaAcc,
    });
    const nombres: Record<TipografiaPortalId, string> = {
      inter: "Inter / Geist Sans (Moderna)",
      merriweather: "Merriweather & Playfair Serif (Editorial Harvard)",
      outfit: "Outfit Corporate",
      atkinson: "Atkinson Hyperlegible (Accesibilidad)",
    };
    lanzarToast(`🔤 Tipografía global actualizada a '${nombres[nuevaTipografia]}' y guardada en Supabase.`);
  };

  const handleRestaurarAparienciaOriginal = async () => {
    setModoAvance1(false);
    setDisenoPortadaActivo("academico_moderno");
    setTipografiaActiva("inter");
    const nuevaAcc: AccesibilidadConfig = {
      ...accesibilidadConfig,
      modo_avance_1: false,
      diseno_portada_activo: "academico_moderno",
      tipografia_activa: "inter",
    };
    setAccesibilidadConfig(nuevaAcc);
    await sincronizarPortalConfigSupabase({
      diseno_portada_activo: "academico_moderno",
      tipografia_activa: "inter",
      accesibilidad_data: nuevaAcc,
    });
    lanzarToast("🔄 Proyecto Completo, Campus Académico Moderno y fuente Inter restaurados al 100%.");
  };

  const handleGuardarTutoriasConfig = async (nuevoTutorias: TutoriasIAConfig) => {
    setTutoriasConfig(nuevoTutorias);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("fcm_tutorias_ia_data", JSON.stringify(nuevoTutorias));
    }
    const nuevaAcc: AccesibilidadConfig = {
      ...accesibilidadConfig,
      modo_avance_1: modoAvance1,
      diseno_portada_activo: disenoPortadaActivo,
      tutorias_ia_config: nuevoTutorias,
    };
    setAccesibilidadConfig(nuevaAcc);
    await sincronizarPortalConfigSupabase({
      diseno_portada_activo: disenoPortadaActivo,
      accesibilidad_data: nuevaAcc,
    });
  };

  return (
    <div
      data-portal-font={tipografiaActiva}
      data-portal-theme={disenoPortadaActivo}
      className={`min-h-screen bg-slate-50 dark:bg-[#070b14] text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-blue-900 selection:text-white transition-colors duration-300 ${modoOscuro ? "dark" : ""}`}
    >
      {toast && (
        <div className="toast-slide-gpu fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl bg-[#002855] border-l-4 border-red-600 shadow-2xl text-xs sm:text-sm font-semibold text-white">
          <Sparkles className="w-4 h-4 text-red-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* BARRA SUPERIOR INSTITUCIONAL */}
      <div
        className={`text-white text-[11px] py-1.5 px-4 border-b print:hidden ${
          disenoPortadaActivo === "harvard_editorial"
            ? "bg-[#8B1515] border-[#5c0d0d]"
            : disenoPortadaActivo === "academico_moderno"
            ? "bg-[#001833] border-[#8B1515]/60"
            : "bg-red-700 border-red-800"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <span className="font-semibold tracking-wide">
            {disenoPortadaActivo === "harvard_editorial"
              ? "UNIVERSITAS NATIONALIS MAIOR SANCTI MARCI • DECANA DE AMÉRICA (1551)"
              : disenoPortadaActivo === "academico_moderno"
              ? "CAMPUS DIGITAL UNIVERSITARIO • UNIVERSIDAD NACIONAL MAYOR DE SAN MARCOS"
              : "UNIVERSIDAD NACIONAL MAYOR DE SAN MARCOS • DECANA DE AMÉRICA"}
          </span>
          <span className="hidden sm:inline font-mono">
            ÁREAS A • B • C • D • E — {facultades.length} FACULTADES • {carreras.length} ESCUELAS PROFESIONALES
          </span>
        </div>
      </div>

      {/* NAVBAR CON LOGO PLANO Y TRANSPARENTE */}
      <header
        className={`sticky top-0 z-50 text-white shadow-lg print:hidden ${
          disenoPortadaActivo === "harvard_editorial"
            ? "bg-[#001a38] border-b-4 border-[#8B1515]"
            : disenoPortadaActivo === "academico_moderno"
            ? "bg-[#002855] border-b-4 border-[#8B1515]"
            : "bg-[#002855] border-b border-blue-950"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div onClick={() => navegar("/")} className="flex items-center gap-3 cursor-pointer shrink-0">
            <img
              src={logoUrl}
              alt="Escudo Universidad Nacional Mayor de San Marcos"
              className={`h-11 w-auto object-contain transition-opacity duration-200 ${cargandoConfig ? "opacity-90" : "opacity-100"}`}
            />
            <div>
              <div className="flex items-center gap-2">
                <span
                  className={`font-bold tracking-tight text-base sm:text-lg text-white ${
                    disenoPortadaActivo === "harvard_editorial" ? "font-harvard-serif" : ""
                  }`}
                >
                  <span className="text-white">UNMSM</span>
                </span>
                <span
                  className={`hidden xl:inline-block text-[10px] font-bold uppercase px-2 py-0.5 text-white ${
                    disenoPortadaActivo === "harvard_editorial"
                      ? "bg-[#8B1515] rounded-none tracking-wider"
                      : disenoPortadaActivo === "academico_moderno"
                      ? "bg-[#8B1515] rounded-md tracking-wider border border-amber-400/30"
                      : "bg-red-700 rounded"
                  }`}
                >
                  {disenoPortadaActivo === "harvard_editorial"
                    ? "Edición Académica"
                    : "Campus 2026"}
                </span>
              </div>
              <p className="text-[11px] text-blue-200 hidden md:block">Universidad Nacional Mayor de San Marcos</p>
            </div>
          </div>

          <nav className="hidden md:flex flex-wrap items-center gap-1 sm:gap-1.5 bg-blue-950/80 p-1.5 rounded-xl border border-blue-800">
            {/* DROPDOWN INSTITUCIONAL: FORMACIÓN ACADÉMICA (IMAGEN 1) */}
            <div
              ref={menuFormacionRef}
              className="relative"
              onMouseEnter={abrirMenuFormacionConHover}
              onMouseLeave={cerrarMenuFormacionConRetraso}
            >
              <button
                type="button"
                aria-expanded={dropdownFormacionAbierto}
                onClick={() => setDropdownFormacionAbierto((prev) => !prev)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
                  vistaActual === "/carreras/[id]" ||
                  vistaActual === "/repositorio" ||
                  vistaActual === "/tesis" ||
                  vistaActual === "/recursos" ||
                  vistaActual === "/docentes"
                    ? "bg-white text-[#002855] shadow-sm"
                    : "text-blue-100 hover:bg-blue-900"
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5 text-red-400" />
                <span>FORMACIÓN ACADÉMICA</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${dropdownFormacionAbierto ? "rotate-180" : ""}`} />
              </button>

              {dropdownFormacionAbierto && (
                <div className="absolute left-0 top-full pt-2 w-80 sm:w-96 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="rounded-2xl bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-2xl border-2 border-[#002855] dark:border-blue-700 overflow-hidden">
                    <div className="bg-[#002855] text-white px-4 py-2.5 border-b-2 border-red-600 flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                        <GraduationCap className="w-4 h-4 text-red-400" />
                        Formación Profesional e Investigación
                      </span>
                      <span className="text-[10px] font-mono text-red-300">UNMSM • 1551</span>
                    </div>

                    <div className="p-3 space-y-3 max-h-[75vh] overflow-y-auto">
                      {/* SUBSECCIÓN PREGRADO */}
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 px-2 pt-1 pb-0.5">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 dark:bg-blue-950 text-[#002855] dark:text-blue-200 uppercase">
                            Pregrado
                          </span>
                          <span className="text-[11px] font-bold text-slate-400">
                            {areasAcademicas.length} Áreas • {facultades.length} Facultades
                          </span>
                        </div>

                        {/* Item 1: Áreas, Facultades y Escuelas */}
                        <button
                          type="button"
                          onClick={() => {
                            setDropdownFormacionAbierto(false);
                            navegar("/carreras/[id]", { carreraId: carreraSeleccionadaId });
                          }}
                          className="w-full text-left p-2.5 rounded-xl hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors flex items-start gap-3 group cursor-pointer border border-transparent hover:border-blue-200 dark:hover:border-slate-700"
                        >
                          <div className="p-2 rounded-lg bg-blue-50 dark:bg-slate-800 text-[#002855] dark:text-blue-300 group-hover:bg-[#002855] group-hover:text-white transition-colors shrink-0">
                            <Layers className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-bold text-[#002855] dark:text-slate-100 group-hover:text-red-700 transition-colors">
                              Áreas, Facultades y Escuelas UNMSM
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                              Áreas A–E, {facultades.length} Facultades y {carreras.length} Escuelas Profesionales
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform shrink-0 self-center" />
                        </button>

                        {/* Item 2: Repositorios Separados (Carreras, Tesis IA y Otros Recursos) */}
                        {!modoAvance1 && (
                        <>
                        <button
                          type="button"
                          onClick={() => {
                            setDropdownFormacionAbierto(false);
                            navegar("/repositorio");
                          }}
                          className="w-full text-left p-2.5 rounded-xl hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors flex items-start gap-3 group cursor-pointer border border-transparent hover:border-blue-200 dark:hover:border-slate-700"
                        >
                          <div className="p-2 rounded-lg bg-blue-50 dark:bg-slate-800 text-[#002855] dark:text-blue-300 group-hover:bg-[#002855] group-hover:text-white transition-colors shrink-0">
                            <FolderGit2 className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-bold text-[#002855] dark:text-slate-100 group-hover:text-red-700 transition-colors">
                              Repositorio de Carreras
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                              Sílabos, exámenes pasados, PPTs y apuntes por ciclo
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform shrink-0 self-center" />
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setDropdownFormacionAbierto(false);
                            navegar("/tesis");
                          }}
                          className="w-full text-left p-2.5 rounded-xl hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors flex items-start gap-3 group cursor-pointer border border-transparent hover:border-blue-200 dark:hover:border-slate-700"
                        >
                          <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 group-hover:bg-[#002855] group-hover:text-white transition-colors shrink-0">
                            <GraduationCap className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-bold text-[#002855] dark:text-slate-100 group-hover:text-red-700 transition-colors">
                                Repositorio de Tesis IA
                              </span>
                              <span className="px-1.5 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-200 text-[9px] font-extrabold uppercase">
                                IA
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                              Tesis por tema, autor, asesor y universidad (Cybertesis / ALICIA)
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform shrink-0 self-center" />
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setDropdownFormacionAbierto(false);
                            navegar("/recursos");
                          }}
                          className="w-full text-left p-2.5 rounded-xl hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors flex items-start gap-3 group cursor-pointer border border-transparent hover:border-blue-200 dark:hover:border-slate-700"
                        >
                          <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 group-hover:bg-[#002855] group-hover:text-white transition-colors shrink-0">
                            <Library className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-bold text-[#002855] dark:text-slate-100 group-hover:text-red-700 transition-colors">
                              Otros Recursos Científicos
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                              Papers, libros abiertos, datasets y software académico
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform shrink-0 self-center" />
                        </button>
                        </>
                        )}
                      </div>

                      <div className="border-t border-slate-100 dark:border-slate-800" />

                      {/* SUBSECCIÓN POSGRADO */}
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 px-2 pt-1 pb-0.5">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-200 uppercase">
                            Posgrado
                          </span>
                          <span className="text-[11px] font-bold text-slate-400">UPG • Especialización</span>
                        </div>

                        <a
                          href="https://posgrado.unmsm.edu.pe/"
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setDropdownFormacionAbierto(false)}
                          className="w-full text-left p-2.5 rounded-xl hover:bg-red-50 dark:hover:bg-slate-800 transition-colors flex items-start gap-3 group cursor-pointer border border-transparent hover:border-red-200 dark:hover:border-slate-700 block"
                        >
                          <div className="p-2 rounded-lg bg-red-50 dark:bg-slate-800 text-red-700 dark:text-red-300 group-hover:bg-red-700 group-hover:text-white transition-colors shrink-0">
                            <Award className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-bold text-[#002855] dark:text-slate-100 group-hover:text-red-700 transition-colors flex items-center gap-1.5">
                              <span>Escuela de Posgrado UNMSM (EPG)</span>
                              <ExternalLink className="w-3 h-3 text-slate-400" />
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                              Maestrías, Doctorados y Segundas Especialidades UNMSM
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform shrink-0 self-center" />
                        </a>
                      </div>

                      {!modoAvance1 && (
                      <>
                      <div className="border-t border-slate-100 dark:border-slate-800" />

                      {/* SUBSECCIÓN DOCENTES */}
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 px-2 pt-1 pb-0.5">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-200 uppercase">
                            Cátedra
                          </span>
                          <span className="text-[11px] font-bold text-slate-400">Plana Docente Oficial</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setDropdownFormacionAbierto(false);
                            navegar("/docentes");
                          }}
                          className="w-full text-left p-2.5 rounded-xl hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors flex items-start gap-3 group cursor-pointer border border-transparent hover:border-blue-200 dark:hover:border-slate-700"
                        >
                          <div className="p-2 rounded-lg bg-amber-50 dark:bg-slate-800 text-amber-700 dark:text-amber-300 group-hover:bg-[#002855] group-hover:text-white transition-colors shrink-0">
                            <Users className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-bold text-[#002855] dark:text-slate-100 group-hover:text-red-700 transition-colors">
                              Docentes e Investigadores UNMSM
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                              Directorio por Área, Facultad y Escuela Profesional
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform shrink-0 self-center" />
                        </button>
                      </div>
                      </>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {modoAvance1 && (
              <button
                type="button"
                onClick={() => {
                  navegar("/");
                  setTimeout(() => {
                    document.getElementById("calendario-academico")?.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-bold text-blue-100 hover:bg-blue-900 transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5 text-red-400" />
                <span>CRONOGRAMA 2026</span>
              </button>
            )}

            {!modoAvance1 && (
            <>
            <div
              ref={menuServicioRef}
              className="relative"
              onMouseEnter={abrirMenuServicioConHover}
              onMouseLeave={cerrarMenuServicioConRetraso}
            >
              <button
                type="button"
                aria-expanded={dropdownServicioAbierto}
                onClick={() => setDropdownServicioAbierto((prev) => !prev)}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-red-700 hover:bg-red-600 text-white shadow-sm flex items-center gap-1.5 whitespace-nowrap transition-all border border-red-500 cursor-pointer"
              >
                <span>SERVICIO AL ESTUDIANTE</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${dropdownServicioAbierto ? "rotate-180" : ""}`} />
              </button>

              {dropdownServicioAbierto && (
                <div className="absolute right-0 sm:left-0 top-full pt-2 w-80 sm:w-96 z-50">
                  <div className="rounded-2xl bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-2xl border-2 border-[#002855] dark:border-blue-700 overflow-hidden">
                    <div className="bg-[#002855] text-white px-4 py-2.5 border-b-2 border-red-600 flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider">Unidades y Plataformas al Estudiante</span>
                      <span className="text-[10px] font-mono text-red-300">FCM • UNMSM</span>
                    </div>
                    <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs max-h-[78vh] overflow-y-auto">
                      {/* PROYECTO DESTACADO: SISTEMA AUTOMATIZADO DE TUTORÍAS CON IA */}
                      <button
                        type="button"
                        onClick={() => {
                          setDropdownServicioAbierto(false);
                          navegar("/tutorias");
                        }}
                        className="w-full px-4 py-3.5 text-left bg-gradient-to-r from-amber-50/90 via-white to-rose-50/50 dark:from-slate-800/90 dark:via-slate-900 dark:to-slate-800/90 hover:from-amber-100/80 dark:hover:from-slate-800 flex items-center justify-between group cursor-pointer transition-all border-l-4 border-[#8B1515]"
                      >
                        <div className="space-y-0.5 pr-2">
                          <div className="flex items-center gap-1.5">
                            <span className="px-2 py-0.5 rounded-full bg-[#002855] text-amber-300 text-[9px] font-extrabold uppercase tracking-wider flex items-center gap-1">
                              <Sparkles className="w-2.5 h-2.5" /> Tutorías con IA
                            </span>
                            <span className="px-1.5 py-0.5 rounded bg-rose-100 dark:bg-rose-950 text-[#8B1515] dark:text-rose-300 text-[9px] font-bold">
                              {tutoriasConfig.acceso_publico_habilitado ? "Piloto Activo" : "Acceso Restringido"}
                            </span>
                          </div>
                          <p className="font-extrabold text-[#002855] dark:text-white group-hover:text-[#8B1515] dark:group-hover:text-amber-300 pt-0.5">
                            Sistema Automatizado de Tutorías Académicas (IA)
                          </p>
                          <p className="text-[11px] text-slate-600 dark:text-slate-400">
                            Organización automática de horarios y profesores (@unmsm.edu.pe)
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#8B1515] dark:text-amber-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                      </button>

                      {[
                        {
                          nombre: "CERSEU",
                          sub: "Responsabilidad Social y Cursos de Extensión",
                          info: {
                            titulo: "Centro de Responsabilidad Social y Extensión Universitaria",
                            sigla: "CERSEU - FCM",
                            descripcion: "Organiza cursos de extensión continua en programación (Python, C++, SQL, LaTeX), Computación Científica, voluntariado universitario y proyección social de la Facultad de Ciencias Matemáticas.",
                            correo: "cerseu.matematicas@unmsm.edu.pe",
                            anexo: "Anexo 1412",
                            horario: "Lunes a Viernes de 8:30 a.m. a 4:30 p.m.",
                          },
                        },
                        {
                          nombre: "OCA",
                          sub: "Oficina de Calidad Académica y Acreditación",
                          info: {
                            titulo: "Oficina de Calidad Académica y Acreditación",
                            sigla: "OCA - FCM",
                            descripcion: "Supervisa los estándares de calidad educativa, actualización de los Planes de Estudio 2026, evaluación docente y procesos de acreditación de Computación Científica, Matemática, Estadística e Investigación Operativa.",
                            correo: "oca.matematicas@unmsm.edu.pe",
                            anexo: "Anexo 1415",
                            horario: "Lunes a Viernes de 8:00 a.m. a 3:45 p.m.",
                          },
                        },
                        {
                          nombre: "SECOMAT",
                          sub: "Servicio de Cómputo, Laboratorios y Servidores",
                          info: {
                            titulo: "Servicio de Cómputo e Informática de Matemáticas",
                            sigla: "SECOMAT",
                            descripcion: "Administra los laboratorios de Computación Científica, servidores de cálculo numérico, redes Wi-Fi institucionales y soporte técnico de licencias académicas para los estudiantes.",
                            correo: "secomat.fcm@unmsm.edu.pe",
                            anexo: "Anexo 1420",
                            horario: "Lunes a Sábado de 8:00 a.m. a 8:00 p.m.",
                          },
                        },
                        {
                          nombre: "Bienestar",
                          sub: "Becas, Comedor Universitario y Tutoría",
                          info: {
                            titulo: "Unidad de Bienestar Estudiantil y Asistencia Social",
                            sigla: "BIENESTAR FCM",
                            descripcion: "Gestiona convocatorias de becas (Beca Permanencia PRONABEC, comedor universitario, vivienda), orientación psicopedagógica y atención médica primaria para alumnos de la facultad.",
                            correo: "bienestar.fcm@unmsm.edu.pe",
                            anexo: "Anexo 1418",
                            horario: "Lunes a Viernes de 8:00 a.m. a 4:00 p.m.",
                          },
                        },
                      ].map((u) => (
                        <button
                          key={u.nombre}
                          type="button"
                          onClick={() => {
                            setDropdownServicioAbierto(false);
                            setServicioModalInfo(u.info);
                          }}
                          className="w-full px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/80 flex items-center justify-between group cursor-pointer transition-colors"
                        >
                          <div>
                            <p className="font-bold text-[#002855] dark:text-white group-hover:text-red-700 dark:group-hover:text-red-400">{u.nombre}</p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">{u.sub}</p>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-400 dark:text-slate-500 group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors" />
                        </button>
                      ))}

                      <div className="px-4 py-3.5 bg-blue-50/60 dark:bg-slate-800/60 space-y-2.5 border-t border-slate-200 dark:border-slate-800">
                        <div className="flex items-start gap-2">
                          <FileSpreadsheet className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                          <div>
                            <p className="font-bold text-[#002855] dark:text-white leading-snug">Matrícula, Registros Académicos, Grados Y Títulos</p>
                            <p className="text-[11px] text-slate-600 dark:text-slate-300">Accesos oficiales de trámite documentario y matrícula:</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <a
                            href="https://tramiteonline.unmsm.edu.pe/sgdfd/mat/"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setDropdownServicioAbierto(false)}
                            className="px-3 py-2 rounded-xl bg-[#002855] hover:bg-blue-900 text-white font-bold text-[11px] flex items-center justify-center gap-1.5"
                          >
                            <span>Módulo MAT</span>
                            <ExternalLink className="w-3 h-3 text-red-300" />
                          </a>
                          <a
                            href="https://sum.unmsm.edu.pe/alumnoWebSum/login"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setDropdownServicioAbierto(false)}
                            className="px-3 py-2 rounded-xl bg-red-700 hover:bg-red-800 text-white font-bold text-[11px] flex items-center justify-center gap-1.5"
                          >
                            <span>Intranet SUM</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>

                      <div className="px-4 py-3 bg-red-50/50 flex items-center justify-between gap-3">
                        <div>
                          <p className="font-bold text-[#002855]">UNIDAD DE ECONOMÍA</p>
                          <p className="text-[11px] text-slate-600">Pagos y tasas académicas en línea</p>
                        </div>
                        <a
                          href="https://sanmarket.unmsm.edu.pe/#/"
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setDropdownServicioAbierto(false)}
                          className="px-3 py-2 rounded-xl bg-red-700 hover:bg-red-800 text-white font-bold text-[11px] flex items-center gap-1.5 shrink-0"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>SAN MARKET</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setDropdownServicioAbierto(false);
                          navegar("/contacto");
                        }}
                        className="w-full px-4 py-3 text-left hover:bg-slate-50 flex items-center justify-between group cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <Phone className="w-4 h-4 text-red-700" />
                          <div>
                            <p className="font-bold text-[#002855] group-hover:text-red-700">Directorio Telefónico</p>
                            <p className="text-[11px] text-slate-500">Central Telefónica (01) 619-7000 y Anexos FCM</p>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-red-700" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* BOTÓN TRANSPARENCIA INSTITUCIONAL (IMAGEN 4 Y 5) */}
            <button
              type="button"
              onClick={() => navegar("/transparencia")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                vistaActual === "/transparencia"
                  ? "bg-white text-[#002855] shadow-sm"
                  : "text-blue-100 hover:bg-blue-900"
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-red-400" />
              <span>TRANSPARENCIA</span>
            </button>

            <button
              onClick={() => navegar("/contacto")}
              className={`hidden lg:flex px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap items-center gap-1 cursor-pointer ${
                vistaActual === "/contacto" ? "bg-white text-[#002855] shadow-sm" : "text-blue-100 hover:bg-blue-900"
              }`}
            >
              <LifeBuoy className="w-3.5 h-3.5" />
              <span>Contacto</span>
            </button>
            </>
            )}

            {adminAutenticado && (
              <button
                onClick={() => navegar("/admin")}
                className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                  vistaActual === "/admin" ? "bg-white text-[#002855] shadow-sm" : "bg-emerald-700 hover:bg-emerald-600 text-white border border-emerald-500"
                }`}
              >
                <Unlock className="w-3.5 h-3.5 text-white" />
                <span>Panel Admin</span>
                {materialesPendientes.length > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-red-600 text-white">
                    {materialesPendientes.length}
                  </span>
                )}
              </button>
            )}
            {/* TOGGLE MODO OSCURO / CLARO */}
            <button
              type="button"
              onClick={toggleModoOscuro}
              title={modoOscuro ? "Cambiar a Modo Claro" : "Cambiar a Modo Oscuro"}
              className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer bg-blue-900/60 hover:bg-blue-800 text-amber-300 border border-blue-700/60 shadow-xs"
              aria-label="Alternar tema de color"
            >
              {modoOscuro ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-300" />
                  <span className="hidden xl:inline text-blue-100">Claro</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-blue-200" />
                  <span className="hidden xl:inline text-blue-100">Oscuro</span>
                </>
              )}
            </button>
          </nav>

          {/* BOTONES MÓVILES (TEMA OSCURO + MENÚ HAMBURGUESA) */}
          <div className="flex md:hidden items-center gap-1.5">
            <button
              type="button"
              onClick={toggleModoOscuro}
              className="p-2 rounded-xl text-blue-200 hover:text-white hover:bg-blue-900 transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label={modoOscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
              title={modoOscuro ? "Modo Claro" : "Modo Oscuro"}
            >
              {modoOscuro ? <Sun className="w-5 h-5 text-amber-300" /> : <Moon className="w-5 h-5 text-blue-200" />}
            </button>
            <button
              type="button"
              onClick={() => setMenuMovilAbierto((prev) => !prev)}
              className="p-2 rounded-xl text-blue-200 hover:text-white hover:bg-blue-900 transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label={menuMovilAbierto ? "Cerrar menú" : "Abrir menú"}
            >
              {menuMovilAbierto ? <X className="w-6 h-6 text-red-400" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* MENÚ MÓVIL DESPLEGABLE / DRAWER */}
        {menuMovilAbierto && (
          <div className="md:hidden bg-[#001f42] border-t border-blue-900 px-4 py-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-150 shadow-2xl">
            {/* Selector de Modo Oscuro Móvil */}
            <div className="flex items-center justify-between pb-2 border-b border-blue-900/80">
              <span className="text-[11px] font-bold text-blue-200 uppercase tracking-wider">
                Tema de Visualización
              </span>
              <button
                type="button"
                onClick={toggleModoOscuro}
                className="px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 bg-blue-900/80 text-amber-300 border border-blue-700/80 cursor-pointer"
              >
                {modoOscuro ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-300" />
                    <span>Modo Claro</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-blue-200" />
                    <span>Modo Oscuro</span>
                  </>
                )}
              </button>
            </div>

            <div className="space-y-1">
              {/* Sección FORMACIÓN ACADÉMICA en Móvil */}
              <div className="px-2 pt-1 pb-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-red-300 flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5" />
                  Formación Académica
                </span>
              </div>

              {/* Pregrado: Escuelas y Mallas */}
              <div className="pt-0.5">
                <button
                  onClick={() => {
                    navegar("/carreras/[id]", { carreraId: carreraSeleccionadaId });
                    setMenuMovilAbierto(false);
                  }}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all min-h-[44px] flex items-center justify-between ${
                    vistaActual === "/carreras/[id]" ? "bg-white text-[#002855] shadow-sm" : "text-blue-100 hover:bg-blue-900"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-red-400" />
                    Escuelas Profesionales y Planes 2026
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
                <div className="grid grid-cols-2 gap-1.5 pl-3 pt-1.5 pb-2">
                  {areasAcademicas.map((area) => (
                    <button
                      key={area.id}
                      onClick={() => {
                        navegar("/");
                        setMenuMovilAbierto(false);
                        setTimeout(() => {
                          document.getElementById("oferta-academica")?.scrollIntoView({ behavior: "smooth" });
                        }, 120);
                      }}
                      className="text-left px-2.5 py-2 rounded-lg bg-blue-950/60 hover:bg-blue-900 text-[11px] font-semibold text-blue-200 border border-blue-800/60"
                    >
                      <span className="font-mono text-amber-300 font-bold">Área {area.letra}:</span> {area.nombre_corto}
                    </button>
                  ))}
                </div>
              </div>

              {modoAvance1 && (
                <button
                  onClick={() => {
                    navegar("/");
                    setMenuMovilAbierto(false);
                    setTimeout(() => {
                      document.getElementById("calendario-academico")?.scrollIntoView({ behavior: "smooth" });
                    }, 120);
                  }}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all min-h-[44px] flex items-center gap-2 text-blue-100 hover:bg-blue-900"
                >
                  <Calendar className="w-4 h-4 text-red-400" />
                  <span>Cronograma Académico 2026</span>
                </button>
              )}

              {!modoAvance1 && (
              <>
              {/* Pregrado: Repositorios Separados */}
              <button
                onClick={() => {
                  navegar("/repositorio");
                  setMenuMovilAbierto(false);
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all min-h-[44px] flex items-center gap-2 ${
                  vistaActual === "/repositorio" ? "bg-white text-[#002855] shadow-sm" : "text-blue-100 hover:bg-blue-900"
                }`}
              >
                <FolderGit2 className="w-4 h-4 text-red-400" />
                <span>Repositorio de Carreras</span>
              </button>

              <button
                onClick={() => {
                  navegar("/tesis");
                  setMenuMovilAbierto(false);
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all min-h-[44px] flex items-center justify-between ${
                  vistaActual === "/tesis" ? "bg-white text-[#002855] shadow-sm" : "text-blue-100 hover:bg-blue-900"
                }`}
              >
                <span className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-amber-300" />
                  <span>Repositorio de Tesis IA</span>
                </span>
                <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-indigo-600 text-white">
                  IA
                </span>
              </button>

              <button
                onClick={() => {
                  navegar("/recursos");
                  setMenuMovilAbierto(false);
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all min-h-[44px] flex items-center gap-2 ${
                  vistaActual === "/recursos" ? "bg-white text-[#002855] shadow-sm" : "text-blue-100 hover:bg-blue-900"
                }`}
              >
                <Library className="w-4 h-4 text-emerald-400" />
                <span>Otros Recursos Científicos</span>
              </button>

              {/* Posgrado: UPG FCM */}
              <a
                href="https://matematicas.unmsm.edu.pe/posgrado26.html"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuMovilAbierto(false)}
                className="w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all min-h-[44px] flex items-center justify-between text-blue-100 hover:bg-blue-900"
              >
                <span className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-red-400" />
                  <span>Unidad de Posgrado FCM (UPG)</span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>

              {/* Cátedra: Plana Docente */}
              <button
                onClick={() => {
                  navegar("/docentes");
                  setMenuMovilAbierto(false);
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all min-h-[44px] flex items-center gap-2 ${
                  vistaActual === "/docentes" ? "bg-white text-[#002855] shadow-sm" : "text-blue-100 hover:bg-blue-900"
                }`}
              >
                <Users className="w-4 h-4 text-red-400" />
                <span>Plana Docente Oficial</span>
              </button>

              <button
                onClick={() => {
                  navegar("/tutorias");
                  setMenuMovilAbierto(false);
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all min-h-[44px] flex items-center justify-between ${
                  vistaActual === "/tutorias"
                    ? "bg-white text-[#002855] shadow-sm"
                    : "bg-amber-500/15 text-amber-200 border border-amber-400/30 hover:bg-amber-500/25"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Sistema de Tutorías con IA (Servicio Estudiante)</span>
                </span>
                <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-[#8B1515] text-white">
                  IA
                </span>
              </button>

              <button
                onClick={() => {
                  navegar("/transparencia");
                  setMenuMovilAbierto(false);
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all min-h-[44px] flex items-center gap-2 ${
                  vistaActual === "/transparencia" ? "bg-white text-[#002855] shadow-sm" : "text-blue-100 hover:bg-blue-900"
                }`}
              >
                <FileText className="w-4 h-4 text-red-400" />
                <span>Transparencia Institucional</span>
              </button>

              <button
                onClick={() => {
                  navegar("/contacto");
                  setMenuMovilAbierto(false);
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all min-h-[44px] flex items-center gap-2 ${
                  vistaActual === "/contacto" ? "bg-white text-[#002855] shadow-sm" : "text-blue-100 hover:bg-blue-900"
                }`}
              >
                <LifeBuoy className="w-4 h-4 text-red-400" />
                <span>Contacto y Directorio</span>
              </button>
              </>
              )}

              {adminAutenticado ? (
                <button
                  onClick={() => {
                    navegar("/admin");
                    setMenuMovilAbierto(false);
                  }}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold bg-emerald-700 text-white min-h-[44px] flex items-center gap-2"
                >
                  <Unlock className="w-4 h-4" />
                  <span>Panel de Administración CMS</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    navegar("/admin");
                    setMenuMovilAbierto(false);
                  }}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold text-slate-300 hover:text-white hover:bg-blue-900 min-h-[44px] flex items-center gap-2"
                >
                  <Lock className="w-4 h-4 text-red-400" />
                  <span>Acceso Administración</span>
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* VISTA A: INICIO / HOME (/) DESACOPLADA (PILAR 1 & PILAR 4) */}
      {vistaActual === "/" && (
        <HomeView
          cargandoConfig={cargandoConfig}
          disenoPortadaActivo={disenoPortadaActivo}
          heroConfigBento={heroConfigBento}
          heroConfigHarvard={heroConfigHarvard}
          heroConfigAcademico={heroConfigAcademico}
          slideActivoHero={modoAvance1 ? 0 : slideActivoHero}
          totalSlidesHero={modoAvance1 ? 1 : totalSlidesHero}
          setPausarSliderHero={setPausarSliderHero}
          anteriorSlideHero={anteriorSlideHero}
          siguienteSlideHero={siguienteSlideHero}
          cambiarSlideHero={cambiarSlideHero}
          heroBgUrl={heroBgUrl}
          heroDefaultBgUrl={HERO_BG_DEFAULT}
          heroBlur={heroBlur}
          heroOverlayColor={heroOverlayColor}
          heroOverlayOpacity={heroOverlayOpacity}
          adminAutenticado={adminAutenticado}
          setModalHeroFondoAbierto={setModalHeroFondoAbierto}
          busquedaGlobal={busquedaGlobal}
          setBusquedaGlobal={setBusquedaGlobal}
          resultadosBusquedaHero={
            modoAvance1
              ? { cursos: resultadosBusquedaHero.cursos, materiales: [] }
              : resultadosBusquedaHero
          }
          areasAcademicas={areasAcademicas}
          facultades={facultades}
          carreras={carreras}
          malla={malla}
          noticias={noticias}
          noticiasDestacadas={modoAvance1 ? [] : noticiasDestacadas}
          orgulloItems={orgulloItems}
          docentes={docentes}
          busquedaDocentes={busquedaDocentes}
          setBusquedaDocentes={setBusquedaDocentes}
          calendarioConfig={calendarioConfig}
          navegar={navegar}
          navegarACarrera={navegarACarrera}
          handleDescargarTripticoPorCarrera={handleDescargarTripticoPorCarrera}
          abrirNoticiaDetalle={abrirNoticiaDetalle}
          setModalDetalleOrgullo={setModalDetalleOrgullo}
          setTabAdmin={setTabAdmin}
          modoAvance1={modoAvance1}
        />
      )}

      {/* VISTAS MODULARES: HEMEROTECA (/noticias), ORGULLO (/orgullo) Y PLANA DOCENTE (/docentes) */}
      {vistaActual === "/noticias" && (
        <HemerotecaView
          disenoActivo={disenoPortadaActivo}
          noticias={noticias}
          noticiasFiltradasHemeroteca={noticiasFiltradasHemeroteca}
          busquedaHemeroteca={busquedaHemeroteca}
          setBusquedaHemeroteca={setBusquedaHemeroteca}
          filtroCategoriaHemeroteca={filtroCategoriaHemeroteca}
          setFiltroCategoriaHemeroteca={setFiltroCategoriaHemeroteca}
          abrirNoticiaDetalle={abrirNoticiaDetalle}
          onVolverInicio={() => navegar("/")}
        />
      )}

      {vistaActual === "/orgullo" && (
        <OrgulloGalleryView
          disenoActivo={disenoPortadaActivo}
          carreras={carreras}
          orgulloItems={orgulloItems}
          orgulloFiltrados={orgulloFiltrados}
          filtroOrgulloCarrera={filtroOrgulloCarrera}
          setFiltroOrgulloCarrera={setFiltroOrgulloCarrera}
          busquedaOrgullo={busquedaOrgullo}
          setBusquedaOrgullo={setBusquedaOrgullo}
          setModalDetalleOrgullo={setModalDetalleOrgullo}
          onVolverInicio={() => navegar("/")}
        />
      )}

      {vistaActual === "/docentes" && (
        <DocentesView
          disenoActivo={disenoPortadaActivo}
          areasAcademicas={areasAcademicas}
          facultades={facultades}
          carreras={carreras}
          docentes={docentes}
          docentesFiltradosHome={docentesFiltradosHome}
          filtroDocenteCarrera={filtroDocenteCarrera}
          busquedaDocentes={busquedaDocentes}
          setBusquedaDocentes={setBusquedaDocentes}
          filtroCategoriaDocente={filtroCategoriaDocente}
          setFiltroCategoriaDocente={setFiltroCategoriaDocente}
          obtenerEstadisticasDocente={obtenerEstadisticasDocente}
          abrirModalDocente={abrirModalDocente}
          onCambiarCarrera={(carrera) => navegar("/docentes", { docenteCarrera: carrera })}
          onVolverInicio={() => navegar("/")}
        />
      )}

      {/* VISTA DETALLE DE NOTICIA (/noticias/[id]) - PILAR 3 */}
      {vistaActual === "/noticias/[id]" && (
        <DetalleNoticiaModal
          noticiaActiva={noticiaActiva}
          noticias={noticias}
          adminAutenticado={adminAutenticado}
          onVolverPortal={() => navegar("/")}
          onEditarEnCms={(noticia) => {
            setFormNoticia({
              id: noticia.id,
              titulo: noticia.titulo,
              categoria: noticia.categoria,
              resumen: noticia.resumen || "",
              fecha_publicacion: noticia.fecha_publicacion,
              contenido: noticia.contenido,
              imagen_url: noticia.imagen_url,
              destacado: noticia.destacado,
              en_carrusel_principal: noticia.en_carrusel_principal ?? true,
              color_fondo: noticia.color_fondo || "#4d0713",
              fecha_evento: noticia.fecha_evento || "",
              lugar: noticia.lugar || "",
              modalidad: noticia.modalidad || "",
              dirigido_a: noticia.dirigido_a || "",
              enlace_inscripcion: noticia.enlace_inscripcion || "",
              fondo_imagen_url: noticia.fondo_imagen_url || "",
              fondo_blur: typeof noticia.fondo_blur === "number" ? noticia.fondo_blur : 4,
              fondo_overlay_opacity: typeof noticia.fondo_overlay_opacity === "number" ? noticia.fondo_overlay_opacity : 60,
              fondo_overlay_color: noticia.fondo_overlay_color || noticia.color_fondo || "#002855",
            });
            setTabAdmin("noticias");
            navegar("/admin");
          }}
          onCompartirNoticia={handleCompartirNoticia}
          abrirNoticiaDetalle={abrirNoticiaDetalle}
        />
      )}

      {/* VISTA B: DETALLE DE LA CARRERA Y MALLA INTERACTIVA (/carreras/[id]) - PILAR 5 */}
      {vistaActual === "/carreras/[id]" && (
        <CarreraMallaView
          disenoActivo={disenoPortadaActivo}
          areasAcademicas={areasAcademicas}
          facultades={facultades}
          carreras={carreras}
          carreraSeleccionadaId={carreraSeleccionadaId}
          carreraActiva={carreraActiva}
          malla={malla}
          cursosDeCarreraActiva={cursosDeCarreraActiva}
          modoMalla={modoMalla}
          setModoMalla={setModoMalla}
          ciclosAbiertos={ciclosAbiertos}
          toggleCicloAcordeon={toggleCicloAcordeon}
          adminAutenticado={adminAutenticado}
          navegar={navegar}
          handleDescargarMallaPDF={handleDescargarMallaPDF}
          handleDescargarTripticoCarrera={handleDescargarTripticoCarrera}
          handleDescargarPosterEstudios={handleDescargarPosterEstudios}
          onIrRepositorioCurso={(carreraId, ciclo, cursoId) => {
            setRepoFiltroCarrera(carreraId);
            setRepoFiltroCiclo(ciclo);
            setRepoFiltroCurso(cursoId);
            navegar("/repositorio");
          }}
          onEditarCarreraAdmin={(carreraId) => {
            handleSeleccionarCarreraEnAdmin(carreraId);
            setTabAdmin("carreras_cms");
            navegar("/admin");
          }}
        />
      )}


      {/* VISTAS MODULARES: REPOSITORIOS (/repositorio, /tesis, /recursos), TRANSPARENCIA (/transparencia) Y CONTACTO (/contacto) */}
      {vistaActual === "/repositorio" && (
        <RepositorioView
          disenoActivo={disenoPortadaActivo}
          navegar={navegar}
          carreras={carreras}
          malla={malla}
          repoFiltroCarrera={repoFiltroCarrera}
          setRepoFiltroCarrera={setRepoFiltroCarrera}
          repoFiltroCiclo={repoFiltroCiclo}
          setRepoFiltroCiclo={setRepoFiltroCiclo}
          repoFiltroCurso={repoFiltroCurso}
          setRepoFiltroCurso={setRepoFiltroCurso}
          repoFiltroTipo={repoFiltroTipo}
          setRepoFiltroTipo={setRepoFiltroTipo}
          repoBusquedaTexto={repoBusquedaTexto}
          setRepoBusquedaTexto={setRepoBusquedaTexto}
          cursosDisponiblesFiltroRepo={cursosDisponiblesFiltroRepo}
          materialesFiltradosRepo={materialesFiltradosRepo}
          materialesPaginadosRepo={materialesPaginadosRepo}
          inicioIndiceRepo={inicioIndiceRepo}
          finIndiceRepo={finIndiceRepo}
          totalPaginasRepo={totalPaginasRepo}
          repoPaginaActual={repoPaginaActual}
          cambiarPaginaRepo={cambiarPaginaRepo}
          obtenerNumerosPaginaRepo={obtenerNumerosPaginaRepo}
          renderIconoArchivo={renderIconoArchivo}
          onAbrirModalSubir={() => {
            setExitoSubidaModal(false);
            setModalSubirAbierto(true);
          }}
        />
      )}

      {vistaActual === "/tesis" && (
        <TesisRepositorioView
          disenoActivo={disenoPortadaActivo}
          navegar={navegar}
          lanzarToast={lanzarToast}
        />
      )}

      {vistaActual === "/recursos" && (
        <OtrosRecursosView
          disenoActivo={disenoPortadaActivo}
          navegar={navegar}
          lanzarToast={lanzarToast}
        />
      )}

      {vistaActual === "/transparencia" && (
        <TransparenciaView
          disenoActivo={disenoPortadaActivo}
          documentosTransparencia={documentosTransparencia}
          filtroTransparenciaCategoria={filtroTransparenciaCategoria}
          setFiltroTransparenciaCategoria={setFiltroTransparenciaCategoria}
          filtroTransparenciaAnio={filtroTransparenciaAnio}
          setFiltroTransparenciaAnio={setFiltroTransparenciaAnio}
          busquedaTransparencia={busquedaTransparencia}
          setBusquedaTransparencia={setBusquedaTransparencia}
          paginaTransparencia={paginaTransparencia}
          setPaginaTransparencia={setPaginaTransparencia}
          onVolverInicio={() => navegar("/")}
        />
      )}

      {vistaActual === "/contacto" && (
        <ContactoView
          disenoActivo={disenoPortadaActivo}
          ticketEnviadoOk={ticketEnviadoOk}
          setTicketEnviadoOk={setTicketEnviadoOk}
          formContacto={formContacto}
          setFormContacto={setFormContacto}
          handleEnviarContacto={handleEnviarContacto}
          ultimoTicketEnviado={ultimoTicketEnviado}
        />
      )}

      {vistaActual === "/tutorias" && (
        <TutoriasView
          tutoriasConfig={tutoriasConfig}
          onGuardarTutoriasConfig={handleGuardarTutoriasConfig}
          carreras={carreras}
          malla={malla}
          docentes={docentes}
          adminAutenticado={adminAutenticado}
          modoSimuladorAdmin={modoSimuladorTutorias}
          setModoSimuladorAdmin={setModoSimuladorTutorias}
          onVolverInicio={() => navegar("/")}
          onIrAdminTutorias={() => {
            setTabAdmin("tutorias_ia_cms");
            navegar("/admin");
          }}
          lanzarToast={lanzarToast}
        />
      )}

      {/* VISTA E: PANEL DE ADMINISTRACIÓN CMS MODULARIZADO (/admin) - PILAR 2 */}
      {vistaActual === "/admin" && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-10 view-transition-gpu">
          {!adminAutenticado ? (
            <div className="max-w-md mx-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center shadow-2xl space-y-5">
              <div className="w-12 h-12 rounded-2xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 flex items-center justify-center mx-auto">
                <Lock className="w-6 h-6 text-red-700 dark:text-red-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#002855] dark:text-white">Acceso Restringido • Administración UNMSM</h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  Ingresa la contraseña maestra de administrador para gestionar el portal institucional.
                </p>
              </div>
              <form onSubmit={handleLoginAdmin} className="space-y-3 text-left">
                {bloqueoSegundosRestantes > 0 && (
                  <div className="p-3.5 rounded-2xl bg-red-50 dark:bg-red-950/70 border-2 border-red-300 dark:border-red-800 text-red-800 dark:text-red-200 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider">
                      <span className="flex items-center gap-1.5">
                        <Lock className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
                        IP Bloqueada Temporalmente
                      </span>
                      <span className="font-mono px-2 py-0.5 rounded-md bg-red-700 text-white text-[11px]">
                        {String(Math.floor(bloqueoSegundosRestantes / 60)).padStart(2, "0")}:
                        {String(bloqueoSegundosRestantes % 60).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-red-700 dark:text-red-300">
                      Se detectaron 5 intentos fallidos consecutivos. Por seguridad institucional, el
                      formulario se habilitará automáticamente al finalizar la cuenta regresiva.
                    </p>
                  </div>
                )}
                <input
                  type="password"
                  value={pinAdmin}
                  onChange={(e) => setPinAdmin(e.target.value)}
                  placeholder="Contraseña maestra de administrador..."
                  autoComplete="current-password"
                  disabled={cargandoAuthAdmin || bloqueoSegundosRestantes > 0}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#002855] dark:focus:border-red-500 disabled:opacity-50 disabled:cursor-not-allowed"
                />
                {errorPin && (
                  <p className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" /> <span>{errorPin}</span>
                  </p>
                )}
                <button
                  type="submit"
                  disabled={cargandoAuthAdmin || bloqueoSegundosRestantes > 0}
                  className="gpu-btn w-full py-2.5 rounded-xl bg-[#002855] hover:bg-blue-900 disabled:bg-slate-400 dark:disabled:bg-slate-800 text-xs font-bold text-white cursor-pointer disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>
                    {bloqueoSegundosRestantes > 0
                      ? `Bloqueado (${Math.floor(bloqueoSegundosRestantes / 60)}m ${
                          bloqueoSegundosRestantes % 60
                        }s)`
                      : cargandoAuthAdmin
                      ? "Verificando en Servidor..."
                      : "Autenticar y Entrar al Panel CMS"}
                  </span>
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              <AdminNavbar
                tabAdmin={tabAdmin}
                setTabAdmin={setTabAdmin}
                noticiasCount={noticias.length}
                docentesCount={docentes.length}
                moderacionCount={materialesPendientes.length + resenasDocentes.length}
                storageCount={imagenesStorage.length}
                orgulloCount={orgulloItems.length}
                mallaCount={malla.length}
                transparenciaCount={documentosTransparencia.length}
                ticketsCount={tickets.length}
                materialesPendientesCount={materialesPendientes.length}
                handleCerrarSesionAdmin={handleCerrarSesionAdmin}
              />

              {(tabAdmin === "dashboard" || tabAdmin === "arquitectura_3a_cms") && (
                <AdminAparienciaSelector
                  disenoPortadaActivo={disenoPortadaActivo}
                  tipografiaActiva={tipografiaActiva}
                  onCambiarDiseno={handleCambiarDisenoPortada}
                  onCambiarTipografia={handleCambiarTipografiaPortal}
                  onRestaurarOriginal={handleRestaurarAparienciaOriginal}
                  onIrAPortada={() => navegar("/")}
                  onAbrirEditorHero={() => setModalHeroFondoAbierto(true)}
                  modoAvance1={modoAvance1}
                  onToggleModoAvance1={handleToggleModoAvance1}
                />
              )}

              {(tabAdmin === "carreras_cms" || tabAdmin === "malla") && (
                <AdminMallaTab
                  mode={tabAdmin}
                  areasAcademicas={areasAcademicas}
                  facultades={facultades}
                  carreras={carreras}
                  malla={malla}
                  adminCarreraEditId={adminCarreraEditId}
                  carreraAdminSeleccionada={carreraAdminSeleccionada}
                  handleSeleccionarCarreraEnAdmin={handleSeleccionarCarreraEnAdmin}
                  handleGuardarDatosCarreraAdmin={handleGuardarDatosCarreraAdmin}
                  inputImagenCarreraRef={inputImagenCarreraRef}
                  subiendoAssetCarrera={subiendoAssetCarrera}
                  handleSubirImagenCarreraStorage={handleSubirImagenCarreraStorage}
                  urlImagenCarreraInput={urlImagenCarreraInput}
                  setUrlImagenCarreraInput={setUrlImagenCarreraInput}
                  inputTripticoPdfRef={inputTripticoPdfRef}
                  handleSubirTripticoPdfStorage={handleSubirTripticoPdfStorage}
                  urlTripticoCarreraInput={urlTripticoCarreraInput}
                  setUrlTripticoCarreraInput={setUrlTripticoCarreraInput}
                  inputPosterPdfRef={inputPosterPdfRef}
                  handleSubirPosterPdfStorage={handleSubirPosterPdfStorage}
                  urlPosterCarreraInput={urlPosterCarreraInput}
                  setUrlPosterCarreraInput={setUrlPosterCarreraInput}
                  navegarACarrera={navegarACarrera}
                  formCursoMalla={formCursoMalla}
                  setFormCursoMalla={setFormCursoMalla}
                  handleGuardarCursoMalla={handleGuardarCursoMalla}
                  adminFiltroCarreraMalla={adminFiltroCarreraMalla}
                  setAdminFiltroCarreraMalla={setAdminFiltroCarreraMalla}
                  onActualizarCarreraCompleta={handleActualizarCarreraCompleta}
                  onGuardarEstructuraUnmsm={handleGuardarEstructuraUnmsm}
                  onCrearNuevaCarrera={handleCrearNuevaCarrera}
                  onEliminarCarrera={handleEliminarCarrera}
                />
              )}

              {tabAdmin === "tesis_ia_cms" && (
                <AdminTesisIATab lanzarToast={lanzarToast} />
              )}

              {tabAdmin === "tutorias_ia_cms" && (
                <AdminTutoriasIATab
                  tutoriasConfig={tutoriasConfig}
                  onGuardarTutoriasConfig={handleGuardarTutoriasConfig}
                  docentes={docentes}
                  onAbrirSimuladorEstudiante={() => {
                    setModoSimuladorTutorias(true);
                    navegar("/tutorias");
                  }}
                  onVerVistaPublicaBloqueada={() => {
                    setModoSimuladorTutorias(false);
                    navegar("/tutorias");
                  }}
                  lanzarToast={lanzarToast}
                />
              )}

              {tabAdmin === "firewall" && (
                <AdminFirewallTab lanzarToast={lanzarToast} />
              )}

              {(tabAdmin === "calendario_cms" || tabAdmin === "asistente_ia_cms" || tabAdmin === "arquitectura_3a_cms") && (
                <AdminExtrasTab
                  mode={tabAdmin}
                  calendarioConfig={calendarioConfig}
                  onGuardarCalendario={async (nuevo) => {
                    setCalendarioConfig(nuevo);
                    await sincronizarPortalConfigSupabase({ calendario_data: nuevo });
                    lanzarToast("📅 Calendario Académico 2026-I y 2026-II actualizado y sincronizado con Supabase.");
                  }}
                  asistenteConfig={asistenteConfig}
                  onGuardarAsistente={async (nuevo) => {
                    setAsistenteConfig(nuevo);
                    await sincronizarPortalConfigSupabase({ asistente_ia_data: nuevo });
                    lanzarToast("🤖 Base de conocimientos del Asistente Virtual IA guardada en Supabase.");
                  }}
                  accesibilidadConfig={accesibilidadConfig}
                  onGuardarAccesibilidad={async (nuevo) => {
                    setAccesibilidadConfig(nuevo);
                    await sincronizarPortalConfigSupabase({ accesibilidad_data: nuevo });
                    lanzarToast("♿ Configuración de Accesibilidad Inclusiva WCAG 2.1 guardada en Supabase.");
                  }}
                  statsRelacionales={{
                    noticias: noticias.length,
                    docentes: docentes.length,
                    resenas: resenasDocentes.length,
                    carreras: carreras.length,
                    malla: malla.length,
                    materiales: materiales.length,
                    orgullo: orgulloItems.length,
                    transparencia: documentosTransparencia.length,
                    tickets: tickets.length,
                  }}
                  onForzarSyncTotalSupabase={async () => {
                    await sincronizarPortalConfigSupabase({
                      logo_url: logoUrl,
                      hero_bg_url: heroBgUrl,
                      hero_blur: heroBlur,
                      hero_overlay_opacity: heroOverlayOpacity,
                      hero_overlay_color: heroOverlayColor,
                      carreras_data: carreras,
                      noticias_data: noticias,
                      storage_data: imagenesStorage,
                      docentes_data: docentes,
                      resenas_docentes: resenasDocentes,
                      materiales_data: materiales,
                      orgullo_data: orgulloItems,
                      transparencia_data: documentosTransparencia,
                      calendario_data: calendarioConfig,
                      asistente_ia_data: asistenteConfig,
                      accesibilidad_data: accesibilidadConfig,
                    });
                    lanzarToast("🚀 Sincronización integral de todas las entidades completada en Supabase.");
                  }}
                  onExportarBackupJson={() => {
                    const backupObj = {
                      fecha_backup: new Date().toISOString(),
                      institucion: "Universidad Nacional Mayor de San Marcos - Campus Digital",
                      areasAcademicas,
                      facultades,
                      carreras,
                      malla,
                      noticias,
                      docentes,
                      resenasDocentes,
                      materiales,
                      orgulloItems,
                      documentosTransparencia,
                      calendarioConfig,
                      asistenteConfig,
                      accesibilidadConfig,
                    };
                    const blob = new Blob([JSON.stringify(backupObj, null, 2)], { type: "application/json" });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = `Backup_Portal_FCM_UNMSM_${new Date().toISOString().split("T")[0]}.json`;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);
                    lanzarToast("📥 Snapshot JSON completo del Portal FCM descargado.");
                  }}
                />
              )}

              {tabAdmin === "noticias" && (
                <AdminNoticiasTab
                  noticias={noticias}
                  setNoticias={setNoticias}
                  formNoticia={formNoticia}
                  setFormNoticia={setFormNoticia}
                  handleGuardarNoticia={handleGuardarNoticia}
                  inputImagenNoticiaRef={inputImagenNoticiaRef}
                  handleSubirImagenPortadaNoticia={handleSubirImagenPortadaNoticia}
                  inputFondoNoticiaRef={inputFondoNoticiaRef}
                  handleSubirFondoNoticiaStorage={handleSubirFondoNoticiaStorage}
                  textareaNoticiaRef={textareaNoticiaRef}
                  insertarFormatoNoticia={insertarFormatoNoticia}
                  handleToggleCarruselPrincipal={handleToggleCarruselPrincipal}
                  abrirNoticiaDetalle={abrirNoticiaDetalle}
                  sincronizarPortalConfigSupabase={sincronizarPortalConfigSupabase}
                  lanzarToast={lanzarToast}
                  heroConfigAcademico={heroConfigAcademico}
                  onGuardarHeroAcademico={handleGuardarHeroAcademico}
                />
              )}

              {tabAdmin === "docentes_cms" && (
                <AdminDocentesTab
                  areasAcademicas={areasAcademicas}
                  facultades={facultades}
                  carreras={carreras}
                  docentes={docentes}
                  formDocente={formDocente}
                  setFormDocente={setFormDocente}
                  handleGuardarDocente={handleGuardarDocente}
                  inputFotoDocenteRef={inputFotoDocenteRef}
                  subiendoFotoDocente={subiendoFotoDocente}
                  handleSubirFotoDocenteStorage={handleSubirFotoDocenteStorage}
                  adminFiltroCarreraDocentes={adminFiltroCarreraDocentes}
                  setAdminFiltroCarreraDocentes={setAdminFiltroCarreraDocentes}
                  handleEditarDocenteEnAdmin={handleEditarDocenteEnAdmin}
                  handleEliminarDocenteEnAdmin={handleEliminarDocenteEnAdmin}
                />
              )}

              {tabAdmin === "storage" && (
                <AdminStorageTab
                  noticias={noticias}
                  categoriaNuevaImagen={categoriaNuevaImagen}
                  setCategoriaNuevaImagen={setCategoriaNuevaImagen}
                  fileInputRef={fileInputRef}
                  subiendoStorage={subiendoStorage}
                  handleSubirArchivoStorage={handleSubirArchivoStorage}
                  imagenesStorage={imagenesStorage}
                  urlCopiadaId={urlCopiadaId}
                  setUrlCopiadaId={setUrlCopiadaId}
                  lanzarToast={lanzarToast}
                  handleUsarComoFondoHero={handleUsarComoFondoHero}
                  handleUsarComoLogo={handleUsarComoLogo}
                  heroBgInputUrl={heroBgInputUrl}
                  setHeroBgInputUrl={setHeroBgInputUrl}
                  heroBgUrl={heroBgUrl}
                  heroBlur={heroBlur}
                  setHeroBlur={setHeroBlur}
                  heroOverlayOpacity={heroOverlayOpacity}
                  setHeroOverlayOpacity={setHeroOverlayOpacity}
                  heroOverlayColor={heroOverlayColor}
                  setHeroOverlayColor={setHeroOverlayColor}
                  disenoPortadaActivo={disenoPortadaActivo}
                  heroConfigBento={heroConfigBento}
                  heroConfigHarvard={heroConfigHarvard}
                  heroConfigAcademico={heroConfigAcademico}
                  onGuardarHeroBento={handleGuardarHeroBento}
                  onGuardarHeroHarvard={handleGuardarHeroHarvard}
                  onGuardarHeroAcademico={handleGuardarHeroAcademico}
                />
              )}

              {tabAdmin === "moderacion" && (
                <AdminRepositorioTab
                  resenasDocentes={resenasDocentes}
                  docentes={docentes}
                  materialesPendientes={materialesPendientes}
                  materialesAprobados={materialesAprobados}
                  malla={malla}
                  carreras={carreras}
                  handleCambiarEstadoResenaAdmin={handleCambiarEstadoResenaAdmin}
                  handleEliminarResenaDocenteAdmin={handleEliminarResenaDocenteAdmin}
                  handleAprobarMaterialAdmin={handleAprobarMaterialAdmin}
                  handleEliminarMaterialAdmin={handleEliminarMaterialAdmin}
                />
              )}

              {tabAdmin === "transparencia" && (
                <AdminTransparenciaTab
                  documentosTransparencia={documentosTransparencia}
                  setDocumentosTransparencia={setDocumentosTransparencia}
                  formTransparencia={formTransparencia}
                  setFormTransparencia={setFormTransparencia}
                  editandoTransparenciaId={editandoTransparenciaId}
                  setEditandoTransparenciaId={setEditandoTransparenciaId}
                  modalTransparenciaFormAbierto={modalTransparenciaFormAbierto}
                  setModalTransparenciaFormAbierto={setModalTransparenciaFormAbierto}
                  imagenesStorage={imagenesStorage}
                  sincronizarPortalConfigSupabase={sincronizarPortalConfigSupabase}
                  lanzarToast={lanzarToast}
                />
              )}

              {tabAdmin === "orgullo" && (
                <AdminOrgulloTab
                  orgulloItems={orgulloItems}
                  setOrgulloItems={setOrgulloItems}
                  formOrgullo={formOrgullo}
                  setFormOrgullo={setFormOrgullo}
                  editandoOrgulloId={editandoOrgulloId}
                  setEditandoOrgulloId={setEditandoOrgulloId}
                  modalOrgulloFormAbierto={modalOrgulloFormAbierto}
                  setModalOrgulloFormAbierto={setModalOrgulloFormAbierto}
                  subiendoFotoOrgullo={subiendoFotoOrgullo}
                  setSubiendoFotoOrgullo={setSubiendoFotoOrgullo}
                  imagenesStorage={imagenesStorage}
                  sincronizarPortalConfigSupabase={sincronizarPortalConfigSupabase}
                  subirArchivoASupabaseStorage={subirArchivoASupabaseStorage}
                  lanzarToast={lanzarToast}
                />
              )}

              {tabAdmin === "soporte" && (
                <AdminTicketsTab
                  tickets={tickets}
                  onCambiarEstadoTicket={handleCambiarEstadoTicket}
                  onEliminarTicket={handleEliminarTicket}
                />
              )}
            </div>
          )}
        </main>
      )}

      {/* MODALES GLOBALES MODULARIZADOS (PILAR 3) */}
      <SubirMaterialModal
        abierto={modalSubirAbierto}
        onCerrar={() => setModalSubirAbierto(false)}
        exitoSubidaModal={exitoSubidaModal}
        formSubidaAnon={formSubidaAnon}
        setFormSubidaAnon={setFormSubidaAnon}
        carreras={carreras}
        docentes={docentes}
        cursosDependientesSubida={cursosDependientesSubida}
        handleCambiarCarreraSubida={handleCambiarCarreraSubida}
        handleCambiarCicloSubida={handleCambiarCicloSubida}
        handleSubidaRepositorioAnonima={handleSubidaRepositorioAnonima}
      />

      <OrgulloModal
        modalDetalleOrgullo={modalDetalleOrgullo}
        onCerrarOrgullo={() => setModalDetalleOrgullo(null)}
        servicioModalInfo={servicioModalInfo}
        onCerrarServicio={() => setServicioModalInfo(null)}
      />

      <AdminHeroTab
        noticias={noticias}
        isModal={true}
        modalHeroFondoAbierto={modalHeroFondoAbierto}
        setModalHeroFondoAbierto={setModalHeroFondoAbierto}
        heroBgInputUrl={heroBgInputUrl}
        setHeroBgInputUrl={setHeroBgInputUrl}
        heroBgUrl={heroBgUrl}
        heroBlur={heroBlur}
        setHeroBlur={setHeroBlur}
        heroOverlayOpacity={heroOverlayOpacity}
        setHeroOverlayOpacity={setHeroOverlayOpacity}
        heroOverlayColor={heroOverlayColor}
        setHeroOverlayColor={setHeroOverlayColor}
        handleUsarComoFondoHero={handleUsarComoFondoHero}
        disenoPortadaActivo={disenoPortadaActivo}
        heroConfigBento={heroConfigBento}
        heroConfigHarvard={heroConfigHarvard}
        heroConfigAcademico={heroConfigAcademico}
        onGuardarHeroBento={handleGuardarHeroBento}
        onGuardarHeroHarvard={handleGuardarHeroHarvard}
        onGuardarHeroAcademico={handleGuardarHeroAcademico}
      />

      <DocenteModal
        docenteModalActivo={docenteModalActivo}
        onCerrar={() => setDocenteModalActivo(null)}
        carreras={carreras}
        obtenerEstadisticasDocente={obtenerEstadisticasDocente}
        hoverEstrellaDocente={hoverEstrellaDocente}
        setHoverEstrellaDocente={setHoverEstrellaDocente}
        formResenaDocente={formResenaDocente}
        setFormResenaDocente={setFormResenaDocente}
        errorResenaDocente={errorResenaDocente}
        exitoResenaDocente={exitoResenaDocente}
        handleEnviarResenaDocente={handleEnviarResenaDocente}
      />

      {/* WIDGET DE ACCESIBILIDAD INCLUSIVA WCAG 2.1 (4B) Y ASISTENTE VIRTUAL IA FCM (1B) */}
      {!modoAvance1 && (
        <>
          <AccesibilidadWidget config={accesibilidadConfig} />
          <AsistenteVirtualIA
            config={asistenteConfig}
            calendario={calendarioConfig}
            carreras={carreras}
            docentes={docentes}
            malla={malla}
            onExplorarCarrera={navegarACarrera}
          />
        </>
      )}

      {/* COMPONENTE GLOBAL <Footer /> */}
      <Footer
        logoUrl={logoUrl}
        onOpenAdmin={() => navegar("/admin")}
        disenoActivo={disenoPortadaActivo}
      />
    </div>
  );
}
