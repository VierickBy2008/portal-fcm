"use client";

import React from "react";
import {
  ArrowLeft,
  Building2,
  Calendar,
  Edit3,
  ExternalLink,
  Globe,
  MapPin,
  Newspaper,
  Share2,
  Star,
  Tag,
  Users,
} from "lucide-react";
import type { Noticia } from "@/app/types/portal";
import { formatearFechaEspanol, renderizarContenidoNoticia } from "@/app/utils/portalFormatters";
import {
  sanitizarUrlHttpExterna,
  sanitizarUrlImagenSegura,
} from "@/app/utils/securitySanitizer";
import { useI18n } from "@/app/i18n/I18nProvider";
import { useDynamicTranslations } from "@/app/i18n/useDynamicTranslation";

const EVENTO_RX =
  /\b(evento|convocatoria|congreso|seminario|taller|simposio|hackathon|hackaton|webinar|beca|pasant[ií]a|concurso|charla|curso|diplomado|inscripci[oó]n|feria|coloquio|foro|jornada|webinario)\b/i;

const COMUNICADO_RX = /\bcomunicado|resoluci[oó]n|decreto|pronabec\b/i;

function esUrlExternaSegura(url?: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function obtenerDominioLegible(url?: string): string {
  if (!url) return "";
  try {
    return new URL(url).hostname.replace(/^www\./i, "");
  } catch {
    return "";
  }
}

function clasificarDetalleNoticia(noticia: Noticia): {
  esEvento: boolean;
  esComunicado: boolean;
  esConvocatoria: boolean;
} {
  const cat = noticia.categoria || "";
  const tit = noticia.titulo || "";
  const mod = (noticia.modalidad || "").trim().toLowerCase();
  const esModInformativa = !mod || mod === "informativo" || mod === "presencial / informativo";
  const matchEventoCat = EVENTO_RX.test(cat);
  const matchEventoTit = EVENTO_RX.test(tit);
  const esConvocatoria = /\b(convocatoria|beca|pasant[ií]a|concurso)\b/i.test(`${cat} ${tit}`);
  const esComunicado = COMUNICADO_RX.test(`${cat} ${tit}`);

  if (noticia.auto_publicado) {
    const esEventoAuto =
      (matchEventoCat || (matchEventoTit && /\b(inscrib|inscripci|postul|reg[ií]strat|participa)\b/i.test(noticia.contenido || ""))) &&
      (Boolean(noticia.fecha_evento) || !esModInformativa);
    return { esEvento: esEventoAuto, esComunicado, esConvocatoria };
  }

  const esEventoManual =
    matchEventoCat ||
    (matchEventoTit && !esComunicado) ||
    (Boolean(noticia.fecha_evento) && !esModInformativa);

  return { esEvento: esEventoManual, esComunicado, esConvocatoria };
}

interface DetalleNoticiaModalProps {
  noticiaActiva: Noticia;
  noticias: Noticia[];
  adminAutenticado: boolean;
  onVolverPortal: () => void;
  onEditarEnCms: (noticia: Noticia) => void;
  onCompartirNoticia: (noticia: Noticia) => void;
  abrirNoticiaDetalle: (id: string) => void;
}

export function DetalleNoticiaModal({
  noticiaActiva,
  noticias,
  adminAutenticado,
  onVolverPortal,
  onEditarEnCms,
  onCompartirNoticia,
  abrirNoticiaDetalle,
}: DetalleNoticiaModalProps) {
  const { t, intlLocale } = useI18n();
  const relacionadas = noticias.filter((n) => n.id !== noticiaActiva.id).slice(0, 3);
  const lineasContenido = (noticiaActiva.contenido || "")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length >= 2 && l !== "---" && l !== "***")
    .slice(0, 24);
  const { getText } = useDynamicTranslations([
    noticiaActiva.titulo,
    noticiaActiva.resumen,
    noticiaActiva.categoria,
    noticiaActiva.modalidad,
    noticiaActiva.dirigido_a,
    ...relacionadas.flatMap((r) => [r.titulo, r.categoria]),
  ]);
  const { getText: getBodyText } = useDynamicTranslations(lineasContenido);
  const contenidoTraducido = (noticiaActiva.contenido || "")
    .split(/\r?\n/)
    .map((l) => {
      const trimmed = l.trim();
      if (trimmed.length < 2 || trimmed === "---" || trimmed === "***") return l;
      return getBodyText(trimmed);
    })
    .join("\n");
  const { esEvento, esComunicado, esConvocatoria } = clasificarDetalleNoticia(noticiaActiva);
  const enlaceInscripcionSeguro = sanitizarUrlHttpExterna(noticiaActiva.enlace_inscripcion) || "";
  const tieneEnlaceSeguro = Boolean(enlaceInscripcionSeguro);
  const dominioFuente = tieneEnlaceSeguro
    ? obtenerDominioLegible(enlaceInscripcionSeguro)
    : "";
  const imagenNoticiaSegura = sanitizarUrlImagenSegura(noticiaActiva.imagen_url);
  const mostrarSidebar = Boolean(
    esEvento
      ? noticiaActiva.fecha_evento ||
          noticiaActiva.lugar ||
          noticiaActiva.modalidad ||
          noticiaActiva.dirigido_a ||
          tieneEnlaceSeguro
      : noticiaActiva.lugar ||
          noticiaActiva.fecha_publicacion ||
          noticiaActiva.categoria ||
          tieneEnlaceSeguro
  );

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 space-y-10 view-transition-gpu">
      {/* Barra superior de navegación y compartir */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-3 rounded-2xl shadow-xs print:hidden">
        <button
          type="button"
          onClick={onVolverPortal}
          className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-[#002855] dark:hover:bg-blue-600 hover:text-white text-slate-800 dark:text-slate-100 text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer gpu-btn"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t("common.backHome")}</span>
        </button>

        <div className="flex items-center gap-2">
          {adminAutenticado && (
            <button
              type="button"
              onClick={() => onEditarEnCms(noticiaActiva)}
              className="px-3.5 py-2 rounded-xl bg-blue-50 dark:bg-slate-800 hover:bg-blue-100 dark:hover:bg-slate-700 text-[#002855] dark:text-blue-300 border border-blue-200 dark:border-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer gpu-btn"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Editar en CMS</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onCompartirNoticia(noticiaActiva)}
            className="px-4 py-2 rounded-xl bg-[#002855] hover:bg-blue-900 text-white text-xs font-bold flex items-center gap-2 shadow-xs cursor-pointer gpu-btn"
          >
            <Share2 className="w-3.5 h-3.5 text-red-400" />
            <span>Compartir Noticia</span>
          </button>
        </div>
      </div>

      {/* Contenedor Principal del Artículo */}
      <article className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="relative bg-slate-950 flex items-center justify-center overflow-hidden min-h-[260px] max-h-[540px]">
          <img
            src={imagenNoticiaSegura}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-25 blur-xl scale-110 pointer-events-none"
          />
          <img
            src={imagenNoticiaSegura}
            alt={noticiaActiva.titulo}
            className="relative z-10 w-full max-h-[520px] object-contain"
          />
        </div>

        <div className="p-6 sm:p-10">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="space-y-3 border-b border-slate-200 dark:border-slate-800 pb-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-lg text-xs font-bold bg-[#002855] text-white">
                  {getText(noticiaActiva.categoria)}
                </span>
                {noticiaActiva.destacado && (
                  <span className="px-3 py-1 rounded-lg text-xs font-bold bg-red-700 text-white flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-white" /> {t("common.featured")}
                  </span>
                )}
                <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold flex items-center gap-1.5 ml-auto">
                  <Calendar className="w-4 h-4 text-red-700" />
                  {formatearFechaEspanol(noticiaActiva.fecha_publicacion, intlLocale)}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-bold text-[#002855] dark:text-white leading-tight">
                {getText(noticiaActiva.titulo)}
              </h1>

              {noticiaActiva.resumen && (
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                  {getText(noticiaActiva.resumen)}
                </p>
              )}
            </div>

            {/* Layout con Ficha Adaptativa (Evento vs Noticia) + Cuerpo del Artículo */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div
                className={
                  mostrarSidebar
                    ? "lg:col-span-8"
                    : "lg:col-span-12 max-w-3xl mx-auto w-full"
                }
              >
                {renderizarContenidoNoticia(contenidoTraducido)}
              </div>

              {mostrarSidebar && esEvento && (
                <aside className="lg:col-span-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border-2 border-red-700/15 dark:border-red-900/40 p-5 space-y-4">
                  <div className="border-b border-slate-200 dark:border-slate-800 pb-2.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-red-700 dark:text-red-400">
                      {t("noticias.officialCardTitle")}
                    </span>
                    <h3 className="text-sm font-bold text-[#002855] dark:text-white">{t("noticias.keyData")}</h3>
                  </div>

                  <div className="space-y-3 text-xs">
                    {noticiaActiva.fecha_evento && (
                      <div className="flex items-start gap-2.5">
                        <Calendar className="w-4 h-4 text-red-700 dark:text-red-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold text-slate-500 dark:text-slate-400 uppercase text-[10px]">
                            Fecha / Cronograma
                          </p>
                          <p className="font-bold text-slate-900 dark:text-white">
                            {noticiaActiva.fecha_evento}
                          </p>
                        </div>
                      </div>
                    )}
                    {noticiaActiva.lugar && (
                      <div className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-red-700 dark:text-red-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold text-slate-500 dark:text-slate-400 uppercase text-[10px]">
                            {t("noticias.venue")}
                          </p>
                          <p className="font-bold text-slate-900 dark:text-white">
                            {noticiaActiva.lugar}
                          </p>
                        </div>
                      </div>
                    )}
                    {noticiaActiva.modalidad && (
                      <div className="flex items-start gap-2.5">
                        <Globe className="w-4 h-4 text-red-700 dark:text-red-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold text-slate-500 dark:text-slate-400 uppercase text-[10px]">
                            {t("noticias.modality")}
                          </p>
                          <p className="font-bold text-slate-900 dark:text-white">
                            {getText(noticiaActiva.modalidad)}
                          </p>
                        </div>
                      </div>
                    )}
                    {noticiaActiva.dirigido_a && (
                      <div className="flex items-start gap-2.5">
                        <Users className="w-4 h-4 text-red-700 dark:text-red-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold text-slate-500 dark:text-slate-400 uppercase text-[10px]">
                            {t("noticias.audience")}
                          </p>
                          <p className="font-bold text-slate-900 dark:text-white">
                            {getText(noticiaActiva.dirigido_a)}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {tieneEnlaceSeguro && (
                    <a
                      href={enlaceInscripcionSeguro}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-4 rounded-xl bg-red-700 hover:bg-red-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-colors gpu-btn"
                    >
                      <span>{t("noticias.registerOrRules")}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </aside>
              )}

              {mostrarSidebar && !esEvento && (
                <aside className="lg:col-span-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border-2 border-[#002855]/15 dark:border-slate-800 p-5 space-y-4">
                  <div className="border-b border-slate-200 dark:border-slate-800 pb-2.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#002855] dark:text-blue-400">
                      {t("noticias.newsCardTitle")}
                    </span>
                    <h3 className="text-sm font-bold text-[#002855] dark:text-white">
                      {t("noticias.keyData")}
                    </h3>
                  </div>

                  <div className="space-y-3 text-xs">
                    {noticiaActiva.lugar && (
                      <div className="flex items-start gap-2.5">
                        <Building2 className="w-4 h-4 text-[#002855] dark:text-blue-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold text-slate-500 dark:text-slate-400 uppercase text-[10px]">
                            Institución
                          </p>
                          <p className="font-bold text-slate-900 dark:text-white">
                            {noticiaActiva.lugar}
                          </p>
                        </div>
                      </div>
                    )}
                    {noticiaActiva.fecha_publicacion && (
                      <div className="flex items-start gap-2.5">
                        <Calendar className="w-4 h-4 text-[#002855] dark:text-blue-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold text-slate-500 dark:text-slate-400 uppercase text-[10px]">
                            Publicado
                          </p>
                          <p className="font-bold text-slate-900 dark:text-white">
                            {formatearFechaEspanol(noticiaActiva.fecha_publicacion, intlLocale)}
                          </p>
                        </div>
                      </div>
                    )}
                    {noticiaActiva.categoria && (
                      <div className="flex items-start gap-2.5">
                        <Tag className="w-4 h-4 text-[#002855] dark:text-blue-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold text-slate-500 dark:text-slate-400 uppercase text-[10px]">
                            Categoría
                          </p>
                          <p className="font-bold text-slate-900 dark:text-white">
                            {noticiaActiva.categoria}
                          </p>
                        </div>
                      </div>
                    )}
                    {noticiaActiva.dirigido_a && (
                      <div className="flex items-start gap-2.5">
                        <Users className="w-4 h-4 text-[#002855] dark:text-blue-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold text-slate-500 dark:text-slate-400 uppercase text-[10px]">
                            Dirigido a
                          </p>
                          <p className="font-bold text-slate-900 dark:text-white">
                            {noticiaActiva.dirigido_a}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {tieneEnlaceSeguro && (
                    <div className="space-y-1.5 pt-1">
                      <a
                        href={enlaceInscripcionSeguro}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 px-4 rounded-xl bg-[#002855] hover:bg-blue-900 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-colors gpu-btn"
                      >
                        <Newspaper className="w-3.5 h-3.5" />
                        <span>{t("noticias.readOriginalSource")}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      {dominioFuente && (
                        <p className="text-[10px] text-center text-slate-500 dark:text-slate-400 font-medium truncate">
                          Fuente externa: {dominioFuente}
                        </p>
                      )}
                    </div>
                  )}
                </aside>
              )}
            </div>
          </div>
        </div>
      </article>

      {/* Otras noticias relacionadas */}
      {noticias.filter((n) => n.id !== noticiaActiva.id).length > 0 && (
        <section className="space-y-4 print:hidden">
          <div className="flex items-center justify-between border-b-2 border-blue-900 pb-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-[#002855] dark:text-white">
              Otras Noticias y Comunicados
            </h2>
            <button
              type="button"
              onClick={onVolverPortal}
              className="text-xs font-bold text-red-700 dark:text-red-400 hover:underline cursor-pointer"
            >
              Ver todas en el Inicio →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {noticias
              .filter((n) => n.id !== noticiaActiva.id)
              .slice(0, 3)
              .map((rel) => (
                <div
                  key={rel.id}
                  onClick={() => abrirNoticiaDetalle(rel.id)}
                  className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-red-600 dark:hover:border-red-500 overflow-hidden shadow-xs hover:shadow-xl cursor-pointer flex flex-col justify-between gpu-card"
                >
                  <div>
                    <div className="h-36 bg-slate-900 overflow-hidden">
                      <img
                        src={sanitizarUrlImagenSegura(rel.imagen_url)}
                        alt={rel.titulo}
                        className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4 space-y-1.5">
                      <span className="text-[10px] font-bold uppercase text-red-700 dark:text-red-400">
                        {getText(rel.categoria)}
                      </span>
                      <h3 className="text-xs sm:text-sm font-bold text-[#002855] dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 line-clamp-2">
                        {getText(rel.titulo)}
                      </h3>
                    </div>
                  </div>
                  <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] font-bold text-[#002855] dark:text-blue-300">
                    <span className="text-slate-500 dark:text-slate-400">
                      {rel.fecha_publicacion}
                    </span>
                    <span>Leer →</span>
                  </div>
                </div>
              ))}
          </div>
        </section>
      )}
    </main>
  );
}
