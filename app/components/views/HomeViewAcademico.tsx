"use client";

import React, { useRef } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  Edit3,
  FileText,
  FolderOpen,
  GraduationCap,
  Layers,
  Newspaper,
  Search,
  Sliders,
  Sparkles,
  Star,
  Trophy,
  Users,
} from "lucide-react";
import type { HomeViewProps } from "@/app/components/views/HomeView";
import { TEMA_CARRERA } from "@/app/data/portalInitialData";
import { HERO_CONFIG_ACADEMICO_INICIAL } from "@/app/data/portalExtrasData";
import { formatearFechaEspanol } from "@/app/utils/portalFormatters";
import { OptimizedImage } from "@/app/components/ui/OptimizedImage";
import { OfertaAcademicaExplorer } from "@/app/components/views/OfertaAcademicaExplorer";
import { PlanaDocenteExplorer } from "@/app/components/views/PlanaDocenteExplorer";
import {
  BentoSkeleton,
  DocentesSkeleton,
  HeroSkeleton,
} from "@/app/components/ui/SkeletonLoaders";

export function HomeViewAcademico({
  cargandoConfig,
  heroConfigAcademico,
  slideActivoHero,
  totalSlidesHero,
  setPausarSliderHero,
  anteriorSlideHero,
  siguienteSlideHero,
  cambiarSlideHero,
  heroBgUrl,
  heroDefaultBgUrl,
  adminAutenticado,
  setModalHeroFondoAbierto,
  busquedaGlobal,
  setBusquedaGlobal,
  resultadosBusquedaHero,
  areasAcademicas,
  facultades,
  carreras,
  malla,
  noticias,
  noticiasDestacadas,
  orgulloItems,
  docentes,
  busquedaDocentes,
  setBusquedaDocentes,
  navegar,
  navegarACarrera,
  handleDescargarTripticoPorCarrera,
  abrirNoticiaDetalle,
  setModalDetalleOrgullo,
  setTabAdmin,
  modoAvance1,
}: HomeViewProps) {
  const touchStartXRef = useRef<number | null>(null);

  const bgUrlAcad =
    heroConfigAcademico?.hero_bg_url ||
    HERO_CONFIG_ACADEMICO_INICIAL.hero_bg_url ||
    heroBgUrl ||
    heroDefaultBgUrl;
  const blurAcad =
    heroConfigAcademico?.hero_blur ?? HERO_CONFIG_ACADEMICO_INICIAL.hero_blur;
  const overlayColorAcad =
    heroConfigAcademico?.hero_overlay_color ||
    HERO_CONFIG_ACADEMICO_INICIAL.hero_overlay_color ||
    "#001833";
  const overlayOpacityAcad =
    heroConfigAcademico?.hero_overlay_opacity ??
    HERO_CONFIG_ACADEMICO_INICIAL.hero_overlay_opacity;
  const colorAcentoAcad =
    heroConfigAcademico?.color_acento_principal ||
    HERO_CONFIG_ACADEMICO_INICIAL.color_acento_principal ||
    "#8B1515";
  const etiquetaAcad =
    heroConfigAcademico?.etiqueta_campus ||
    HERO_CONFIG_ACADEMICO_INICIAL.etiqueta_campus;
  const tituloAcad =
    heroConfigAcademico?.titulo_principal ||
    HERO_CONFIG_ACADEMICO_INICIAL.titulo_principal;
  const descripcionAcad =
    heroConfigAcademico?.descripcion_campus ||
    HERO_CONFIG_ACADEMICO_INICIAL.descripcion_campus;

  // Separación editorial elegante (upright + cursiva, sin dejar conectores sueltos como "y")
  const dividirTituloEditorial = (texto: string): [string, string] => {
    const limpio = texto.trim();
    const conectores = new Set(["y", "e", "o", "de", "del", "en", "a", "con", "por", "para", "la", "el", "los", "las"]);
    if (limpio.includes("—")) {
      const [antes, despues] = limpio.split("—", 2);
      const resto = (despues || "").trim();
      const palabrasResto = resto.split(/\s+/).filter(Boolean);
      const idxY = palabrasResto.findIndex(
        (w, i) => i >= 1 && i <= palabrasResto.length - 2 && (w.toLowerCase() === "y" || w.toLowerCase() === "e")
      );
      if (idxY !== -1) {
        return [
          `${antes.trim()} — ${palabrasResto.slice(0, idxY).join(" ")}`,
          palabrasResto.slice(idxY).join(" "),
        ];
      }
      if (palabrasResto.length >= 4) {
        let corte = Math.max(2, palabrasResto.length - 3);
        while (corte > 1 && conectores.has(palabrasResto[corte - 1].toLowerCase())) {
          corte -= 1;
        }
        return [
          `${antes.trim()} — ${palabrasResto.slice(0, corte).join(" ")}`,
          palabrasResto.slice(corte).join(" "),
        ];
      }
      return [antes.trim(), resto];
    }
    const palabras = limpio.split(/\s+/).filter(Boolean);
    if (palabras.length >= 4) {
      let corte = Math.max(2, palabras.length - 3);
      while (corte > 1 && conectores.has(palabras[corte - 1].toLowerCase())) {
        corte -= 1;
      }
      return [palabras.slice(0, corte).join(" "), palabras.slice(corte).join(" ")];
    }
    return [limpio, ""];
  };

  const [tituloPrincipalRecto, tituloPrincipalCursiva] = dividirTituloEditorial(tituloAcad);

  if (cargandoConfig && carreras.length === 0) {
    return (
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-10 sm:space-y-14 overflow-x-hidden">
        <HeroSkeleton />
        <BentoSkeleton />
        <DocentesSkeleton />
      </main>
    );
  }

  return (
    <main className="flex-1 w-full overflow-x-hidden view-transition-gpu bg-slate-50 dark:bg-[#070b14]">
      {/* 1. HERO CAMPUS ACADÉMICO MODERNO FULL-WIDTH CON PALETA INSTITUCIONAL SAN MARCOS */}
      <section
        onMouseEnter={() => setPausarSliderHero(true)}
        onMouseLeave={() => setPausarSliderHero(false)}
        onTouchStart={(e) => {
          touchStartXRef.current = e.touches[0].clientX;
          setPausarSliderHero(true);
        }}
        onTouchEnd={(e) => {
          if (touchStartXRef.current !== null) {
            const diffX = e.changedTouches[0].clientX - touchStartXRef.current;
            if (diffX > 50) {
              anteriorSlideHero();
            } else if (diffX < -50) {
              siguienteSlideHero();
            }
            touchStartXRef.current = null;
          }
          setPausarSliderHero(false);
        }}
        style={{
          backgroundColor:
            slideActivoHero === 0
              ? overlayColorAcad
              : noticiasDestacadas[slideActivoHero - 1]?.color_fondo || "#4d0713",
          borderBottomColor: colorAcentoAcad,
        }}
        className="group relative w-full text-white border-b-4 shadow-2xl overflow-hidden transition-colors duration-700 ease-in-out"
      >
        {/* Flechas laterales minimalistas sin contorno circular */}
        {totalSlidesHero > 1 && (
          <>
            <button
              type="button"
              onClick={anteriorSlideHero}
              className="absolute left-3 sm:left-5 lg:left-7 top-1/2 -translate-y-1/2 z-30 p-2 text-white/50 hover:text-white transition-all duration-300 opacity-30 md:opacity-45 group-hover:opacity-80 hover:!opacity-100 hover:-translate-x-1 active:scale-95 cursor-pointer bg-transparent border-0 shadow-none focus:outline-none focus-visible:ring-1 focus-visible:ring-white/50 rounded-sm"
              aria-label="Diapositiva anterior"
            >
              <ChevronLeft
                className="w-7 h-7 sm:w-9 sm:h-9 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]"
                strokeWidth={1.15}
              />
            </button>
            <button
              type="button"
              onClick={siguienteSlideHero}
              className="absolute right-3 sm:right-5 lg:right-7 top-1/2 -translate-y-1/2 z-30 p-2 text-white/50 hover:text-white transition-all duration-300 opacity-30 md:opacity-45 group-hover:opacity-80 hover:!opacity-100 hover:translate-x-1 active:scale-95 cursor-pointer bg-transparent border-0 shadow-none focus:outline-none focus-visible:ring-1 focus-visible:ring-white/50 rounded-sm"
              aria-label="Siguiente diapositiva"
            >
              <ChevronRight
                className="w-7 h-7 sm:w-9 sm:h-9 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]"
                strokeWidth={1.15}
              />
            </button>
          </>
        )}

        {/* Pista deslizante GPU */}
        <div
          className="flex w-full transition-transform duration-700 ease-in-out will-change-transform"
          style={{ transform: `translateX(-${slideActivoHero * 100}%)` }}
        >
          {/* SLIDE 0: CAMPUS ACADÉMICO MODERNO — COMPOSICIÓN EDITORIAL IZQUIERDA */}
          <div className="w-full shrink-0 relative min-h-[520px] sm:min-h-[580px] flex flex-col justify-center px-10 sm:px-16 lg:px-20 py-14 sm:py-16 overflow-hidden">
            <img
              src={bgUrlAcad}
              alt="Campus Académico UNMSM"
              onError={(e) => {
                const target = e.currentTarget;
                if (target.src !== heroDefaultBgUrl) {
                  target.src = heroDefaultBgUrl;
                }
              }}
              className="absolute inset-0 w-full h-full object-cover pointer-events-none transition-all duration-500"
              style={{ filter: `blur(${blurAcad}px)` }}
            />
            <div
              className="absolute inset-0 pointer-events-none transition-all duration-300"
              style={{
                backgroundColor: overlayColorAcad,
                opacity: Math.min(0.95, Math.max(0.2, overlayOpacityAcad / 100)),
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#000e22]/92 via-[#001d42]/74 to-[#1e0a12]/28 pointer-events-none" />

            {adminAutenticado && (
              <button
                type="button"
                onClick={() => setModalHeroFondoAbierto(true)}
                className="absolute top-4 right-4 z-20 px-3.5 py-2 rounded-xl bg-black/65 hover:bg-black/90 text-white text-xs font-bold border border-white/25 backdrop-blur-md shadow-xl flex items-center gap-2 cursor-pointer transition-all active:scale-95"
                title="Personalizar Textos, Métricas, Fondo y Colores del Hero Campus"
              >
                <Sliders className="w-4 h-4 text-amber-300" />
                <span>
                  Editar Hero Campus ({overlayOpacityAcad}% • {blurAcad}px)
                </span>
              </button>
            )}

            <div className="relative z-10 max-w-7xl mx-auto w-full">
              <div className="max-w-2xl flex flex-col items-start text-left space-y-5 sm:space-y-6">
                <div className="inline-flex items-center gap-3">
                  <span
                    className="w-8 h-px shrink-0"
                    style={{ backgroundColor: colorAcentoAcad === "#8B1515" ? "#f5c77e" : colorAcentoAcad }}
                    aria-hidden="true"
                  />
                  <span className="font-editorial-dna italic text-sm sm:text-base tracking-[0.06em] text-amber-200/95">
                    {etiquetaAcad}
                  </span>
                </div>

                <h1 className="font-editorial-dna text-[2.75rem] sm:text-[3.75rem] lg:text-[4.45rem] font-normal tracking-[-0.018em] text-white leading-[1.02] drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)] max-w-2xl">
                  <span>{tituloPrincipalRecto}</span>
                  {tituloPrincipalCursiva && (
                    <>
                      <br />
                      <em className="italic font-normal text-amber-50/95">
                        {tituloPrincipalCursiva}
                      </em>
                    </>
                  )}
                </h1>

                <p className="font-editorial-dna text-lg sm:text-[1.35rem] font-normal text-blue-50/88 max-w-xl leading-snug tracking-[0.005em]">
                  {descripcionAcad}
                </p>

                {/* Buscador Académico Alineado a la Izquierda */}
                <div className="relative max-w-xl w-full pt-1 text-left">
                  <div className="relative flex items-center shadow-2xl rounded-xl overflow-hidden border border-white/30 bg-white/95 backdrop-blur-sm focus-within:ring-2 focus-within:ring-amber-300/60 focus-within:bg-white transition-all">
                    <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[#002855] absolute left-4 pointer-events-none" strokeWidth={1.75} />
                    <input
                      type="text"
                      value={busquedaGlobal}
                      onChange={(e) => setBusquedaGlobal(e.target.value)}
                      placeholder="Buscar asignatura (ej. CS113, MAT312), sílabo, docente o material..."
                      className="w-full pl-11 sm:pl-12 pr-24 sm:pr-28 py-3 sm:py-3.5 bg-transparent text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm font-medium focus:outline-none"
                    />
                    {busquedaGlobal ? (
                      <button
                        type="button"
                        onClick={() => setBusquedaGlobal("")}
                        className="absolute right-2.5 text-xs font-bold text-white bg-[#8B1515] hover:bg-red-800 px-3 py-1.5 rounded-lg cursor-pointer transition-colors"
                      >
                        Limpiar
                      </button>
                    ) : (
                      <span className="hidden sm:inline-flex absolute right-3 px-2.5 py-1 rounded-md bg-slate-100/90 text-[#002855] font-mono text-[10px] font-semibold border border-slate-200">
                        2026-I / II
                      </span>
                    )}
                  </div>

                  {busquedaGlobal.trim() !== "" && (
                    <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-white text-slate-900 border-2 border-[#002855] shadow-2xl p-4 z-40 space-y-3 max-h-96 overflow-y-auto">
                      {resultadosBusquedaHero.cursos.length === 0 &&
                      resultadosBusquedaHero.materiales.length === 0 ? (
                        <p className="text-xs text-slate-500 text-center py-4">
                          No se encontraron registros académicos para &ldquo;{busquedaGlobal}&rdquo;.
                        </p>
                      ) : (
                        <div className="space-y-1.5">
                          {resultadosBusquedaHero.cursos.map((c) => (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => {
                                setBusquedaGlobal("");
                                navegarACarrera(c.carrera_id);
                              }}
                              className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 text-left transition-colors cursor-pointer"
                            >
                              <div>
                                <span className="font-mono text-xs font-bold text-red-700">
                                  [{c.codigo}]
                                </span>{" "}
                                <span className="text-xs font-bold text-slate-900">
                                  {c.nombre_curso}
                                </span>
                                <p className="text-[11px] text-slate-600">
                                  Ciclo {c.ciclo} • {c.creditos} créditos •{" "}
                                  {carreras.find((ca) => ca.id === c.carrera_id)?.nombre}
                                </p>
                              </div>
                              <ChevronRight className="w-4 h-4 text-[#002855]" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Accesos Rápidos Universitarios — Minimalistas a la Izquierda */}
                {!modoAvance1 && (
                  <div className="flex flex-wrap items-center justify-start gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => navegar("/repositorio")}
                      className="px-4 py-2 rounded-lg bg-[#002855]/80 hover:bg-[#002855] border border-white/20 text-xs font-medium tracking-wide text-white flex items-center gap-2 backdrop-blur-md transition-all cursor-pointer"
                    >
                      <FolderOpen className="w-3.5 h-3.5 text-amber-200" strokeWidth={1.6} />
                      <span>Repositorio Digital</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navegar("/docentes")}
                      className="px-4 py-2 rounded-lg bg-[#8B1515]/80 hover:bg-[#8B1515] border border-white/20 text-xs font-medium tracking-wide text-white flex items-center gap-2 backdrop-blur-md transition-all cursor-pointer"
                    >
                      <Users className="w-3.5 h-3.5 text-amber-200" strokeWidth={1.6} />
                      <span>Plana Catedrática ({docentes.length})</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navegar("/transparencia")}
                      className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-medium tracking-wide text-white flex items-center gap-2 backdrop-blur-md transition-all cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5 text-amber-100" strokeWidth={1.6} />
                      <span>Transparencia Universitaria</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* SLIDES SIGUIENTES (1..N): COMUNICADOS DESTACADOS */}
          {noticiasDestacadas.map((noticia) => {
            const [notRecto, notCursiva] = dividirTituloEditorial(noticia.titulo);
            return (
            <div
              key={noticia.id}
              className="w-full shrink-0 relative min-h-[520px] sm:min-h-[580px] flex items-center justify-center px-10 sm:px-16 lg:px-20 py-14 sm:py-16 overflow-hidden"
            >
              {noticia.fondo_imagen_url && (
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img
                    src={
                      noticia.fondo_imagen_url.startsWith("blob:")
                        ? "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80"
                        : noticia.fondo_imagen_url
                    }
                    alt=""
                    className="w-full h-full object-cover scale-105 transition-all duration-700"
                    style={{
                      filter: `blur(${noticia.fondo_blur ?? 4}px)`,
                    }}
                  />
                  <div
                    className="absolute inset-0 transition-all duration-700"
                    style={{
                      backgroundColor:
                        noticia.fondo_overlay_color || noticia.color_fondo || "#002855",
                      opacity: (noticia.fondo_overlay_opacity ?? 65) / 100,
                    }}
                  />
                </div>
              )}

              <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 items-center relative z-10">
                <div className="md:col-span-7 space-y-5 text-left">
                  <div className="inline-flex items-center gap-3">
                    <span
                      className="w-8 h-px shrink-0 bg-amber-300/85"
                      aria-hidden="true"
                    />
                    <span className="font-editorial-dna italic text-sm sm:text-base tracking-[0.06em] uppercase text-amber-200/95">
                      {noticia.categoria || "Comunicado Oficial"}
                    </span>
                  </div>

                  <h2 className="font-editorial-dna text-[2.4rem] sm:text-[3.3rem] lg:text-[3.95rem] font-normal tracking-[-0.018em] text-white leading-[1.03] drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)]">
                    <span>{notRecto}</span>
                    {notCursiva && (
                      <>
                        <br />
                        <em className="italic font-normal text-amber-50/95">
                          {notCursiva}
                        </em>
                      </>
                    )}
                  </h2>

                  <p className="font-editorial-dna text-lg sm:text-[1.3rem] font-normal text-blue-50/88 line-clamp-3 leading-snug max-w-xl">
                    {noticia.resumen}
                  </p>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => navegar("/noticias/[id]", { noticiaId: noticia.id })}
                      className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#8B1515] hover:bg-red-800 text-white font-extrabold text-xs sm:text-sm border border-white/25 transition-all shadow-lg cursor-pointer"
                    >
                      <span>Leer comunicado académico completo</span>
                      <ChevronRight className="w-4 h-4 text-amber-300" />
                    </button>
                  </div>
                </div>

                <div className="md:col-span-5 flex justify-center items-center">
                  <div className="relative w-full max-w-md aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/25 bg-slate-900">
                    <img
                      src={noticia.imagen_url}
                      alt={noticia.titulo}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                  </div>
                </div>
              </div>
            </div>
            );
          })}
        </div>

        {/* Indicadores inferiores minimalistas alineados a la izquierda */}
        <div className="max-w-7xl mx-auto px-10 sm:px-16 lg:px-20 pb-6 flex items-center justify-start gap-2.5 z-20 relative">
          <button
            type="button"
            onClick={() => cambiarSlideHero(0)}
            className={`cursor-pointer transition-all duration-300 ${
              slideActivoHero === 0
                ? "w-12 sm:w-16 h-[3px] rounded-full bg-amber-200 shadow-sm"
                : "w-6 sm:w-8 h-[2px] rounded-full bg-white/35 hover:bg-white/70"
            }`}
            aria-label="Ir al Slide Principal"
          />
          {noticiasDestacadas.map((item, idx) => {
            const indiceSlide = idx + 1;
            return (
              <button
                key={item.id || idx}
                type="button"
                onClick={() => cambiarSlideHero(indiceSlide)}
                className={`cursor-pointer transition-all duration-300 ${
                  slideActivoHero === indiceSlide
                    ? "w-12 sm:w-16 h-[3px] rounded-full bg-amber-200 shadow-sm"
                    : "w-6 sm:w-8 h-[2px] rounded-full bg-white/35 hover:bg-white/70"
                }`}
                aria-label={`Ir al comunicado ${idx + 1}`}
              />
            );
          })}
        </div>
      </section>

      {/* CONTENEDOR CENTRAL DEL CAMPUS ACADÉMICO MODERNO CON PALETA ORIGINAL SAN MARCOS */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12 sm:space-y-16">
        {/* 2. OFERTA ACADÉMICA JERÁRQUICA: ÁREA (A–E) -> FACULTAD (20) -> ESCUELA PROFESIONAL */}
        <OfertaAcademicaExplorer
          areasAcademicas={areasAcademicas}
          facultades={facultades}
          carreras={carreras}
          malla={malla}
          adminAutenticado={adminAutenticado}
          setTabAdmin={setTabAdmin}
          navegar={navegar}
          navegarACarrera={navegarACarrera}
          handleDescargarTripticoPorCarrera={handleDescargarTripticoPorCarrera}
        />

        {!modoAvance1 && (
        <>
        {/* 3. BOLETÍN Y GACETA UNIVERSITARIA ASIMÉTRICA (1 NOTICIA PRINCIPAL + 2 LATERALES ELEGIBLES) */}
        <section className="space-y-6 reveal-on-scroll">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 border-l-4 border-l-red-700 shadow-xs">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-red-700 dark:text-red-400">
                Boletín Académico e Institucional
              </span>
              <h2 className="text-2xl font-extrabold text-[#002855] dark:text-white flex items-center gap-2">
                <Newspaper className="w-6 h-6 text-red-700 dark:text-red-400" />
                Actualidad, Convocatorias y Resoluciones
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => navegar("/noticias")}
                className="px-4 py-2 rounded-xl bg-[#002855] hover:bg-blue-900 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Ver Hemeroteca Oficial ({noticias.length})</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              {adminAutenticado && (
                <button
                  type="button"
                  onClick={() => {
                    setTabAdmin("noticias");
                    navegar("/admin");
                  }}
                  className="px-3.5 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-600 text-amber-800 dark:text-amber-300 hover:text-white border border-amber-300 dark:border-amber-800 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Elegir / Gestionar Noticias</span>
                </button>
              )}
            </div>
          </div>

          {(() => {
            const limpiarTextoNoticia = (not: (typeof noticias)[number]) =>
              (not.resumen && not.resumen.trim()) ||
              not.contenido
                .replace(/^[#>*-\d.]+\s*/gm, "")
                .replace(/\*\*/g, "")
                .replace(/\n+/g, " ")
                .trim();

            const poolPrioridad = [
              ...noticias.filter((n) => n.destacado),
              ...noticias.filter((n) => !n.destacado),
            ];

            const noticiaPrincipal =
              (heroConfigAcademico?.noticia_principal_id
                ? noticias.find((n) => n.id === heroConfigAcademico.noticia_principal_id)
                : undefined) || poolPrioridad[0];

            const usadosIds = new Set<string>(noticiaPrincipal ? [noticiaPrincipal.id] : []);

            const noticiaSecundaria1 =
              (heroConfigAcademico?.noticia_secundaria_1_id
                ? noticias.find(
                    (n) =>
                      n.id === heroConfigAcademico.noticia_secundaria_1_id && !usadosIds.has(n.id)
                  )
                : undefined) || poolPrioridad.find((n) => !usadosIds.has(n.id));

            if (noticiaSecundaria1) usadosIds.add(noticiaSecundaria1.id);

            const noticiaSecundaria2 =
              (heroConfigAcademico?.noticia_secundaria_2_id
                ? noticias.find(
                    (n) =>
                      n.id === heroConfigAcademico.noticia_secundaria_2_id && !usadosIds.has(n.id)
                  )
                : undefined) || poolPrioridad.find((n) => !usadosIds.has(n.id));

            const noticiasSecundarias = [noticiaSecundaria1, noticiaSecundaria2].filter(
              (item): item is (typeof noticias)[number] => Boolean(item)
            );

            if (!noticiaPrincipal) return null;

            const resumenPrincipal = limpiarTextoNoticia(noticiaPrincipal);

            return (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* COLUMNA IZQUIERDA (OCUPA EL ESPACIO DE 2 NOTICIAS): NOTICIA PRINCIPAL HEROICA */}
                <article
                  onClick={() => abrirNoticiaDetalle(noticiaPrincipal.id)}
                  className="lg:col-span-7 group rounded-2xl border-2 border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 hover:!border-[#002855] dark:hover:!border-blue-400 hover:!shadow-[0_18px_36px_-10px_rgba(37,99,235,0.28)] shadow-sm overflow-hidden flex flex-col justify-between cursor-pointer transition-all gpu-card"
                >
                  <div>
                    <div className="relative h-64 sm:h-80 lg:h-[320px] bg-slate-950 overflow-hidden">
                      <OptimizedImage
                        src={noticiaPrincipal.imagen_url}
                        alt={noticiaPrincipal.titulo}
                        priority={true}
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-black/25 pointer-events-none" />

                      <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 z-10">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-3 py-1 rounded-lg text-[11px] font-extrabold uppercase tracking-wider bg-gradient-to-r from-[#8B1515] to-red-700 text-white shadow-md border border-amber-400/40 flex items-center gap-1.5">
                            <Sparkles className="w-3 h-3 text-amber-300" />
                            Noticia Principal
                          </span>
                          <span className="px-3 py-1 rounded-lg text-[11px] font-bold bg-[#002855]/90 backdrop-blur-md text-white shadow-md border border-white/20">
                            {noticiaPrincipal.categoria}
                          </span>
                        </div>
                        {noticiaPrincipal.destacado && (
                          <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-amber-500 text-slate-950 shadow flex items-center gap-1">
                            <Star className="w-3 h-3 fill-slate-950" /> Destacado
                          </span>
                        )}
                      </div>

                      <div className="absolute bottom-4 left-5 right-5 z-10">
                        <div className="flex flex-wrap items-center gap-3 text-xs text-amber-300 font-bold mb-1">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" />
                            {formatearFechaEspanol(noticiaPrincipal.fecha_publicacion)}
                          </span>
                          {noticiaPrincipal.modalidad && (
                            <span className="px-2 py-0.5 rounded bg-white/15 backdrop-blur-md text-white text-[10px] border border-white/20">
                              {noticiaPrincipal.modalidad}
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-white group-hover:text-amber-200 transition-colors leading-snug drop-shadow-md line-clamp-2">
                          {noticiaPrincipal.titulo}
                        </h3>
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                        {resumenPrincipal}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 bg-slate-50 dark:bg-slate-950/70 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-extrabold text-[#002855] dark:text-blue-300 group-hover:text-red-700 dark:group-hover:text-amber-400">
                    <span>Leer nota académica principal completa</span>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#002855] group-hover:bg-red-700 text-white text-[11px] transition-colors">
                      <span>Abrir Comunicado</span>
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </article>

                {/* COLUMNA DERECHA: 2 NOTICIAS SECUNDARIAS ELEGIBLES */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                  {noticiasSecundarias.map((not, idx) => {
                    const resumenSec = limpiarTextoNoticia(not);
                    return (
                      <article
                        key={not.id}
                        onClick={() => abrirNoticiaDetalle(not.id)}
                        className="group flex-1 rounded-2xl border-2 border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 hover:!border-[#002855] dark:hover:!border-blue-400 hover:!shadow-[0_16px_32px_-10px_rgba(37,99,235,0.25)] shadow-xs overflow-hidden flex flex-col sm:flex-row cursor-pointer transition-all gpu-card"
                      >
                        <div className="relative w-full sm:w-44 md:w-48 h-44 sm:h-auto shrink-0 bg-slate-950 overflow-hidden">
                          <OptimizedImage
                            src={not.imagen_url}
                            alt={not.titulo}
                            priority={idx === 0}
                            sizes="(max-width: 640px) 100vw, 220px"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1">
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#002855]/95 text-white shadow">
                              {not.categoria}
                            </span>
                            {not.destacado && (
                              <span className="px-1.5 py-0.5 rounded-md text-[9px] font-bold bg-red-700 text-white shadow flex items-center gap-0.5">
                                <Star className="w-2.5 h-2.5 fill-white" />
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between min-w-0">
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                              <Calendar className="w-3.5 h-3.5 text-red-700 dark:text-red-400 shrink-0" />
                              <span className="truncate">
                                {formatearFechaEspanol(not.fecha_publicacion)}
                              </span>
                            </div>
                            <h3 className="text-sm sm:text-base font-extrabold text-[#002855] dark:text-white group-hover:text-red-700 dark:group-hover:text-amber-400 transition-colors line-clamp-2 leading-snug">
                              {not.titulo}
                            </h3>
                            <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                              {resumenSec}
                            </p>
                          </div>

                          <div className="pt-3 mt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-[#002855] dark:text-blue-300 group-hover:text-red-700 dark:group-hover:text-amber-400">
                            <span>Leer nota académica</span>
                            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </section>

        {/* 4. SECCIÓN: ORGULLO UNIVERSITARIO */}
        <section id="orgullo-universitario" className="space-y-6 pt-4 reveal-on-scroll">
          <div className="border-b-2 border-blue-900 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900/60 text-red-700 dark:text-red-400 text-xs font-bold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" />
                <span>EXCELENCIA ESTUDIANTIL E IMPACTO INTERNACIONAL</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#002855] dark:text-white flex items-center gap-2.5 tracking-tight">
                <Trophy className="w-7 h-7 text-amber-500" />
                <span>Orgullo Universitario</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
                Celebramos el talento, la dedicación y los logros de estudiantes e investigadores
                universitarios del Perú que destacan en becas, hackathones, olimpiadas y congresos
                científicos nacionales e internacionales.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 self-start md:self-end">
              <button
                type="button"
                onClick={() => navegar("/orgullo")}
                className="px-3.5 py-1.5 rounded-xl bg-blue-50 dark:bg-slate-800 hover:bg-[#002855] dark:hover:bg-blue-600 text-[#002855] dark:text-blue-300 hover:text-white border border-blue-200 dark:border-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Galería Completa ({orgulloItems.length})</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              {adminAutenticado && (
                <button
                  type="button"
                  onClick={() => {
                    setTabAdmin("orgullo");
                    navegar("/admin");
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-600 text-amber-800 dark:text-amber-300 hover:text-white border border-amber-300 dark:border-amber-800 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Gestionar CMS</span>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {orgulloItems.slice(0, 3).map((item, idx) => {
              const temaOrgullo =
                item.carrera_id !== "fcm" &&
                item.carrera_id !== "unmsm" &&
                item.carrera_id !== "general"
                  ? TEMA_CARRERA[item.carrera_id]
                  : undefined;
              const hoverBorderClass = temaOrgullo
                ? temaOrgullo.cardHoverBorder
                : "hover:!border-amber-500 dark:hover:!border-amber-400 hover:!shadow-[0_18px_36px_-10px_rgba(245,158,11,0.35)]";
              return (
                <div
                  key={item.id}
                  onClick={() => setModalDetalleOrgullo(item)}
                  className={`stagger-fade-up stagger-delay-${(idx % 3) + 1} gpu-card group relative rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 ${hoverBorderClass} shadow-md flex flex-col justify-between overflow-hidden cursor-pointer`}
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-950">
                    <OptimizedImage
                      src={item.foto_url}
                      alt={item.titulo}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent pointer-events-none z-10" />

                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none z-20">
                      <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-[#002855]/90 text-white backdrop-blur-md border border-white/20 shadow-md">
                        {item.subtitulo_categoria}
                      </span>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500 text-slate-950 shadow-sm">
                        {item.anio}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 space-y-1 text-white pointer-events-none z-20">
                      <span className="text-[11px] font-semibold text-red-300 block uppercase tracking-wider">
                        {item.universidad || item.carrera_nombre || "Comunidad Universitaria"}
                      </span>
                      <h3 className="text-base font-bold leading-tight line-clamp-2 drop-shadow-md">
                        {item.titulo}
                      </h3>
                      <p className="text-xs text-slate-200 font-medium line-clamp-1">
                        👤 {item.estudiante}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-100 dark:border-slate-800 space-y-3 flex-1 flex flex-col justify-between">
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                      {item.descripcion}
                    </p>

                    <div className="flex items-center justify-between pt-1 border-t border-slate-200/60 dark:border-slate-700/60">
                      <span className="text-[11px] font-bold text-[#002855] dark:text-blue-300">
                        {item.tipo_tarjeta === "afiche"
                          ? "📜 Afiche Oficial"
                          : item.tipo_tarjeta === "estudiante"
                          ? "⭐ Reconocimiento"
                          : "🏆 Logro Universitario"}
                      </span>
                      <span
                        className={`text-xs font-bold ${
                          temaOrgullo
                            ? `${temaOrgullo.textAccent} ${temaOrgullo.groupHoverText}`
                            : "text-red-700 dark:text-amber-400"
                        } flex items-center gap-1 group-hover:translate-x-0.5 transition-transform`}
                      >
                        <span>Ver Detalle</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            <div
              onClick={() => navegar("/orgullo")}
              className="group relative rounded-2xl bg-gradient-to-br from-[#002855] via-[#001f42] to-[#4d0713] text-white p-6 sm:p-7 border-2 border-blue-800/80 hover:!border-amber-400 shadow-md hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 cursor-pointer flex flex-col justify-between overflow-hidden min-h-[380px]"
            >
              <div className="absolute -right-10 -bottom-10 w-44 h-44 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/15 rounded-full blur-xl pointer-events-none" />

              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-amber-300 shadow-md">
                    <Trophy className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-amber-500 text-slate-950 shadow-sm border border-amber-400">
                    +{Math.max(0, orgulloItems.length - 3)} Más
                  </span>
                </div>

                <div className="space-y-2 pt-2">
                  <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-amber-300 block">
                    Logros Destacados
                  </span>
                  <h3 className="text-xl font-bold text-white leading-snug group-hover:text-amber-200 transition-colors">
                    Galería Completa de Orgullo Universitario
                  </h3>
                  <p className="text-xs text-blue-100/80 leading-relaxed">
                    Conoce las distinciones, becas internacionales, premios en hackathones y
                    congresos mundiales de estudiantes destacados de universidades del Perú.
                  </p>
                </div>
              </div>

              <div className="pt-6 relative z-10">
                <div className="w-full py-3 px-4 rounded-xl bg-white text-[#002855] font-bold text-xs flex items-center justify-center gap-2 group-hover:bg-amber-500 group-hover:text-slate-950 transition-all shadow-md">
                  <span>Explorar todos los logros</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. CLAUSTRO DOCENTE JERÁRQUICO: ÁREA -> FACULTAD -> ESCUELA */}
        <PlanaDocenteExplorer
          areasAcademicas={areasAcademicas}
          facultades={facultades}
          carreras={carreras}
          docentes={docentes}
          busquedaDocentes={busquedaDocentes}
          setBusquedaDocentes={setBusquedaDocentes}
          adminAutenticado={adminAutenticado}
          setTabAdmin={setTabAdmin}
          navegar={navegar}
        />
        </>
        )}
      </div>
    </main>
  );
}
