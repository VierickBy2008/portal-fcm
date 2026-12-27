"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  ChevronRight,
  Clock,
  Download,
  Edit3,
  GraduationCap,
  Home,
  Layers,
  Search,
  X,
} from "lucide-react";
import type {
  AreaAcademica,
  Carrera,
  CarreraId,
  CursoMalla,
  FacultadUnmsm,
  VistaPortal,
} from "@/app/types/portal";
import type { AdminTabId } from "@/app/components/admin/AdminNavbar";
import { obtenerTemaCarrera } from "@/app/data/portalInitialData";
import { BENTO_ESPECIALIZACIONES_DEFAULT } from "@/app/data/portalExtrasData";
import {
  IMAGENES_AREA_DEFAULT,
  obtenerTemaPorColor,
  resolverAreaIdDeCarrera,
} from "@/app/data/unmsmEstructuraData";
import {
  UNIVERSIDADES_PERU,
  carreraDisponibleEnUniversidad,
  contarUniversidadesDeArea,
  obtenerOfertasPorCarrera,
} from "@/app/data/universidadesPeruData";
import { OptimizedImage } from "@/app/components/ui/OptimizedImage";
import { useI18n } from "@/app/i18n/I18nProvider";
import {
  EXPLORER_LABELS,
  formatLabel,
  getAreaI18n,
  getCareerNameI18n,
} from "@/app/i18n/catalogTranslations";

interface AreaDetalleViewProps {
  areasAcademicas: AreaAcademica[];
  facultades?: FacultadUnmsm[];
  carreras: Carrera[];
  malla: CursoMalla[];
  areaSeleccionadaId: string;
  facultadSeleccionadaId?: string | null;
  adminAutenticado: boolean;
  setTabAdmin: (tab: AdminTabId) => void;
  navegar: (
    ruta: VistaPortal,
    params?: {
      areaId?: string;
      facultadId?: string | null;
      carreraId?: CarreraId;
      noticiaId?: string;
      docenteCarrera?: "TODAS" | CarreraId;
      skipScroll?: boolean;
    }
  ) => void;
  navegarACarrera: (id: CarreraId) => void;
  handleDescargarTripticoPorCarrera: (car: Carrera, e: React.MouseEvent) => void;
}

export function AreaDetalleView({
  areasAcademicas,
  facultades = [],
  carreras,
  malla,
  areaSeleccionadaId,
  adminAutenticado,
  setTabAdmin,
  navegar,
  navegarACarrera,
  handleDescargarTripticoPorCarrera,
}: AreaDetalleViewProps) {
  const { t, locale } = useI18n();
  const L = EXPLORER_LABELS[locale] || EXPLORER_LABELS.es;
  const [busqueda, setBusqueda] = useState("");
  const [univFiltroId, setUnivFiltroId] = useState<string>("TODAS");

  const areaActiva = useMemo(
    () => areasAcademicas.find((a) => a.id === areaSeleccionadaId) || areasAcademicas[0],
    [areasAcademicas, areaSeleccionadaId]
  );

  const carrerasDelArea = useMemo(() => {
    if (!areaActiva) return [];
    return carreras.filter(
      (c) => resolverAreaIdDeCarrera(c, facultades) === areaActiva.id
    );
  }, [carreras, facultades, areaActiva]);

  const universidadesConOferta = useMemo(() => {
    return UNIVERSIDADES_PERU.map((u) => ({
      univ: u,
      cantidad: carrerasDelArea.filter((c) => carreraDisponibleEnUniversidad(c, u.id)).length,
    })).filter((x) => x.cantidad > 0);
  }, [carrerasDelArea]);

  const carrerasVisibles = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return carrerasDelArea.filter((c) => {
      if (!carreraDisponibleEnUniversidad(c, univFiltroId)) return false;
      if (!q) return true;
      const ofertas = obtenerOfertasPorCarrera(c);
      const univBlob = ofertas
        .map(
          (o) =>
            `${o.universidad.sigla} ${o.universidad.nombre} ${o.nombre_programa} ${o.universidad.ciudad}`
        )
        .join(" ");
      const blob = `${c.nombre} ${c.subtitulo_bento || ""} ${univBlob}`.toLowerCase();
      return blob.includes(q);
    });
  }, [carrerasDelArea, univFiltroId, busqueda]);

  if (!areaActiva) return null;

  const areaActivaText = getAreaI18n(locale, areaActiva.id, areaActiva);
  const temaArea = obtenerTemaPorColor(areaActiva.color_tema);
  const totalUnivsArea = contarUniversidadesDeArea(carrerasDelArea);

  const renderCarreraCard = (car: Carrera, idx: number) => {
    const cursosCar = malla.filter((c) => c.carrera_id === car.id);
    const totalCreditosMalla = cursosCar.reduce((acc, c) => acc + c.creditos, 0);
    const temaCar = obtenerTemaCarrera(car.id, car);
    const metaDefault = BENTO_ESPECIALIZACIONES_DEFAULT[car.id];
    const areaIdCar = resolverAreaIdDeCarrera(car, facultades);
    const ofertas = obtenerOfertasPorCarrera(car);
    const ofertaFiltrada =
      univFiltroId !== "TODAS"
        ? ofertas.find((o) => o.universidad.id === univFiltroId)
        : undefined;
    const creditosMostrar =
      typeof car.creditos_bento === "number" && car.creditos_bento > 0
        ? String(car.creditos_bento)
        : totalCreditosMalla >= 180
        ? totalCreditosMalla.toFixed(0)
        : String(metaDefault.creditos);

    return (
      <article
        key={car.id}
        onClick={() => navegarACarrera(car.id)}
        className={`group rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 ${temaCar.cardHoverBorder} shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer gpu-card`}
      >
        <div>
          <div
            className={`relative h-48 w-full overflow-hidden border-b-2 ${temaCar.borderAccent} bg-slate-950`}
          >
            <div className={`absolute top-0 inset-x-0 h-1.5 ${temaCar.headerBg} z-20`} />
            <OptimizedImage
              src={
                car.imagen_referencial_url && car.imagen_referencial_url.trim().length > 0
                  ? car.imagen_referencial_url
                  : IMAGENES_AREA_DEFAULT[areaIdCar] || IMAGENES_AREA_DEFAULT["area-b"]
              }
              alt={`Carrera de ${car.nombre}`}
              priority={idx < 2}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-black/30" />

            <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between gap-2 z-10">
              <span
                className={`px-3 py-1 rounded-md ${temaCar.headerBg} text-white font-mono text-[11px] font-bold shadow-md border border-white/25`}
              >
                {t("areas.areaPrefix", { code: areaActiva.letra }).toUpperCase()}
              </span>
              <div className="flex items-center gap-1.5">
                <span className="px-2.5 py-1 rounded-md bg-black/55 backdrop-blur-md text-white text-[11px] font-bold border border-white/20 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-amber-300" />
                  {car.duracion_bento || metaDefault.duracion}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-white/20 backdrop-blur-md text-white font-mono text-[11px] font-extrabold border border-white/25">
                  {creditosMostrar} cr.
                </span>
              </div>
            </div>

            <div className="absolute bottom-3.5 left-5 right-5 z-10">
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300 block line-clamp-1">
                {ofertaFiltrada
                  ? `En ${ofertaFiltrada.universidad.sigla}: ${ofertaFiltrada.nombre_programa}`
                  : car.subtitulo_bento || metaDefault.subtitulo}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white group-hover:text-amber-200 transition-colors">
                {getCareerNameI18n(locale, car.nombre)}
              </h3>
            </div>
          </div>

          <div className="p-6 space-y-4">
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
              {ofertaFiltrada ? ofertaFiltrada.enfoque : car.perfil_egreso || car.descripcion}
            </p>

            {/* Universidades donde se ofrece esta carrera */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                <Building2 className="w-3 h-3" /> Universidades del Perú ({ofertas.length}):
              </span>
              <div className="flex flex-wrap gap-1.5">
                {ofertas.slice(0, 6).map((o) => (
                  <span
                    key={o.universidad.id}
                    className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold text-white shadow-2xs ${
                      univFiltroId === o.universidad.id ? "ring-2 ring-amber-400 scale-105" : ""
                    }`}
                    style={{ backgroundColor: o.universidad.color_hex }}
                    title={`${o.universidad.nombre} — ${o.nombre_programa}`}
                  >
                    {o.universidad.sigla}
                  </span>
                ))}
                {ofertas.length > 6 && (
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    +{ofertas.length - 6} más
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
              <div className="flex items-start gap-2">
                <GraduationCap className={`w-4 h-4 ${temaCar.textAccent} shrink-0 mt-0.5`} />
                <div className="min-w-0">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">
                    {L.refDegree}
                  </span>
                  <span className="font-bold text-slate-800 dark:text-slate-200 truncate block">
                    {car.grado_academico}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Layers className={`w-4 h-4 ${temaCar.textAccent} shrink-0 mt-0.5`} />
                <div className="min-w-0">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">
                    Malla y Comparativa
                  </span>
                  <span className="font-bold text-slate-800 dark:text-slate-200 truncate block">
                    {cursosCar.length > 0
                      ? `UNMSM (${cursosCar.length} cursos) • ${ofertas.length} univ.`
                      : `${ofertas.length} universidades`}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-3.5 bg-slate-50 dark:bg-slate-950/80 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              navegarACarrera(car.id);
            }}
            className="px-4 py-2 rounded-xl bg-[#002855] hover:bg-blue-900 dark:bg-blue-700 dark:hover:bg-blue-600 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{L.viewProgramAndUnis}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={(e) => handleDescargarTripticoPorCarrera(car, e)}
            className="group/btn px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-red-700 text-slate-700 dark:text-slate-200 hover:text-white border border-slate-300 dark:border-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
            title={L.brochurePdf}
          >
            <Download className="w-3.5 h-3.5 text-red-700 dark:text-red-400 group-hover/btn:text-white" />
            <span>{L.brochurePdf}</span>
          </button>
        </div>
      </article>
    );
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 space-y-7 view-transition-gpu">
      {/* Barra superior: Breadcrumb + Cambio rápido de Área Académica */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
            <button
              type="button"
              onClick={() => navegar("/")}
              className="inline-flex items-center gap-1 text-[#002855] dark:text-blue-300 hover:underline cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" />
              <span>MATHUB</span>
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#8B1515] dark:text-amber-300">
              {areaActivaText.nombre}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => navegar("/")}
              className="px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-[#002855] hover:text-white text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{L.backToAreas}</span>
            </button>

            {adminAutenticado && (
              <button
                type="button"
                onClick={() => {
                  setTabAdmin("carreras_cms");
                  navegar("/admin");
                }}
                className="px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-600 text-amber-800 dark:text-amber-300 hover:text-white border border-amber-300 dark:border-amber-800 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>CMS</span>
              </button>
            )}
          </div>
        </div>

        {/* Selector rápido de las 5 Áreas Académicas */}
        <div className="flex flex-wrap items-center gap-2 pt-2.5 border-t border-slate-100 dark:border-slate-800">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mr-1">
            {L.allAreas}:
          </span>
          {areasAcademicas.map((a) => {
            const activa = a.id === areaActiva.id;
            const temaBtn = obtenerTemaPorColor(a.color_tema);
            const aText = getAreaI18n(locale, a.id, a);
            return (
              <button
                key={a.id}
                type="button"
                onClick={() => {
                  setBusqueda("");
                  setUnivFiltroId("TODAS");
                  navegar("/areas/[id]", { areaId: a.id, facultadId: null });
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activa
                    ? `${temaBtn.headerBg} text-white shadow-sm`
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {t("areas.areaPrefix", { code: a.letra })}: {aText.nombre_corto}
              </button>
            );
          })}
        </div>
      </div>

      {/* Banner Hero del Área Académica */}
      <section className={`relative rounded-3xl overflow-hidden border-2 ${temaArea.borderAccent} shadow-xl bg-slate-950`}>
        <div className="absolute inset-0">
          <OptimizedImage
            src={
              areaActiva.imagen_url ||
              IMAGENES_AREA_DEFAULT[areaActiva.id] ||
              IMAGENES_AREA_DEFAULT["area-b"]
            }
            alt={areaActiva.nombre}
            priority
            sizes="100vw"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#00142e]/95 via-slate-950/85 to-slate-950/70" />
        </div>

        <div className="relative z-10 p-6 sm:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`px-3 py-1 rounded-md ${temaArea.headerBg} text-white font-mono text-xs font-extrabold border border-white/25`}>
                {t("areas.areaPrefix", { code: areaActiva.letra }).toUpperCase()} • MATHUB
              </span>
              <span className="px-3 py-1 rounded-md bg-white/10 text-white text-xs font-bold border border-white/15">
                {carrerasDelArea.length} {L.programsShort}
              </span>
              <span className="px-3 py-1 rounded-md bg-amber-400/20 text-amber-300 font-mono text-xs font-bold border border-amber-400/30">
                {totalUnivsArea} {L.univShort}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              {areaActivaText.nombre}
            </h1>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {areaActivaText.descripcion}
            </p>
          </div>

          <div className="w-full lg:w-80 shrink-0">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder={L.searchPlaceholder}
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white/95 dark:bg-slate-900/95 border border-white/25 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-lg"
              />
              {busqueda && (
                <button
                  type="button"
                  onClick={() => setBusqueda("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-600 cursor-pointer"
                  aria-label="Limpiar búsqueda"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Filtro rápido por Universidad del Perú */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-[#8B1515] dark:text-amber-400" />
            {t("areas.filterByUniversity")}
          </span>
          {univFiltroId !== "TODAS" && (
            <button
              type="button"
              onClick={() => setUnivFiltroId("TODAS")}
              className="text-[11px] font-bold text-[#8B1515] dark:text-amber-300 hover:underline cursor-pointer"
            >
              Ver todas las universidades
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setUnivFiltroId("TODAS")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              univFiltroId === "TODAS"
                ? "bg-[#002855] text-white shadow-sm"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            }`}
          >
            Todas ({carrerasDelArea.length})
          </button>
          {universidadesConOferta.map(({ univ, cantidad }) => {
            const activa = univFiltroId === univ.id;
            return (
              <button
                key={univ.id}
                type="button"
                onClick={() => setUnivFiltroId(univ.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 border ${
                  activa
                    ? "text-white shadow-sm border-transparent"
                    : "bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"
                }`}
                style={activa ? { backgroundColor: univ.color_hex } : undefined}
                title={`${univ.nombre} (${univ.tipo}, ${univ.ciudad})`}
              >
                <span>{univ.sigla}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                    activa ? "bg-white/25 text-white" : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {cantidad}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* GRID DIRECTO DE CARRERAS DEL ÁREA */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-extrabold text-[#002855] dark:text-white flex items-center gap-2">
            <GraduationCap className={`w-5 h-5 ${temaArea.textAccent}`} />
            <span>
              Carreras del Área {areaActiva.letra} ({carrerasVisibles.length})
            </span>
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
            Haz clic en cualquier carrera para compararla entre universidades del Perú
          </span>
        </div>

        {carrerasVisibles.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center space-y-3">
            <GraduationCap className="w-10 h-10 text-slate-400 mx-auto" />
            <p className="text-sm font-bold text-[#002855] dark:text-white">
              No se encontraron carreras con los filtros seleccionados
            </p>
            <button
              type="button"
              onClick={() => {
                setBusqueda("");
                setUnivFiltroId("TODAS");
              }}
              className="px-4 py-2 rounded-xl bg-[#002855] text-white text-xs font-bold cursor-pointer"
            >
              Limpiar filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {carrerasVisibles.map((car, idx) => renderCarreraCard(car, idx))}
          </div>
        )}
      </section>
    </main>
  );
}
