"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  Building2,
  ChevronRight,
  Edit3,
  GraduationCap,
  Search,
} from "lucide-react";
import type {
  AreaAcademica,
  Carrera,
  CarreraId,
  Docente,
  FacultadUnmsm,
  VistaPortal,
} from "@/app/types/portal";
import type { AdminTabId } from "@/app/components/admin/AdminNavbar";
import { obtenerTemaCarrera } from "@/app/data/portalInitialData";
import {
  obtenerTemaPorColor,
  resolverAreaIdDeCarrera,
} from "@/app/data/unmsmEstructuraData";
import { UNIVERSIDADES_PERU } from "@/app/data/universidadesPeruData";
import { resolverUniversidadDeDocente } from "@/app/utils/docenteHelpers";
import { obtenerInicialesDocente } from "@/app/utils/portalFormatters";
import { useI18n } from "@/app/i18n/I18nProvider";
import {
  EXPLORER_LABELS,
  formatLabel,
  getAreaI18n,
  getCareerNameI18n,
} from "@/app/i18n/catalogTranslations";

interface PlanaDocenteExplorerProps {
  areasAcademicas: AreaAcademica[];
  facultades: FacultadUnmsm[];
  carreras: Carrera[];
  docentes: Docente[];
  busquedaDocentes: string;
  setBusquedaDocentes: (v: string) => void;
  adminAutenticado: boolean;
  setTabAdmin: (tab: AdminTabId) => void;
  navegar: (
    ruta: VistaPortal,
    opciones?: {
      carreraId?: CarreraId;
      noticiaId?: string;
      docenteCarrera?: "TODAS" | CarreraId;
      docenteUniversidad?: "TODAS" | string;
    }
  ) => void;
}

export function PlanaDocenteExplorer({
  areasAcademicas,
  facultades,
  carreras,
  docentes,
  busquedaDocentes,
  setBusquedaDocentes,
  adminAutenticado,
  setTabAdmin,
  navegar,
}: PlanaDocenteExplorerProps) {
  const { t, locale } = useI18n();
  const L = EXPLORER_LABELS[locale] || EXPLORER_LABELS.es;
  const [areaActivaId, setAreaActivaId] = useState<string | null>(null);
  const [universidadFiltro, setUniversidadFiltro] = useState<string>("TODAS");

  const univActiva = useMemo(
    () =>
      universidadFiltro === "TODAS"
        ? null
        : UNIVERSIDADES_PERU.find((u) => u.id === universidadFiltro) || null,
    [universidadFiltro]
  );

  const docentesFiltradosUniv = useMemo(
    () =>
      universidadFiltro === "TODAS"
        ? docentes
        : docentes.filter(
            (d) => resolverUniversidadDeDocente(d).id === universidadFiltro
          ),
    [docentes, universidadFiltro]
  );

  const universidadesConDocentes = useMemo(() => {
    const mapa = new Map<string, number>();
    for (const d of docentes) {
      const u = resolverUniversidadDeDocente(d);
      mapa.set(u.id, (mapa.get(u.id) || 0) + 1);
    }
    return UNIVERSIDADES_PERU.filter((u) => mapa.has(u.id)).map((u) => ({
      ...u,
      total: mapa.get(u.id) || 0,
    }));
  }, [docentes]);

  const areaActiva = useMemo(
    () => areasAcademicas.find((a) => a.id === areaActivaId) || null,
    [areasAcademicas, areaActivaId]
  );

  const carrerasDelArea = useMemo(
    () =>
      areaActivaId
        ? carreras.filter(
            (c) => resolverAreaIdDeCarrera(c, facultades) === areaActivaId
          )
        : [],
    [carreras, facultades, areaActivaId]
  );

  const irADocentes = (carreraId: "TODAS" | CarreraId) => {
    navegar("/docentes", {
      docenteCarrera: carreraId,
      docenteUniversidad: universidadFiltro,
    });
  };

  return (
    <section id="plana-docente" className="space-y-6 reveal-on-scroll">
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 border-l-4 border-l-[#002855] dark:border-l-blue-500 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-red-700 dark:text-red-400">
              {formatLabel(L.facultyDirEyebrow, { count: UNIVERSIDADES_PERU.length })}
            </span>
            <h2 className="text-2xl font-extrabold text-[#002855] dark:text-white">
              {areaActiva
                ? `${t("docentes.title")} — ${areaActiva.nombre}${univActiva ? ` (${univActiva.sigla})` : ""}`
                : univActiva
                ? `${t("docentes.title")} — ${univActiva.nombre}`
                : t("docentes.title")}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={busquedaDocentes}
                onChange={(e) => setBusquedaDocentes(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") irADocentes("TODAS");
                }}
                placeholder={t("docentes.searchPlaceholder")}
                className="w-full pl-10 pr-24 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#002855]"
              />
              <button
                type="button"
                onClick={() => irADocentes("TODAS")}
                className="absolute right-1.5 top-1.5 px-3 py-1 rounded-lg bg-[#002855] hover:bg-blue-900 text-white text-[11px] font-bold cursor-pointer"
              >
                {t("common.seeAll")}
              </button>
            </div>
            {adminAutenticado && (
              <button
                type="button"
                onClick={() => {
                  setTabAdmin("docentes_cms");
                  navegar("/admin");
                }}
                className="px-3.5 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-600 text-amber-800 dark:text-amber-300 hover:text-white border border-amber-300 dark:border-amber-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Docentes CMS</span>
              </button>
            )}
          </div>
        </div>

        {/* Filtro rápido por Universidad */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-500 dark:text-slate-400 mr-1">
              <Building2 className="w-3.5 h-3.5 text-[#002855] dark:text-blue-400" />
              {L.universityLabel}
            </span>
            <button
              type="button"
              onClick={() => setUniversidadFiltro("TODAS")}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                universidadFiltro === "TODAS"
                  ? "bg-[#002855] text-white shadow-xs"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              {L.allFem} ({docentes.length})
            </button>
            {universidadesConDocentes.slice(0, 6).map((u) => {
              const activa = universidadFiltro === u.id;
              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => setUniversidadFiltro(u.id)}
                  style={activa ? { backgroundColor: u.color_hex } : undefined}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer flex items-center gap-1 ${
                    activa
                      ? "text-white shadow-xs"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  {!activa && (
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: u.color_hex }}
                    />
                  )}
                  <span>{u.sigla}</span>
                  <span className="opacity-75">({u.total})</span>
                </button>
              );
            })}
          </div>

          <select
            value={universidadFiltro}
            onChange={(e) => setUniversidadFiltro(e.target.value)}
            aria-label="Filtrar docentes por universidad"
            className="sm:w-64 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-bold text-slate-800 dark:text-white focus:outline-none focus:border-[#002855]"
          >
            <option value="TODAS">{formatLabel(L.allUniversities, { count: UNIVERSIDADES_PERU.length })}</option>
            {UNIVERSIDADES_PERU.map((u) => {
              const cnt = docentes.filter(
                (d) => resolverUniversidadDeDocente(d).id === u.id
              ).length;
              return (
                <option key={u.id} value={u.id}>
                  {u.sigla} — {u.nombre} ({cnt})
                </option>
              );
            })}
          </select>
        </div>
      </div>

      {areaActiva && (
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
          <div className="flex flex-wrap items-center gap-1.5 font-bold">
            <button
              type="button"
              onClick={() => setAreaActivaId(null)}
              className="text-[#002855] dark:text-blue-300 hover:underline cursor-pointer"
            >
              {L.allAreas}
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#8B1515] dark:text-amber-300">
              {getAreaI18n(locale, areaActiva.id, areaActiva).nombre}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setAreaActivaId(null)}
            className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-[#002855] hover:text-white text-slate-700 dark:text-slate-200 font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{L.backToAreas}</span>
          </button>
        </div>
      )}

      {!areaActiva ? (
        /* NIVEL 1: ÁREAS ACADÉMICAS */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {areasAcademicas.map((area) => {
            const areaText = getAreaI18n(locale, area.id, area);
            const temaArea = obtenerTemaPorColor(area.color_tema);
            const carsArea = carreras.filter(
              (c) => resolverAreaIdDeCarrera(c, facultades) === area.id
            );
            const carsIds = new Set(carsArea.map((c) => c.id));
            const docsArea = docentesFiltradosUniv.filter((d) =>
              carsIds.has(d.carrera_id)
            );
            const univsArea = new Set(
              docsArea.map((d) => resolverUniversidadDeDocente(d).sigla)
            );

            return (
              <div
                key={area.id}
                onClick={() => setAreaActivaId(area.id)}
                className={`group rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 ${temaArea.cardHoverBorder} shadow-xs overflow-hidden cursor-pointer flex flex-col justify-between transition-all gpu-card`}
              >
                <div>
                  <div className={`h-2 w-full ${temaArea.headerBg}`} />
                  <div className="p-5 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold text-white ${temaArea.headerBg}`}
                      >
                        {t("areas.areaPrefix", { code: area.letra }).toUpperCase()}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${temaArea.badgeSoft}`}
                      >
                        {docsArea.length} {docsArea.length === 1 ? L.teacherSingular : L.teacherPlural}
                      </span>
                    </div>

                    <div>
                      <h3
                        className={`text-base font-extrabold text-[#002855] dark:text-white ${temaArea.groupHoverText} transition-colors`}
                      >
                        {areaText.nombre_corto}
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {carsArea.length} {L.programsShort}
                        {univsArea.size > 0
                          ? ` • ${univsArea.size} ${univsArea.size === 1 ? "univ." : "univs."}`
                          : ""}
                      </p>
                    </div>

                    <div className="flex items-center -space-x-2.5 pt-1 min-h-[40px]">
                      {docsArea.length > 0 ? (
                        docsArea.slice(0, 5).map((doc) => {
                          const u = resolverUniversidadDeDocente(doc);
                          return (
                            <div
                              key={doc.id}
                              className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-900 bg-slate-800 overflow-hidden shadow-xs flex items-center justify-center text-[11px] font-bold text-white"
                              title={`${doc.grado_academico} ${doc.nombre_completo} (${u.sigla})`}
                            >
                              {doc.foto_url ? (
                                <img
                                  src={doc.foto_url}
                                  alt={doc.nombre_completo}
                                  className="w-full h-full object-cover object-top"
                                />
                              ) : (
                                <span>{obtenerInicialesDocente(doc.nombre_completo)}</span>
                              )}
                            </div>
                          );
                        })
                      ) : (
                        <span className="text-[11px] text-slate-400 italic">
                          {L.readyForCms}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div
                  className={`px-5 py-3 bg-slate-50 dark:bg-slate-950/70 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-[#002855] dark:text-blue-300 ${temaArea.groupHoverText} transition-colors`}
                >
                  <span>{L.viewPrograms}</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* NIVEL 2: CARRERAS DEL ÁREA (DIRECTO, SIN FACULTADES INTERMEDIAS) */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {carrerasDelArea.map((car) => {
            const temaCar = obtenerTemaCarrera(car.id, car);
            const docentesCarrera = docentesFiltradosUniv.filter(
              (d) => d.carrera_id === car.id
            );
            const principalesCount = docentesCarrera.filter(
              (d) => d.categoria_docente === "Principal"
            ).length;
            const univsCarrera = Array.from(
              new Map(
                docentesCarrera.map((d) => {
                  const u = resolverUniversidadDeDocente(d);
                  return [u.id, u];
                })
              ).values()
            );

            return (
              <div
                key={car.id}
                onClick={() => irADocentes(car.id)}
                className={`group rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 ${temaCar.cardHoverBorder} shadow-xs overflow-hidden cursor-pointer flex flex-col justify-between transition-all gpu-card`}
              >
                <div>
                  <div className={`h-2 w-full ${temaCar.headerBg}`} />
                  <div className="p-5 space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold text-white ${temaCar.headerBg}`}
                      >
                        {car.codigo_escuela}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${temaCar.badgeSoft}`}
                      >
                        {docentesCarrera.length} {docentesCarrera.length === 1 ? "Catedrático" : "Catedráticos"}
                      </span>
                    </div>

                    <div>
                      <h3
                        className={`text-base font-extrabold text-[#002855] dark:text-white ${temaCar.groupHoverText} transition-colors flex items-start gap-1.5`}
                      >
                        <GraduationCap className={`w-4 h-4 ${temaCar.textAccent} shrink-0 mt-0.5`} />
                        <span>{getCareerNameI18n(locale, car.nombre)}</span>
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                        {formatLabel(L.principalsAndResearch, { count: principalesCount })}
                      </p>
                    </div>

                    {univsCarrera.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {univsCarrera.slice(0, 4).map((u) => (
                          <span
                            key={u.id}
                            className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold text-white"
                            style={{ backgroundColor: u.color_hex }}
                          >
                            {u.sigla}
                          </span>
                        ))}
                        {univsCarrera.length > 4 && (
                          <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200">
                            +{univsCarrera.length - 4}
                          </span>
                        )}
                      </div>
                    )}

                    <div className="flex items-center -space-x-2.5 pt-1 min-h-[40px]">
                      {docentesCarrera.length > 0 ? (
                        docentesCarrera.slice(0, 5).map((doc) => {
                          const u = resolverUniversidadDeDocente(doc);
                          return (
                            <div
                              key={doc.id}
                              className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-900 bg-slate-800 overflow-hidden shadow-xs flex items-center justify-center text-[11px] font-bold text-white"
                              title={`${doc.grado_academico} ${doc.nombre_completo} (${u.sigla})`}
                            >
                              {doc.foto_url ? (
                                <img
                                  src={doc.foto_url}
                                  alt={doc.nombre_completo}
                                  className="w-full h-full object-cover object-top"
                                />
                              ) : (
                                <span>{obtenerInicialesDocente(doc.nombre_completo)}</span>
                              )}
                            </div>
                          );
                        })
                      ) : (
                        <span className="text-[11px] text-slate-400 italic">
                          Disponible para agregar en CMS
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div
                  className={`px-5 py-3 bg-slate-50 dark:bg-slate-950/70 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-[#002855] dark:text-blue-300 ${temaCar.groupHoverText} transition-colors`}
                >
                  <span>{L.exploreTeachers}</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
