"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  Building2,
  ChevronRight,
  Edit3,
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
  resolverFacultadIdDeCarrera,
} from "@/app/data/unmsmEstructuraData";
import { obtenerInicialesDocente } from "@/app/utils/portalFormatters";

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
  const [areaActivaId, setAreaActivaId] = useState<string | null>(null);
  const [facultadActivaId, setFacultadActivaId] = useState<string | null>(null);

  const areaActiva = useMemo(
    () => areasAcademicas.find((a) => a.id === areaActivaId) || null,
    [areasAcademicas, areaActivaId]
  );

  const facultadActiva = useMemo(
    () => facultades.find((f) => f.id === facultadActivaId) || null,
    [facultades, facultadActivaId]
  );

  const facultadesDelArea = useMemo(
    () => (areaActivaId ? facultades.filter((f) => f.area_id === areaActivaId) : []),
    [facultades, areaActivaId]
  );

  const carrerasDeLaFacultad = useMemo(
    () =>
      facultadActivaId
        ? carreras.filter((c) => resolverFacultadIdDeCarrera(c) === facultadActivaId)
        : [],
    [carreras, facultadActivaId]
  );

  return (
    <section id="plana-docente" className="space-y-6 reveal-on-scroll">
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 border-l-4 border-l-[#002855] dark:border-l-blue-500 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-red-700 dark:text-red-400">
            Directorio Oficial de Cátedra e Investigación • MATHUB
          </span>
          <h2 className="text-2xl font-extrabold text-[#002855] dark:text-white">
            {facultadActiva
              ? `Plana Docente — ${facultadActiva.nombre}`
              : areaActiva
              ? `Plana Docente — ${areaActiva.nombre}`
              : "Plana Docente por Área, Facultad y Escuela Profesional"}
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
                if (e.key === "Enter") navegar("/docentes");
              }}
              placeholder="Filtrar catedrático o especialidad..."
              className="w-full pl-10 pr-20 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#002855]"
            />
            <button
              type="button"
              onClick={() => navegar("/docentes", { docenteCarrera: "TODAS" })}
              className="absolute right-1.5 top-1.5 px-3 py-1 rounded-lg bg-[#002855] hover:bg-blue-900 text-white text-[11px] font-bold cursor-pointer"
            >
              Ver Todos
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

      {(areaActiva || facultadActiva) && (
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
          <div className="flex flex-wrap items-center gap-1.5 font-bold">
            <button
              type="button"
              onClick={() => {
                setAreaActivaId(null);
                setFacultadActivaId(null);
              }}
              className="text-[#002855] dark:text-blue-300 hover:underline cursor-pointer"
            >
              Todas las Áreas
            </button>
            {areaActiva && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                <button
                  type="button"
                  onClick={() => setFacultadActivaId(null)}
                  className={`cursor-pointer ${
                    facultadActiva
                      ? "text-[#002855] dark:text-blue-300 hover:underline"
                      : "text-[#8B1515] dark:text-amber-300"
                  }`}
                >
                  {areaActiva.nombre}
                </button>
              </>
            )}
            {facultadActiva && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-[#8B1515] dark:text-amber-300">
                  {facultadActiva.nombre}
                </span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              if (facultadActiva) setFacultadActivaId(null);
              else setAreaActivaId(null);
            }}
            className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-[#002855] hover:text-white text-slate-700 dark:text-slate-200 font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{facultadActiva ? "Volver a Facultades" : "Volver a Áreas"}</span>
          </button>
        </div>
      )}

      {!areaActiva ? (
        /* NIVEL 1: ÁREAS ACADÉMICAS */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {areasAcademicas.map((area) => {
            const temaArea = obtenerTemaPorColor(area.color_tema);
            const facsArea = facultades.filter((f) => f.area_id === area.id);
            const carsIds = new Set(
              carreras
                .filter((c) => resolverAreaIdDeCarrera(c, facultades) === area.id)
                .map((c) => c.id)
            );
            const docsArea = docentes.filter((d) => carsIds.has(d.carrera_id));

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
                        ÁREA {area.letra}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${temaArea.badgeSoft}`}
                      >
                        {docsArea.length} Catedráticos
                      </span>
                    </div>

                    <div>
                      <h3
                        className={`text-base font-extrabold text-[#002855] dark:text-white ${temaArea.groupHoverText} transition-colors`}
                      >
                        {area.nombre_corto}
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {facsArea.length} Facultades • {carsIds.size} Escuelas
                      </p>
                    </div>

                    <div className="flex items-center -space-x-2.5 pt-1 min-h-[40px]">
                      {docsArea.length > 0 ? (
                        docsArea.slice(0, 5).map((doc) => (
                          <div
                            key={doc.id}
                            className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-900 bg-slate-800 overflow-hidden shadow-xs flex items-center justify-center text-[11px] font-bold text-white"
                            title={`${doc.grado_academico} ${doc.nombre_completo}`}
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
                        ))
                      ) : (
                        <span className="text-[11px] text-slate-400 italic">
                          Listo para registrar docentes en CMS
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div
                  className={`px-5 py-3 bg-slate-50 dark:bg-slate-950/70 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-[#002855] dark:text-blue-300 ${temaArea.groupHoverText} transition-colors`}
                >
                  <span>Explorar Facultades</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      ) : !facultadActiva ? (
        /* NIVEL 2: FACULTADES DEL ÁREA */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {facultadesDelArea.map((fac) => {
            const temaFac = obtenerTemaPorColor(fac.color_tema || areaActiva.color_tema);
            const escFac = carreras.filter((c) => resolverFacultadIdDeCarrera(c) === fac.id);
            const escIds = new Set(escFac.map((c) => c.id));
            const docsFac = docentes.filter((d) => escIds.has(d.carrera_id));
            const principales = docsFac.filter((d) => d.categoria_docente === "Principal").length;

            return (
              <div
                key={fac.id}
                onClick={() => setFacultadActivaId(fac.id)}
                className={`group rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 ${temaFac.cardHoverBorder} shadow-xs overflow-hidden cursor-pointer flex flex-col justify-between transition-all gpu-card`}
              >
                <div>
                  <div className={`h-2 w-full ${temaFac.headerBg}`} />
                  <div className="p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <span
                        className={`px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold text-white ${temaFac.headerBg}`}
                      >
                        {fac.codigo}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${temaFac.badgeSoft}`}
                      >
                        {docsFac.length} Catedráticos
                      </span>
                    </div>

                    <div>
                      <h3
                        className={`text-base font-extrabold text-[#002855] dark:text-white ${temaFac.groupHoverText} transition-colors flex items-start gap-1.5`}
                      >
                        <Building2 className={`w-4 h-4 ${temaFac.textAccent} shrink-0 mt-0.5`} />
                        <span>{fac.nombre}</span>
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                        {escFac.length} Escuelas • {principales} Principales
                      </p>
                    </div>

                    <div className="flex items-center -space-x-2.5 pt-1 min-h-[40px]">
                      {docsFac.length > 0 ? (
                        docsFac.slice(0, 5).map((doc) => (
                          <div
                            key={doc.id}
                            className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-900 bg-slate-800 overflow-hidden shadow-xs flex items-center justify-center text-[11px] font-bold text-white"
                            title={`${doc.grado_academico} ${doc.nombre_completo}`}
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
                        ))
                      ) : (
                        <span className="text-[11px] text-slate-400 italic">
                          Sin docentes registrados aún
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div
                  className={`px-5 py-3 bg-slate-50 dark:bg-slate-950/70 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-[#002855] dark:text-blue-300 ${temaFac.groupHoverText} transition-colors`}
                >
                  <span>Ver Escuelas ({escFac.length})</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* NIVEL 3: ESCUELAS PROFESIONALES DE LA FACULTAD (DISEÑO IDÉNTICO IMAGEN 3) */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {carrerasDeLaFacultad.map((car) => {
            const temaCar = obtenerTemaCarrera(car.id, car);
            const docentesEscuela = docentes.filter((d) => d.carrera_id === car.id);
            const principalesCount = docentesEscuela.filter(
              (d) => d.categoria_docente === "Principal"
            ).length;

            return (
              <div
                key={car.id}
                onClick={() => navegar("/docentes", { docenteCarrera: car.id })}
                className={`group rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 ${temaCar.cardHoverBorder} shadow-xs overflow-hidden cursor-pointer flex flex-col justify-between transition-all gpu-card`}
              >
                <div>
                  <div className={`h-2 w-full ${temaCar.headerBg}`} />
                  <div className="p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <span
                        className={`px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold text-white ${temaCar.headerBg}`}
                      >
                        {car.codigo_escuela}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${temaCar.badgeSoft}`}
                      >
                        {docentesEscuela.length} Catedráticos
                      </span>
                    </div>

                    <div>
                      <h3
                        className={`text-base font-extrabold text-[#002855] dark:text-white ${temaCar.groupHoverText} transition-colors`}
                      >
                        E.P. de {car.nombre}
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {principalesCount} Docentes Principales • Investigación RENACYT
                      </p>
                    </div>

                    <div className="flex items-center -space-x-2.5 pt-1 min-h-[40px]">
                      {docentesEscuela.length > 0 ? (
                        docentesEscuela.slice(0, 5).map((doc) => (
                          <div
                            key={doc.id}
                            className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-900 bg-slate-800 overflow-hidden shadow-xs flex items-center justify-center text-[11px] font-bold text-white"
                            title={`${doc.grado_academico} ${doc.nombre_completo}`}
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
                        ))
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
                  <span>Explorar Plana Docente</span>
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
