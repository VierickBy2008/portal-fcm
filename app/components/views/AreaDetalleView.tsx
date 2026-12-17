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
  resolverFacultadIdDeCarrera,
} from "@/app/data/unmsmEstructuraData";
import { OptimizedImage } from "@/app/components/ui/OptimizedImage";

interface AreaDetalleViewProps {
  areasAcademicas: AreaAcademica[];
  facultades: FacultadUnmsm[];
  carreras: Carrera[];
  malla: CursoMalla[];
  areaSeleccionadaId: string;
  facultadSeleccionadaId: string | null;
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
  facultades,
  carreras,
  malla,
  areaSeleccionadaId,
  facultadSeleccionadaId,
  adminAutenticado,
  setTabAdmin,
  navegar,
  navegarACarrera,
  handleDescargarTripticoPorCarrera,
}: AreaDetalleViewProps) {
  const [busqueda, setBusqueda] = useState("");

  const areaActiva = useMemo(
    () => areasAcademicas.find((a) => a.id === areaSeleccionadaId) || areasAcademicas[0],
    [areasAcademicas, areaSeleccionadaId]
  );

  const facultadesDelArea = useMemo(
    () => facultades.filter((f) => f.area_id === areaActiva?.id),
    [facultades, areaActiva]
  );

  const facultadActiva = useMemo(() => {
    if (!facultadSeleccionadaId) return null;
    return facultadesDelArea.find((f) => f.id === facultadSeleccionadaId) || null;
  }, [facultadesDelArea, facultadSeleccionadaId]);

  const carrerasDelArea = useMemo(() => {
    const facIds = new Set(facultadesDelArea.map((f) => f.id));
    return carreras.filter(
      (c) =>
        resolverAreaIdDeCarrera(c, facultades) === areaActiva?.id ||
        facIds.has(resolverFacultadIdDeCarrera(c))
    );
  }, [carreras, facultades, facultadesDelArea, areaActiva]);

  const carrerasDeLaFacultad = useMemo(() => {
    if (!facultadActiva) return [];
    return carreras.filter((c) => resolverFacultadIdDeCarrera(c) === facultadActiva.id);
  }, [carreras, facultadActiva]);

  const carrerasBuscadas = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    if (!q) return [];
    const base = facultadActiva ? carrerasDeLaFacultad : carrerasDelArea;
    return base.filter((c) => {
      const fac = facultades.find((f) => f.id === resolverFacultadIdDeCarrera(c));
      const blob = `${c.nombre} ${c.codigo_escuela} ${c.subtitulo_bento || ""} ${fac?.nombre || ""} ${fac?.codigo || ""}`.toLowerCase();
      return blob.includes(q);
    });
  }, [busqueda, facultadActiva, carrerasDeLaFacultad, carrerasDelArea, facultades]);

  if (!areaActiva) return null;

  const temaArea = obtenerTemaPorColor(areaActiva.color_tema);
  const cursosTotalesArea = malla.filter((m) =>
    carrerasDelArea.some((c) => c.id === m.carrera_id)
  ).length;

  const renderCarreraCard = (car: Carrera, idx: number) => {
    const cursosCar = malla.filter((c) => c.carrera_id === car.id);
    const totalCreditosMalla = cursosCar.reduce((acc, c) => acc + c.creditos, 0);
    const temaCar = obtenerTemaCarrera(car.id, car);
    const metaDefault = BENTO_ESPECIALIZACIONES_DEFAULT[car.id];
    const areaIdCar = resolverAreaIdDeCarrera(car, facultades);
    const facObj = facultades.find((f) => f.id === resolverFacultadIdDeCarrera(car));
    const creditosMostrar =
      typeof car.creditos_bento === "number" && car.creditos_bento > 0
        ? String(car.creditos_bento)
        : totalCreditosMalla >= 180
        ? totalCreditosMalla.toFixed(0)
        : String(metaDefault.creditos);
    const pilaresMostrar =
      Array.isArray(car.pilares_bento) &&
      car.pilares_bento.filter((p) => p.trim().length > 0).length > 0
        ? car.pilares_bento.filter((p) => p.trim().length > 0)
        : metaDefault.pilares;

    return (
      <article
        key={car.id}
        onClick={() => navegarACarrera(car.id)}
        className={`group rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 ${temaCar.cardHoverBorder} shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer gpu-card`}
      >
        <div>
          <div
            className={`relative h-52 w-full overflow-hidden border-b-2 ${temaCar.borderAccent} bg-slate-950`}
          >
            <div className={`absolute top-0 inset-x-0 h-1.5 ${temaCar.headerBg} z-20`} />
            <OptimizedImage
              src={
                car.imagen_referencial_url && car.imagen_referencial_url.trim().length > 0
                  ? car.imagen_referencial_url
                  : IMAGENES_AREA_DEFAULT[areaIdCar] || IMAGENES_AREA_DEFAULT["area-b"]
              }
              alt={`E.P. de ${car.nombre}`}
              priority={idx < 2}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-black/30" />

            <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between gap-2 z-10">
              <div className="flex items-center gap-1.5">
                <span
                  className={`px-3 py-1 rounded-md ${temaCar.headerBg} text-white font-mono text-xs font-bold shadow-md border border-white/25`}
                >
                  {car.codigo_escuela}
                </span>
                {facObj?.codigo && (
                  <span className="px-2 py-1 rounded-md bg-black/55 backdrop-blur-md text-amber-300 font-mono text-[10px] font-bold border border-white/15">
                    {facObj.codigo}
                  </span>
                )}
              </div>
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
                Escuela Profesional de {car.nombre}
              </h3>
            </div>
          </div>

          <div className="p-6 space-y-4">
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
              {car.perfil_egreso || car.descripcion}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {pilaresMostrar.map((pilar) => (
                <span
                  key={pilar}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${temaCar.badgeSoft}`}
                >
                  ✦ {pilar}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
              <div className="flex items-start gap-2">
                <GraduationCap className={`w-4 h-4 ${temaCar.textAccent} shrink-0 mt-0.5`} />
                <div className="min-w-0">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">
                    Grado Oficial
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
                    Plan Curricular
                  </span>
                  <span className="font-bold text-slate-800 dark:text-slate-200 truncate block">
                    {cursosCar.length > 0
                      ? `Plan ${car.plan_estudios_anio || "2026"} • ${cursosCar.length} cursos`
                      : `Plan ${car.plan_estudios_anio || "2026"} editable en CMS`}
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
            <span>Ver Malla Curricular</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={(e) => handleDescargarTripticoPorCarrera(car, e)}
            className="group/btn px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-red-700 text-slate-700 dark:text-slate-200 hover:text-white border border-slate-300 dark:border-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-red-700 dark:text-red-400 group-hover/btn:text-white" />
            <span>Tríptico PDF</span>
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
              <span>Inicio UNMSM</span>
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <button
              type="button"
              onClick={() => {
                setBusqueda("");
                navegar("/areas/[id]", { areaId: areaActiva.id, facultadId: null });
              }}
              className={`cursor-pointer ${
                facultadActiva
                  ? "text-[#002855] dark:text-blue-300 hover:underline"
                  : "text-[#8B1515] dark:text-amber-300"
              }`}
            >
              {areaActiva.nombre}
            </button>
            {facultadActiva && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-[#8B1515] dark:text-amber-300">
                  {facultadActiva.nombre} ({facultadActiva.codigo})
                </span>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {facultadActiva ? (
              <button
                type="button"
                onClick={() => {
                  setBusqueda("");
                  navegar("/areas/[id]", { areaId: areaActiva.id, facultadId: null });
                }}
                className="px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-[#002855] hover:text-white text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Volver a Facultades ({areaActiva.letra})</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navegar("/")}
                className="px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-[#002855] hover:text-white text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Volver a Todas las Áreas</span>
              </button>
            )}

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

        {/* Selector rápido de las 5 Áreas Académicas UNMSM */}
        <div className="flex flex-wrap items-center gap-2 pt-2.5 border-t border-slate-100 dark:border-slate-800">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mr-1">
            Áreas UNMSM:
          </span>
          {areasAcademicas.map((a) => {
            const activa = a.id === areaActiva.id;
            const t = obtenerTemaPorColor(a.color_tema);
            return (
              <button
                key={a.id}
                type="button"
                onClick={() => {
                  setBusqueda("");
                  navegar("/areas/[id]", { areaId: a.id, facultadId: null });
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activa
                    ? `${t.headerBg} text-white shadow-sm`
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                Área {a.letra}: {a.nombre_corto}
              </button>
            );
          })}
        </div>
      </div>

      {/* Banner Hero de la Sección del Área / Facultad */}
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
                ÁREA {areaActiva.letra} • UNMSM
              </span>
              {facultadActiva && (
                <span className="px-3 py-1 rounded-md bg-amber-400/20 text-amber-300 font-mono text-xs font-bold border border-amber-400/30">
                  {facultadActiva.codigo}
                </span>
              )}
              <span className="px-3 py-1 rounded-md bg-white/10 text-white text-xs font-bold border border-white/15">
                {facultadActiva
                  ? `${carrerasDeLaFacultad.length} ${carrerasDeLaFacultad.length === 1 ? "Escuela Profesional" : "Escuelas Profesionales"}`
                  : `${facultadesDelArea.length} Facultades • ${carrerasDelArea.length} Escuelas`}
              </span>
              {cursosTotalesArea > 0 && !facultadActiva && (
                <span className="px-3 py-1 rounded-md bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold border border-emerald-400/30">
                  {cursosTotalesArea} cursos en malla
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              {facultadActiva ? facultadActiva.nombre : areaActiva.nombre}
            </h1>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {facultadActiva ? facultadActiva.descripcion : areaActiva.descripcion}
            </p>
          </div>

          <div className="w-full lg:w-80 shrink-0">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder={
                  facultadActiva
                    ? `Buscar escuela en ${facultadActiva.codigo}...`
                    : `Buscar carrera en Área ${areaActiva.letra}...`
                }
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

      {/* Selector rápido de Facultades dentro del Área cuando estás viendo una Facultad */}
      {facultadActiva && facultadesDelArea.length > 1 && (
        <div className="flex flex-wrap items-center gap-2 bg-white dark:bg-slate-900 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mr-1">
            Facultades del Área {areaActiva.letra}:
          </span>
          {facultadesDelArea.map((fac) => {
            const activa = fac.id === facultadActiva.id;
            const tf = obtenerTemaPorColor(fac.color_tema || areaActiva.color_tema);
            return (
              <button
                key={fac.id}
                type="button"
                onClick={() => {
                  setBusqueda("");
                  navegar("/areas/[id]", { areaId: areaActiva.id, facultadId: fac.id });
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activa
                    ? `${tf.headerBg} text-white shadow-sm`
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {fac.codigo} • {fac.nombre}
              </button>
            );
          })}
        </div>
      )}

      {/* CONTENIDO PRINCIPAL DE LA SECCIÓN */}
      {busqueda.trim() ? (
        carrerasBuscadas.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center space-y-3">
            <GraduationCap className="w-10 h-10 text-slate-400 mx-auto" />
            <p className="text-sm font-bold text-[#002855] dark:text-white">
              No se encontraron escuelas para &ldquo;{busqueda}&rdquo; en esta sección
            </p>
            <button
              type="button"
              onClick={() => setBusqueda("")}
              className="px-4 py-2 rounded-xl bg-[#002855] text-white text-xs font-bold cursor-pointer"
            >
              Limpiar búsqueda
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {carrerasBuscadas.map((car, idx) => renderCarreraCard(car, idx))}
          </div>
        )
      ) : !facultadActiva ? (
        /* NIVEL FACULTADES DENTRO DEL ÁREA */
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-extrabold text-[#002855] dark:text-white flex items-center gap-2">
              <Building2 className={`w-5 h-5 ${temaArea.textAccent}`} />
              <span>Facultades del Área {areaActiva.letra} ({facultadesDelArea.length})</span>
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
              Selecciona una facultad para explorar sus escuelas profesionales
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {facultadesDelArea.map((fac) => {
              const temaFac = obtenerTemaPorColor(fac.color_tema || areaActiva.color_tema);
              const escFac = carreras.filter((c) => resolverFacultadIdDeCarrera(c) === fac.id);
              const cursosFac = malla.filter((m) =>
                escFac.some((c) => c.id === m.carrera_id)
              ).length;

              return (
                <article
                  key={fac.id}
                  onClick={() =>
                    navegar("/areas/[id]", { areaId: areaActiva.id, facultadId: fac.id })
                  }
                  className={`group rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 ${temaFac.cardHoverBorder} shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer gpu-card`}
                >
                  <div>
                    <div className={`h-2 w-full ${temaFac.headerBg}`} />
                    <div className="p-6 space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-3 py-1 rounded-md text-xs font-mono font-extrabold text-white ${temaFac.headerBg}`}
                        >
                          {fac.codigo} • ÁREA {areaActiva.letra}
                        </span>
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${temaFac.badgeSoft}`}
                        >
                          {escFac.length} {escFac.length === 1 ? "Escuela" : "Escuelas"}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <h3
                          className={`text-xl font-extrabold text-[#002855] dark:text-white ${temaFac.groupHoverText} transition-colors flex items-center gap-2`}
                        >
                          <Building2 className={`w-5 h-5 ${temaFac.textAccent} shrink-0`} />
                          <span>{fac.nombre}</span>
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {fac.descripcion}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {escFac.map((esc) => (
                          <button
                            key={esc.id}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              navegarACarrera(esc.id);
                            }}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${temaFac.badgeSoft} hover:brightness-95 transition-all cursor-pointer`}
                            title={`Ir directamente a E.P. de ${esc.nombre}`}
                          >
                            ✦ {esc.nombre}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-3.5 bg-slate-50 dark:bg-slate-950/80 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                      {cursosFac > 0
                        ? `${cursosFac} cursos en malla oficial`
                        : `${escFac.length} escuelas disponibles`}
                    </span>
                    <span className="px-4 py-2 rounded-xl bg-[#002855] group-hover:bg-[#8B1515] text-white text-xs font-extrabold flex items-center gap-1.5 transition-colors">
                      <span>Ver Escuelas</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ) : (
        /* NIVEL ESCUELAS PROFESIONALES DE LA FACULTAD */
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-extrabold text-[#002855] dark:text-white flex items-center gap-2">
              <GraduationCap className={`w-5 h-5 ${temaArea.textAccent}`} />
              <span>Escuelas Profesionales ({carrerasDeLaFacultad.length})</span>
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
              Haz clic en cualquier escuela para ver su plan de estudios, malla, póster y tríptico
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {carrerasDeLaFacultad.map((car, idx) => renderCarreraCard(car, idx))}
          </div>
        </section>
      )}
    </main>
  );
}
