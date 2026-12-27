"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Building2,
  Clock,
  Download,
  Edit3,
  GraduationCap,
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

interface OfertaAcademicaExplorerProps {
  areasAcademicas: AreaAcademica[];
  facultades?: FacultadUnmsm[];
  carreras: Carrera[];
  malla: CursoMalla[];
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

export function OfertaAcademicaExplorer({
  areasAcademicas,
  facultades = [],
  carreras,
  malla,
  adminAutenticado,
  setTabAdmin,
  navegar,
  navegarACarrera,
  handleDescargarTripticoPorCarrera,
}: OfertaAcademicaExplorerProps) {
  const { t, locale } = useI18n();
  const L = EXPLORER_LABELS[locale] || EXPLORER_LABELS.es;
  const [busqueda, setBusqueda] = useState("");

  const carrerasBuscadas = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    if (!q) return [];
    return carreras.filter((c) => {
      const area = areasAcademicas.find(
        (a) => a.id === resolverAreaIdDeCarrera(c, facultades)
      );
      const ofertas = obtenerOfertasPorCarrera(c);
      const univBlob = ofertas
        .map(
          (o) =>
            `${o.universidad.sigla} ${o.universidad.nombre} ${o.nombre_programa} ${o.universidad.ciudad}`
        )
        .join(" ");
      const blob = `${c.nombre} ${c.subtitulo_bento || ""} ${area?.nombre || ""} ${univBlob}`.toLowerCase();
      return blob.includes(q);
    });
  }, [busqueda, carreras, facultades, areasAcademicas]);

  const renderCarreraCard = (car: Carrera, idx: number) => {
    const cursosCar = malla.filter((c) => c.carrera_id === car.id);
    const totalCreditosMalla = cursosCar.reduce((acc, c) => acc + c.creditos, 0);
    const temaCar = obtenerTemaCarrera(car.id, car);
    const metaDefault = BENTO_ESPECIALIZACIONES_DEFAULT[car.id];
    const areaIdCar = resolverAreaIdDeCarrera(car, facultades);
    const areaObj = areasAcademicas.find((a) => a.id === areaIdCar);
    const ofertas = obtenerOfertasPorCarrera(car);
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
                {areaObj ? t("areas.areaPrefix", { code: areaObj.letra }) : t("nav.carreras")}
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
                {car.subtitulo_bento || metaDefault.subtitulo}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white group-hover:text-amber-200 transition-colors">
                {getCareerNameI18n(locale, car.nombre)}
              </h3>
            </div>
          </div>

          <div className="p-6 space-y-4">
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
              {car.perfil_egreso || car.descripcion}
            </p>

            {/* Universidades del Perú donde se dicta esta carrera */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                <Building2 className="w-3 h-3" /> {formatLabel(L.availableIn, { count: ofertas.length })}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {ofertas.slice(0, 5).map((o) => (
                  <span
                    key={o.universidad.id}
                    className="px-2 py-0.5 rounded-md text-[10px] font-extrabold text-white shadow-2xs"
                    style={{ backgroundColor: o.universidad.color_hex }}
                  >
                    {o.universidad.sigla}
                  </span>
                ))}
                {ofertas.length > 5 && (
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {formatLabel(L.more, { count: ofertas.length - 5 })}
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
                    {L.interactiveCurr}
                  </span>
                  <span className="font-bold text-slate-800 dark:text-slate-200 truncate block">
                    {cursosCar.length > 0
                      ? `UNMSM (${cursosCar.length}) + ${Math.max(0, ofertas.length - 1)} ${L.univShort}`
                      : formatLabel(L.compareUnis, { count: ofertas.length })}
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
    <section id="oferta-academica" className="space-y-6 reveal-on-scroll">
      {/* Cabecera MATHUB Multi-Universidad */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 border-l-4 border-l-[#002855] dark:border-l-red-600 shadow-xs">
        <div className="space-y-1">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-red-700 dark:text-red-400 flex items-center gap-1.5">
            <GraduationCap className="w-4 h-4" /> {L.ofertaEyebrow}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#002855] dark:text-white tracking-tight">
            {busqueda.trim()
              ? formatLabel(L.resultsFor, { q: busqueda.trim() })
              : L.ofertaTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-3xl">
            {L.ofertaSubtitlePrefix}{" "}
            <strong className="text-[#002855] dark:text-blue-300">
              {L.areaWord} ({areasAcademicas.length}) → {L.programWord} ({carreras.length})
            </strong>{" "}
            {L.ofertaSubtitleSuffix}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder={L.searchPlaceholder}
              className="w-full pl-9 pr-8 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#002855]"
            />
            {busqueda && (
              <button
                type="button"
                onClick={() => setBusqueda("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-600 cursor-pointer"
                aria-label="Limpiar búsqueda"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {adminAutenticado && (
            <button
              type="button"
              onClick={() => {
                setTabAdmin("carreras_cms");
                navegar("/admin");
              }}
              className="px-3.5 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-600 text-amber-800 dark:text-amber-300 hover:text-white border border-amber-300 dark:border-amber-800 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Editar Carreras CMS</span>
            </button>
          )}
        </div>
      </div>

      {/* Búsqueda directa de carreras o universidades */}
      {busqueda.trim() ? (
        carrerasBuscadas.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center space-y-2">
            <GraduationCap className="w-10 h-10 text-slate-400 mx-auto" />
            <p className="text-sm font-bold text-[#002855] dark:text-white">
              {formatLabel(L.noResultsFor, { q: busqueda })}
            </p>
            <button
              type="button"
              onClick={() => setBusqueda("")}
              className="px-4 py-2 rounded-xl bg-[#002855] text-white text-xs font-bold cursor-pointer"
            >
              {L.viewAreas}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {carrerasBuscadas.map((car, idx) => renderCarreraCard(car, idx))}
          </div>
        )
      ) : (
        /* NIVEL ÚNICO EN PORTADA: ÁREAS ACADÉMICAS CON ACCESO DIRECTO A CARRERAS */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {areasAcademicas.map((area, idx) => {
            const areaText = getAreaI18n(locale, area.id, area);
            const temaArea = obtenerTemaPorColor(area.color_tema);
            const carsArea = carreras.filter(
              (c) => resolverAreaIdDeCarrera(c, facultades) === area.id
            );
            const univsAreaCount = contarUniversidadesDeArea(carsArea);
            const carrerasDestacadas = carsArea.slice(0, 6);

            return (
              <article
                key={area.id}
                onClick={() => navegar("/areas/[id]", { areaId: area.id, facultadId: null })}
                className={`group rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 ${temaArea.cardHoverBorder} shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer gpu-card ${
                  areasAcademicas.length % 2 === 1 && idx === areasAcademicas.length - 1
                    ? "md:col-span-2"
                    : ""
                }`}
              >
                <div>
                  <div
                    className={`relative h-48 w-full overflow-hidden border-b-2 ${temaArea.borderAccent} bg-slate-950`}
                  >
                    <div className={`absolute top-0 inset-x-0 h-1.5 ${temaArea.headerBg} z-20`} />
                    <OptimizedImage
                      src={
                        area.imagen_url ||
                        IMAGENES_AREA_DEFAULT[area.id] ||
                        IMAGENES_AREA_DEFAULT["area-b"]
                      }
                      alt={area.nombre}
                      priority={idx < 2}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/45 to-black/30" />

                    <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between gap-2 z-10">
                      <span
                        className={`px-3 py-1 rounded-md ${temaArea.headerBg} text-white font-mono text-xs font-extrabold shadow-md border border-white/25`}
                      >
                        {t("areas.areaPrefix", { code: area.letra }).toUpperCase()}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="px-2.5 py-1 rounded-md bg-black/55 backdrop-blur-md text-white text-[11px] font-bold border border-white/20">
                          {carsArea.length} {L.programsShort}
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-white/20 backdrop-blur-md text-white font-mono text-[11px] font-extrabold border border-white/25">
                          {univsAreaCount} {L.univShort}
                        </span>
                      </div>
                    </div>

                    <div className="absolute bottom-3.5 left-5 right-5 z-10">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300 block">
                        MATHUB • {t("areas.areaPrefix", { code: area.letra }).toUpperCase()}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-white group-hover:text-amber-200 transition-colors">
                        {areaText.nombre}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                      {areaText.descripcion}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {carrerasDestacadas.map((car) => (
                        <button
                          key={car.id}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            navegarACarrera(car.id);
                          }}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${temaArea.badgeSoft} hover:brightness-95 transition-all cursor-pointer`}
                          title={getCareerNameI18n(locale, car.nombre)}
                        >
                          ✦ {getCareerNameI18n(locale, car.nombre)}
                        </button>
                      ))}
                      {carsArea.length > carrerasDestacadas.length && (
                        <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                          {formatLabel(L.morePrograms, { count: carsArea.length - carrerasDestacadas.length })}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="px-6 py-3.5 bg-slate-50 dark:bg-slate-950/80 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
                    {formatLabel(L.footerSummary, { cars: carsArea.length, univs: univsAreaCount })}
                  </span>
                  <span className="px-4 py-2 rounded-xl bg-[#002855] group-hover:bg-[#8B1515] text-white text-xs font-extrabold flex items-center gap-1.5 transition-colors shadow-xs">
                    <span>{L.viewPrograms}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
