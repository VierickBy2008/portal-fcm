"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronDown,
  Download,
  ExternalLink,
  FolderGit2,
  Globe,
  Lightbulb,
  MapPin,
  Printer,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import type {
  AreaAcademica,
  Carrera,
  CarreraId,
  CursoMalla,
  DisenoPortadaId,
  FacultadUnmsm,
  VistaPortal,
} from "@/app/types/portal";
import { obtenerTemaCarrera } from "@/app/data/portalInitialData";
import {
  AREAS_UNMSM_INICIALES,
  FACULTADES_UNMSM_INICIALES,
  resolverAreaIdDeCarrera,
} from "@/app/data/unmsmEstructuraData";
import { obtenerOfertasPorCarrera } from "@/app/data/universidadesPeruData";

interface CarreraMallaViewProps {
  disenoActivo?: DisenoPortadaId;
  areasAcademicas?: AreaAcademica[];
  facultades?: FacultadUnmsm[];
  carreras: Carrera[];
  carreraSeleccionadaId: CarreraId;
  carreraActiva: Carrera;
  malla: CursoMalla[];
  cursosDeCarreraActiva: CursoMalla[];
  modoMalla: "acordeon" | "roadmap";
  setModoMalla: (modo: "acordeon" | "roadmap") => void;
  ciclosAbiertos: number[];
  toggleCicloAcordeon: (numCiclo: number) => void;
  adminAutenticado: boolean;
  navegar: (
    nuevaVista: VistaPortal,
    params?: {
      areaId?: string;
      facultadId?: string | null;
      carreraId?: CarreraId;
      noticiaId?: string;
      docenteCarrera?: "TODAS" | CarreraId;
      skipScroll?: boolean;
    }
  ) => void;
  handleDescargarMallaPDF: () => void;
  handleDescargarTripticoCarrera: () => void;
  handleDescargarPosterEstudios: () => void;
  onIrRepositorioCurso: (carreraId: CarreraId, ciclo: number | "TODOS", cursoId: string) => void;
  onEditarCarreraAdmin: (carreraId: CarreraId) => void;
}

export function CarreraMallaView({
  disenoActivo = "bento_moderno",
  areasAcademicas = AREAS_UNMSM_INICIALES,
  facultades = FACULTADES_UNMSM_INICIALES,
  carreras,
  carreraSeleccionadaId,
  carreraActiva,
  malla,
  cursosDeCarreraActiva,
  modoMalla,
  setModoMalla,
  ciclosAbiertos,
  toggleCicloAcordeon,
  adminAutenticado,
  navegar,
  handleDescargarMallaPDF,
  handleDescargarTripticoCarrera,
  handleDescargarPosterEstudios,
  onIrRepositorioCurso,
  onEditarCarreraAdmin,
}: CarreraMallaViewProps) {
  const esHarvard = disenoActivo === "harvard_editorial";
  const esAcademico = disenoActivo === "academico_moderno";
  const temaActivo = obtenerTemaCarrera(carreraActiva.id, carreraActiva);
  const areaActivaId = resolverAreaIdDeCarrera(carreraActiva, facultades);
  const areaActivaObj = areasAcademicas.find((a) => a.id === areaActivaId);
  const carrerasDelAreaActiva = useMemo(
    () =>
      carreras.filter(
        (c) => resolverAreaIdDeCarrera(c, facultades) === areaActivaId
      ),
    [carreras, facultades, areaActivaId]
  );

  const cursosPorCarrera = useMemo(() => {
    const mapa: Record<string, number> = {};
    for (const item of malla) {
      mapa[item.carrera_id] = (mapa[item.carrera_id] || 0) + 1;
    }
    return mapa;
  }, [malla]);

  // Oferta multiuniversitaria verificada (Perú)
  const ofertasUniversidades = useMemo(
    () => obtenerOfertasPorCarrera(carreraActiva),
    [carreraActiva]
  );
  const [universidadActivaId, setUniversidadActivaId] = useState<string>("unmsm");

  // Estado para el Resaltado Inteligente de Prerrequisitos (Hover en Desktop / Tap en Móvil)
  const [cursoHoverCodigo, setCursoHoverCodigo] = useState<string | null>(null);
  const [cursoFijadoCodigo, setCursoFijadoCodigo] = useState<string | null>(null);

  useEffect(() => {
    setUniversidadActivaId("unmsm");
    setCursoFijadoCodigo(null);
    setCursoHoverCodigo(null);
  }, [carreraSeleccionadaId]);

  const ofertaActiva =
    ofertasUniversidades.find((o) => o.universidad.id === universidadActivaId) ||
    ofertasUniversidades[0];
  const esUnmsm = ofertaActiva.universidad.id === "unmsm";

  const codigoActivo = cursoHoverCodigo || cursoFijadoCodigo;

  const relacionCursos = useMemo(() => {
    if (!codigoActivo) {
      return {
        cursoEnFoco: null as CursoMalla | null,
        prerrequisitosSet: new Set<string>(),
        desbloqueadosSet: new Set<string>(),
      };
    }
    const cursoEnFoco = cursosDeCarreraActiva.find((c) => c.codigo === codigoActivo) || null;
    const prerrequisitosSet = new Set<string>(cursoEnFoco?.prerequisitos || []);
    const desbloqueadosSet = new Set<string>(
      cursosDeCarreraActiva
        .filter((c) => c.prerequisitos.includes(codigoActivo))
        .map((c) => c.codigo)
    );
    return { cursoEnFoco, prerrequisitosSet, desbloqueadosSet };
  }, [codigoActivo, cursosDeCarreraActiva]);

  const ciclosLista = useMemo(() => {
    if (cursosDeCarreraActiva.length === 0) {
      return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    }
    const unicos = Array.from(new Set(cursosDeCarreraActiva.map((c) => c.ciclo))).sort((a, b) => a - b);
    const maxC = unicos[unicos.length - 1] || 10;
    if (maxC > 10) return unicos;
    const credC9 = cursosDeCarreraActiva
      .filter((c) => c.ciclo === 9)
      .reduce((acc, c) => acc + c.creditos, 0);
    if (maxC === 9 && credC9 >= 30) {
      return [1, 2, 3, 4, 5, 6, 7, 8, 9];
    }
    return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  }, [cursosDeCarreraActiva]);

  const handleToggleFijarCurso = (codigo: string) => {
    setCursoFijadoCodigo((prev) => (prev === codigo ? null : codigo));
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8 view-transition-gpu">
      {/* Navegador Directo Área -> Carrera Profesional */}
      <div
        className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-3 print:hidden ${
          esHarvard
            ? "rounded-none border-t-4 border-t-[#8B1515]"
            : esAcademico
            ? `rounded-2xl border-l-4 ${temaActivo.borderAccent}`
            : "rounded-2xl"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800 text-xs">
          <div className="flex flex-wrap items-center gap-1.5 font-bold">
            <button
              type="button"
              onClick={() => navegar("/")}
              className="text-slate-500 dark:text-slate-400 hover:text-[#002855] dark:hover:text-blue-300 hover:underline cursor-pointer"
            >
              Inicio MATHUB
            </button>
            <span className="text-slate-400">/</span>
            {areaActivaObj && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    navegar("/areas/[id]", {
                      areaId: areaActivaObj.id,
                      facultadId: null,
                    })
                  }
                  className="text-[#002855] dark:text-blue-300 hover:underline cursor-pointer"
                >
                  Área {areaActivaObj.letra}: {areaActivaObj.nombre_corto}
                </button>
                <span className="text-slate-400">/</span>
              </>
            )}
            <span className="text-[#8B1515] dark:text-amber-300">
              {carreraActiva.nombre}
            </span>
          </div>
          {areaActivaObj && (
            <button
              type="button"
              onClick={() =>
                navegar("/areas/[id]", {
                  areaId: areaActivaObj.id,
                  facultadId: null,
                })
              }
              className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-[#002855] hover:text-white text-slate-700 dark:text-slate-200 text-[11px] font-bold cursor-pointer transition-colors"
            >
              ← Ver Carreras del Área {areaActivaObj.letra}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div>
            <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1">
              1. Área Académica
            </label>
            <select
              value={areaActivaId}
              onChange={(e) => {
                const newAreaId = e.target.value;
                const firstCar = carreras.find(
                  (c) => resolverAreaIdDeCarrera(c, facultades) === newAreaId
                );
                if (firstCar) {
                  setCursoFijadoCodigo(null);
                  setCursoHoverCodigo(null);
                  navegar("/carreras/[id]", {
                    carreraId: firstCar.id,
                    skipScroll: true,
                  });
                }
              }}
              className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 font-bold text-slate-900 dark:text-white"
            >
              {areasAcademicas.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.nombre}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1">
              2. Carrera Profesional ({carrerasDelAreaActiva.length})
            </label>
            <select
              value={carreraSeleccionadaId}
              onChange={(e) => {
                setCursoFijadoCodigo(null);
                setCursoHoverCodigo(null);
                navegar("/carreras/[id]", {
                  carreraId: e.target.value,
                  skipScroll: true,
                });
              }}
              className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 font-bold text-slate-900 dark:text-white"
            >
              {carrerasDelAreaActiva.map((c) => {
                const nUniv = obtenerOfertasPorCarrera(c).length;
                return (
                  <option key={c.id} value={c.id}>
                    {c.nombre} ({nUniv}{" "}
                    {nUniv === 1 ? "universidad" : "universidades"})
                  </option>
                );
              })}
            </select>
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {carrerasDelAreaActiva.map((c) => {
              const count = cursosPorCarrera[c.id] || 0;
              const temaTab = obtenerTemaCarrera(c.id, c);
              const esActiva = carreraSeleccionadaId === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setCursoFijadoCodigo(null);
                    setCursoHoverCodigo(null);
                    navegar("/carreras/[id]", {
                      carreraId: c.id,
                      skipScroll: true,
                    });
                  }}
                  className={`shrink-0 px-3.5 py-2 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer gpu-btn ${
                    esHarvard ? "rounded-none uppercase tracking-wider" : "rounded-xl"
                  } ${
                    esActiva
                      ? esHarvard
                        ? "bg-[#8B1515] text-white shadow-md border-b-2 border-amber-400"
                        : temaTab.tabActive
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  <span>{c.nombre}</span>
                  {count > 0 && (
                    <span
                      className={`px-2 py-0.5 text-[10px] ${esHarvard ? "rounded-none" : "rounded-full"} ${
                        esActiva
                          ? esHarvard
                            ? "bg-amber-400 text-slate-950 font-bold"
                            : temaTab.tabPillActive
                          : "bg-slate-300 dark:bg-slate-700 text-slate-800 dark:text-slate-200"
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
            <span>
              {areaActivaObj ? `Área ${areaActivaObj.letra}` : "Área"} •{" "}
              {ofertasUniversidades.length}{" "}
              {ofertasUniversidades.length === 1
                ? "universidad registrada"
                : "universidades registradas"}
            </span>
            <strong className={temaActivo.textAccent}>
              /carreras/{carreraActiva.id}
            </strong>
          </div>
        </div>
      </div>

      {/* SELECTOR MULTIUNIVERSITARIO DEL PERÚ */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-sm space-y-3 print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#002855]/10 dark:bg-blue-500/20 text-[#002855] dark:text-blue-300 flex items-center justify-center shrink-0">
              <Building2 className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-xs sm:text-sm font-extrabold text-[#002855] dark:text-white leading-tight">
                Comparar esta carrera en universidades del Perú
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Selecciona una universidad para ver cómo presenta{" "}
                <strong>{carreraActiva.nombre}</strong>, su enfoque y enlace oficial.
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            {ofertasUniversidades.length}{" "}
            {ofertasUniversidades.length === 1 ? "opción" : "opciones"}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {ofertasUniversidades.map((oferta) => {
            const seleccionada =
              oferta.universidad.id === ofertaActiva.universidad.id;
            return (
              <button
                key={oferta.universidad.id}
                type="button"
                onClick={() => setUniversidadActivaId(oferta.universidad.id)}
                style={
                  seleccionada
                    ? {
                        backgroundColor: oferta.universidad.color_hex,
                        borderColor: oferta.universidad.color_hex,
                      }
                    : undefined
                }
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-2 cursor-pointer gpu-btn ${
                  seleccionada
                    ? "text-white shadow-md scale-[1.01]"
                    : "bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-500"
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0 border border-white/50"
                  style={{
                    backgroundColor: seleccionada
                      ? "#FFFFFF"
                      : oferta.universidad.color_hex,
                  }}
                />
                <span>{oferta.universidad.sigla}</span>
                {oferta.tiene_malla_local && (
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-wide ${
                      seleccionada
                        ? "bg-white/20 text-white"
                        : "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300"
                    }`}
                  >
                    Malla
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* ENCABEZADO DE LA CARRERA CON COLOR PROPIO POR UNIVERSIDAD / CARRERA */}
      <section
        className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden ${
          esHarvard
            ? "rounded-none border-t-4 border-t-[#8B1515]"
            : esAcademico
            ? `rounded-2xl border-t-4 ${esUnmsm ? temaActivo.borderAccent : "border-slate-300 dark:border-slate-700"}`
            : "rounded-3xl"
        }`}
      >
        {esUnmsm ? (
          <>
            <div
              className={`${
                esHarvard
                  ? "bg-gradient-to-r from-[#8B1515] via-[#2b070c] to-[#002855] border-b-4 border-amber-400"
                  : `${temaActivo.headerBg} border-b-4 ${temaActivo.borderAccent}`
              } text-white px-6 sm:px-8 py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6`}
            >
              <div className="space-y-2 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3 py-1 rounded bg-black/25 text-white text-xs font-mono font-bold border border-white/20">
                    UNMSM · {carreraActiva.codigo_escuela}
                  </span>
                  <span className="px-2.5 py-1 rounded bg-white/15 text-amber-200 text-[11px] font-bold border border-white/20">
                    Plan de Estudios {carreraActiva.plan_estudios_anio || "2026"}
                  </span>
                  <span className="text-xs text-white/90 font-medium">
                    {ciclosLista.length} Ciclos Académicos • {cursosDeCarreraActiva.length} Asignaturas Registradas
                  </span>
                </div>
                <h1
                  className={`text-2xl sm:text-4xl font-bold text-white ${
                    esHarvard ? "font-harvard-serif tracking-tight" : ""
                  }`}
                >
                  {carreraActiva.nombre}
                </h1>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                  {carreraActiva.descripcion}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 print:hidden">
                <button
                  onClick={handleDescargarMallaPDF}
                  className={`px-5 py-3.5 bg-white text-slate-900 hover:bg-slate-100 font-bold text-xs sm:text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer gpu-btn ${
                    esHarvard ? "rounded-none uppercase tracking-wider" : "rounded-xl"
                  }`}
                >
                  <Download className={`w-4 h-4 ${temaActivo.textAccent}`} />
                  <span>📥 Descargar Malla Curricular (PDF)</span>
                </button>
                <button
                  onClick={() => onIrRepositorioCurso(carreraActiva.id, "TODOS", "TODOS")}
                  className={`px-4 py-2.5 bg-black/20 hover:bg-black/30 text-white text-xs font-semibold flex items-center justify-center gap-2 border border-white/25 cursor-pointer gpu-btn ${
                    esHarvard ? "rounded-none uppercase tracking-wider" : "rounded-xl"
                  }`}
                >
                  <FolderGit2 className="w-4 h-4 text-white" />
                  <span>Ir al Repositorio de {carreraActiva.nombre}</span>
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
              <div className="md:col-span-2 space-y-1.5">
                <h3 className={`text-xs font-bold uppercase tracking-wider ${temaActivo.textAccent}`}>
                  Perfil del Egresado (UNMSM)
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {carreraActiva.perfil_egreso}
                </p>
              </div>
              <div
                className={`bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 p-4 space-y-1.5 text-xs ${
                  esHarvard ? "rounded-none border-l-4 border-l-[#8B1515]" : "rounded-2xl"
                }`}
              >
                <p className={`font-bold uppercase ${temaActivo.textAccent}`}>Grados y Títulos Oficiales</p>
                <p className="text-slate-600 dark:text-slate-400">
                  Grado: <strong className="text-slate-900 dark:text-white">{carreraActiva.grado_academico}</strong>
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  Título: <strong className="text-slate-900 dark:text-white">{carreraActiva.titulo_profesional}</strong>
                </p>
              </div>
            </div>
          </>
        ) : (
          <>
            <div
              className="text-white px-6 sm:px-8 py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b-4 border-white/25"
              style={{
                background: `linear-gradient(120deg, ${ofertaActiva.universidad.color_hex} 0%, #0f172a 100%)`,
              }}
            >
              <div className="space-y-2.5 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded bg-white/20 text-white text-xs font-mono font-bold border border-white/25">
                    {ofertaActiva.universidad.sigla}
                  </span>
                  <span className="px-2.5 py-1 rounded bg-black/25 text-white text-[11px] font-bold border border-white/20">
                    {ofertaActiva.universidad.tipo}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-black/25 text-white/95 text-[11px] font-semibold border border-white/15">
                    <MapPin className="w-3 h-3" />
                    {ofertaActiva.universidad.ciudad}
                  </span>
                  {ofertaActiva.nota_equivalencia && (
                    <span className="px-2.5 py-1 rounded bg-amber-400 text-slate-950 text-[11px] font-extrabold">
                      {ofertaActiva.nota_equivalencia}
                    </span>
                  )}
                </div>
                <h1 className="text-2xl sm:text-4xl font-bold text-white">
                  {ofertaActiva.nombre_programa}
                </h1>
                <p className="text-xs sm:text-sm text-white/90 font-medium">
                  {ofertaActiva.universidad.nombre}
                  {ofertaActiva.unidad_academica
                    ? ` • ${ofertaActiva.unidad_academica}`
                    : ""}
                </p>
                {ofertaActiva.nombre_programa.toLowerCase() !==
                  carreraActiva.nombre.toLowerCase() && (
                  <p className="text-[11px] text-amber-200 font-semibold">
                    Comparada dentro de MATHUB junto con: {carreraActiva.nombre}
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 print:hidden">
                <a
                  href={ofertaActiva.url_oficial}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 font-bold text-xs sm:text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer gpu-btn"
                >
                  <ExternalLink className="w-4 h-4 text-[#002855]" />
                  <span>Ir al portal oficial de {ofertaActiva.universidad.sigla}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setUniversidadActivaId("unmsm")}
                  className="px-4 py-2.5 rounded-xl bg-black/25 hover:bg-black/35 text-white text-xs font-semibold flex items-center justify-center gap-2 border border-white/25 cursor-pointer gpu-btn"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                  <span>Ver malla interactiva cargada (UNMSM)</span>
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 bg-white dark:bg-slate-900">
              <div className="md:col-span-2 space-y-3">
                <div className="space-y-1.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#002855] dark:text-blue-300">
                    Enfoque de la carrera en {ofertaActiva.universidad.sigla}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {ofertaActiva.enfoque}
                  </p>
                </div>
                <div className="rounded-2xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/80 dark:bg-amber-950/30 p-4 text-xs text-amber-950 dark:text-amber-200 leading-relaxed">
                  <strong>Estado del plan de estudios:</strong> La malla detallada ciclo por ciclo de{" "}
                  <strong>{ofertaActiva.universidad.sigla}</strong> está en proceso de indexación.
                  Para evitar datos inexactos o desactualizados, revisa la estructura curricular,
                  pensiones y modalidades de admisión directamente en su{" "}
                  <a
                    href={ofertaActiva.url_oficial}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-bold"
                  >
                    sitio web oficial
                  </a>
                  .
                </div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 space-y-2 text-xs">
                <p className="font-bold uppercase text-[#002855] dark:text-blue-300">
                  Ficha Verificada
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  Institución:{" "}
                  <strong className="text-slate-900 dark:text-white">
                    {ofertaActiva.universidad.nombre}
                  </strong>
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  Gestión:{" "}
                  <strong className="text-slate-900 dark:text-white">
                    Universidad {ofertaActiva.universidad.tipo}
                  </strong>
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  Sede principal:{" "}
                  <strong className="text-slate-900 dark:text-white">
                    {ofertaActiva.universidad.ciudad}
                  </strong>
                </p>
                {ofertaActiva.unidad_academica && (
                  <p className="text-slate-600 dark:text-slate-400">
                    Unidad:{" "}
                    <strong className="text-slate-900 dark:text-white">
                      {ofertaActiva.unidad_academica}
                    </strong>
                  </p>
                )}
                <p className="text-slate-600 dark:text-slate-400 pt-1 border-t border-slate-200 dark:border-slate-700">
                  <a
                    href={ofertaActiva.universidad.sitio_web}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#002855] dark:text-blue-300 font-bold hover:underline"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    {ofertaActiva.universidad.sitio_web.replace(/^https?:\/\//, "")}
                  </a>
                </p>
              </div>
            </div>
          </>
        )}
      </section>

      {esUnmsm && (
        <>

      {/* SECCIÓN A 2 COLUMNAS: PERFIL / CAMPO LABORAL + BOTÓN TRÍPTICO PDF Y FOTO REFERENCIAL */}
      <section
        className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm ${
          esHarvard ? "rounded-none border-t-4 border-t-[#002855]" : "rounded-3xl"
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <span className={`text-xs font-bold uppercase tracking-wider ${temaActivo.textAccent}`}>
                Proyección Profesional e Investigación • UNMSM
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#002855] dark:text-white mt-1">
                ¿En qué consiste la carrera de {carreraActiva.nombre}?
              </h2>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg border shrink-0 mt-0.5 ${temaActivo.iconWrap}`}>
                  <Target className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-[#002855] dark:text-white">Visión y Perfil Académico</h4>
                  <p>{carreraActiva.vision_carrera}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg border shrink-0 mt-0.5 ${temaActivo.iconWrap}`}>
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-[#002855] dark:text-white">
                    Campo Laboral y Desempeño Profesional
                  </h4>
                  <p>{carreraActiva.campo_laboral}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg border shrink-0 mt-0.5 ${temaActivo.iconWrap}`}>
                  <Lightbulb className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-[#002855] dark:text-white">
                    ¿Por qué estudiar {carreraActiva.nombre} en San Marcos?
                  </h4>
                  <p>{carreraActiva.por_que_estudiar}</p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3 print:hidden">
              <button
                onClick={handleDescargarTripticoCarrera}
                className={`px-5 py-3.5 rounded-xl ${temaActivo.badgeSolid} font-bold text-xs sm:text-sm shadow-md flex items-center gap-2.5 border cursor-pointer gpu-btn`}
              >
                <Download className="w-4 h-4 text-white" />
                <span>📥 Descargar Tríptico de la Carrera (PDF)</span>
              </button>

              <button
                onClick={handleDescargarPosterEstudios}
                className="px-5 py-3.5 rounded-xl bg-[#002855] hover:bg-[#001c3d] text-white font-bold text-xs sm:text-sm shadow-md flex items-center gap-2.5 border border-[#002855] cursor-pointer gpu-btn"
              >
                <Download className="w-4 h-4 text-red-400" />
                <span>📊 Descargar Póster de Estudios (PDF)</span>
              </button>

              {carreraActiva.triptico_pdf_url && (
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg">
                  ✓ Tríptico oficial sincronizado
                </span>
              )}
              {carreraActiva.poster_pdf_url && (
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg">
                  ✓ Póster oficial sincronizado
                </span>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <img
              src={carreraActiva.imagen_referencial_url}
              alt={`Estudiantes de ${carreraActiva.nombre} - UNMSM`}
              className="w-full h-72 sm:h-80 lg:h-96 object-cover rounded-xl shadow-md border border-slate-200 dark:border-slate-800"
            />
            <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500 px-1">
              <span>
                <strong className={temaActivo.textAccent}>{carreraActiva.nombre}</strong> • UNMSM
              </span>
              {adminAutenticado && (
                <button
                  onClick={() => onEditarCarreraAdmin(carreraActiva.id)}
                  className={`${temaActivo.textAccent} font-bold hover:underline print:hidden cursor-pointer`}
                >
                  Cambiar imagen / PDF en /admin →
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* MALLA CURRICULAR INTERACTIVA CON RESALTADO DE PRERREQUISITOS (PILAR 5) */}
      <section className="space-y-5">
        <div
          className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4 print:hidden ${
            esHarvard ? "rounded-none border-t-4 border-t-[#8B1515]" : "rounded-2xl"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2
                className={`text-lg sm:text-xl font-bold text-[#002855] dark:text-white flex items-center gap-2 ${
                  esHarvard ? "font-harvard-serif text-2xl" : ""
                }`}
              >
                <span>
                  Malla Curricular de {carreraActiva.nombre} — Plan {carreraActiva.plan_estudios_anio || "2026"} (Ciclo {ciclosLista[0]} al Ciclo {ciclosLista[ciclosLista.length - 1]})
                </span>
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Pasa el cursor o haz clic sobre cualquier asignatura para iluminar su cadena de prerrequisitos y los cursos futuros que desbloquea.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setModoMalla("acordeon")}
                className={`px-3.5 py-2 text-xs font-bold border cursor-pointer gpu-btn ${
                  esHarvard ? "rounded-none uppercase tracking-wider" : "rounded-xl"
                } ${
                  modoMalla === "acordeon"
                    ? esHarvard
                      ? "bg-[#8B1515] text-white border-[#8B1515]"
                      : `${temaActivo.badgeSolid}`
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700"
                }`}
              >
                Vista Acordeón
              </button>
              <button
                onClick={() => setModoMalla("roadmap")}
                className={`px-3.5 py-2 text-xs font-bold border cursor-pointer gpu-btn ${
                  esHarvard ? "rounded-none uppercase tracking-wider" : "rounded-xl"
                } ${
                  modoMalla === "roadmap"
                    ? esHarvard
                      ? "bg-[#8B1515] text-white border-[#8B1515]"
                      : `${temaActivo.badgeSolid}`
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700"
                }`}
              >
                Vista Columnas / Roadmap
              </button>
              <button
                onClick={handleDescargarMallaPDF}
                className={`px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer gpu-btn ${
                  esHarvard ? "rounded-none uppercase tracking-wider" : "rounded-xl"
                }`}
              >
                <Printer className="w-3.5 h-3.5" /> Exportar Malla PDF
              </button>
            </div>
          </div>

          {/* LEYENDA VISUAL EXPLICATIVA DE PRERREQUISITOS */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 font-bold text-[#002855] dark:text-blue-300">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Mapa Interactivo:</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-400 dark:border-blue-600 text-[#002855] dark:text-blue-200 font-semibold text-[11px]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#002855] dark:bg-blue-400" />
                Curso seleccionado
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-500 text-emerald-800 dark:text-emerald-300 font-semibold text-[11px]">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                ⬅ Prerrequisito Previo (Requerido)
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/60 border border-amber-500 text-amber-800 dark:text-amber-300 font-semibold text-[11px]">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                ➡ Curso Futuro Desbloqueado
              </span>
            </div>

            {relacionCursos.cursoEnFoco && (
              <div className="flex items-center gap-2 px-3 py-1 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-[11px] font-semibold shadow-sm">
                <span className="font-mono text-amber-300 font-bold">
                  [{relacionCursos.cursoEnFoco.codigo}]
                </span>
                <span>
                  Requiere:{" "}
                  <strong className="text-emerald-300 font-mono">
                    {relacionCursos.cursoEnFoco.prerequisitos.length > 0
                      ? `[${relacionCursos.cursoEnFoco.prerequisitos.join(", ")}]`
                      : "Ninguno"}
                  </strong>{" "}
                  • Desbloquea:{" "}
                  <strong className="text-amber-300">
                    {relacionCursos.desbloqueadosSet.size}{" "}
                    {relacionCursos.desbloqueadosSet.size === 1 ? "curso futuro" : "cursos futuros"}
                  </strong>
                </span>
                {cursoFijadoCodigo && (
                  <button
                    type="button"
                    onClick={() => {
                      setCursoFijadoCodigo(null);
                      setCursoHoverCodigo(null);
                    }}
                    className="ml-1 p-0.5 rounded hover:bg-white/20 text-slate-300 hover:text-white cursor-pointer"
                    title="Limpiar selección"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {modoMalla === "acordeon" ? (
          <div className="space-y-4">
            {ciclosLista.map((numCiclo) => {
              const cursosCiclo = cursosDeCarreraActiva.filter((c) => c.ciclo === numCiclo);
              const totalCreditos = cursosCiclo.reduce((acc, c) => acc + c.creditos, 0);
              const abierto = ciclosAbiertos.includes(numCiclo);
              return (
                <div
                  key={numCiclo}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden"
                >
                  <button
                    onClick={() => toggleCicloAcordeon(numCiclo)}
                    className={`w-full px-5 py-4 flex items-center justify-between ${temaActivo.cycleBtn} text-white transition-colors cursor-pointer`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`px-3 py-1 rounded-lg text-xs font-bold ${temaActivo.cyclePill} shadow-sm border border-white/20`}
                      >
                        CICLO {numCiclo}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-white">
                        {cursosCiclo.length} Asignaturas
                      </span>
                      <span className="text-xs text-white/85 font-mono">
                        • {totalCreditos.toFixed(1)} Créditos
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-white transition-transform duration-300 ${
                        abierto ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div className={`accordion-grid-gpu ${abierto ? "is-open" : "is-closed"}`}>
                    <div className="accordion-inner-gpu">
                      <div className="p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 bg-slate-50/70 dark:bg-slate-950/40">
                      {cursosCiclo.map((cur) => {
                        const esEnFoco = codigoActivo === cur.codigo;
                        const esPrereq = relacionCursos.prerrequisitosSet.has(cur.codigo);
                        const esDesbloqueado = relacionCursos.desbloqueadosSet.has(cur.codigo);
                        const atenuado = Boolean(codigoActivo && !esEnFoco && !esPrereq && !esDesbloqueado);
                        const desbloqueaCount = cursosDeCarreraActiva.filter((x) =>
                          x.prerequisitos.includes(cur.codigo)
                        ).length;

                        let cardClasses = `border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 ${temaActivo.cardHoverBorder}`;
                        if (esEnFoco) {
                          cardClasses =
                            "border-[#002855] dark:border-blue-400 bg-blue-50/60 dark:bg-blue-950/40 ring-2 ring-[#002855]/30 dark:ring-blue-400/40 shadow-xl scale-[1.015] z-10";
                        } else if (esPrereq) {
                          cardClasses =
                            "border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40 ring-2 ring-emerald-500/35 shadow-lg scale-[1.01] z-10";
                        } else if (esDesbloqueado) {
                          cardClasses =
                            "border-amber-500 bg-amber-50/80 dark:bg-amber-950/40 ring-2 ring-amber-500/35 shadow-lg scale-[1.01] z-10";
                        }

                        return (
                          <div
                            key={cur.id}
                            onMouseEnter={() => setCursoHoverCodigo(cur.codigo)}
                            onMouseLeave={() => setCursoHoverCodigo(null)}
                            onClick={() => handleToggleFijarCurso(cur.codigo)}
                            className={`rounded-xl border-2 p-4 flex flex-col justify-between gap-3 shadow-sm cursor-pointer transform-gpu transition-all duration-300 ${cardClasses} ${
                              atenuado ? "opacity-40" : "opacity-100"
                            }`}
                          >
                            <div className="space-y-2">
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className={`font-mono text-xs font-bold px-2.5 py-0.5 rounded border ${temaActivo.badgeSoft}`}
                                >
                                  {cur.codigo}
                                </span>
                                <div className="flex items-center gap-1.5">
                                  <span
                                    className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                                      cur.tipo_curso === "O"
                                        ? "bg-slate-900 text-white dark:bg-slate-800 dark:text-slate-100 dark:border dark:border-slate-700"
                                        : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700"
                                    }`}
                                  >
                                    {cur.tipo_curso === "O" ? "Obligatorio" : "Electivo"}
                                  </span>
                                  <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                                    {cur.creditos.toFixed(1)} cr.
                                  </span>
                                </div>
                              </div>

                              <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white leading-snug">
                                {cur.nombre_curso}
                              </h4>

                              {/* Insignia interactiva de estado de relación */}
                              {(esEnFoco || esPrereq || esDesbloqueado) && (
                                <div className="pt-0.5">
                                  {esEnFoco && (
                                    <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-[#002855] dark:bg-blue-600 text-white shadow-2xs">
                                      Requiere:{" "}
                                      {cur.prerequisitos.length > 0
                                        ? `[${cur.prerequisitos.join(", ")}]`
                                        : "Ninguno"}{" "}
                                      • Desbloquea: {desbloqueaCount}{" "}
                                      {desbloqueaCount === 1 ? "curso futuro" : "cursos futuros"}
                                    </span>
                                  )}
                                  {esPrereq && (
                                    <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-emerald-600 text-white shadow-2xs">
                                      ⬅ Prerrequisito previo requerido
                                    </span>
                                  )}
                                  {esDesbloqueado && (
                                    <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-amber-500 text-slate-950 shadow-2xs">
                                      ➡ Desbloqueado por [{codigoActivo}]
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>

                            <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
                              <span className="text-slate-600 dark:text-slate-400">
                                Pre-req:{" "}
                                <strong className="text-slate-900 dark:text-slate-200 font-mono">
                                  {cur.prerequisitos.length > 0 ? cur.prerequisitos.join(", ") : "Ninguno"}
                                </strong>
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onIrRepositorioCurso(carreraActiva.id, cur.ciclo, cur.id);
                                }}
                                className={`${temaActivo.textAccent} dark:text-blue-300 hover:underline font-bold cursor-pointer`}
                              >
                                Materiales →
                              </button>
                            </div>
                          </div>
                        );
                      })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {ciclosLista.map((numCiclo) => {
              const cursosCiclo = cursosDeCarreraActiva.filter((c) => c.ciclo === numCiclo);
              const totalCred = cursosCiclo.reduce((acc, c) => acc + c.creditos, 0);
              return (
                <div
                  key={numCiclo}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden flex flex-col"
                >
                  <div
                    className={`${temaActivo.cycleBtn} text-white px-4 py-2.5 flex items-center justify-between border-b-2 ${temaActivo.borderAccent}`}
                  >
                    <span className="text-xs font-bold">CICLO {numCiclo}</span>
                    <span className="text-[11px] font-mono text-white/90">{totalCred.toFixed(0)} cr.</span>
                  </div>
                  <div className="p-3 space-y-2.5 flex-1 bg-slate-50/50 dark:bg-slate-950/40">
                    {cursosCiclo.map((cur) => {
                      const esEnFoco = codigoActivo === cur.codigo;
                      const esPrereq = relacionCursos.prerrequisitosSet.has(cur.codigo);
                      const esDesbloqueado = relacionCursos.desbloqueadosSet.has(cur.codigo);
                      const atenuado = Boolean(codigoActivo && !esEnFoco && !esPrereq && !esDesbloqueado);

                      let miniClass =
                        "bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700/80";
                      if (esEnFoco) {
                        miniClass =
                          "border-[#002855] dark:border-blue-400 bg-blue-50 dark:bg-blue-950/60 ring-2 ring-blue-500/40 scale-[1.02]";
                      } else if (esPrereq) {
                        miniClass =
                          "border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40 ring-2 ring-emerald-500/40 scale-[1.02]";
                      } else if (esDesbloqueado) {
                        miniClass =
                          "border-amber-500 bg-amber-50/80 dark:bg-amber-950/40 ring-2 ring-amber-500/40 scale-[1.02]";
                      }

                      return (
                        <div
                          key={cur.id}
                          onMouseEnter={() => setCursoHoverCodigo(cur.codigo)}
                          onMouseLeave={() => setCursoHoverCodigo(null)}
                          onClick={() => handleToggleFijarCurso(cur.codigo)}
                          className={`p-2.5 rounded-xl border-2 shadow-xs space-y-1 cursor-pointer transform-gpu transition-all duration-300 ${miniClass} ${
                            atenuado ? "opacity-40" : "opacity-100"
                          }`}
                        >
                          <div className="flex items-center justify-between text-[10px]">
                            <span className={`font-mono font-bold ${temaActivo.textAccent} dark:text-blue-300`}>
                              {cur.codigo}
                            </span>
                            <span className="font-semibold text-slate-600 dark:text-slate-400">
                              {cur.creditos.toFixed(1)} cr.
                            </span>
                          </div>
                          <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                            {cur.nombre_curso}
                          </p>
                          {cur.prerequisitos.length > 0 && (
                            <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                              Pre: {cur.prerequisitos.join(", ")}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
        </>
      )}

      {/* TABLA COMPARATIVA DE UNIVERSIDADES DEL PERÚ */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#002855] dark:text-white">
              Comparativa de {carreraActiva.nombre} en el Perú
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Haz clic en cualquier fila para cambiar la ficha superior y revisar el enfoque o portal oficial de cada universidad.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold">
            {ofertasUniversidades.length}{" "}
            {ofertasUniversidades.length === 1 ? "universidad" : "universidades"}
          </span>
        </div>

        <div className="overflow-x-auto -mx-2 px-2">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="py-2.5 pr-4 font-extrabold">Universidad</th>
                <th className="py-2.5 px-3 font-extrabold">Tipo</th>
                <th className="py-2.5 px-3 font-extrabold">Ciudad</th>
                <th className="py-2.5 px-3 font-extrabold">Nombre del programa</th>
                <th className="py-2.5 px-3 font-extrabold">Malla en MATHUB</th>
                <th className="py-2.5 pl-3 font-extrabold text-right">Portal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {ofertasUniversidades.map((oferta) => {
                const activa =
                  oferta.universidad.id === ofertaActiva.universidad.id;
                return (
                  <tr
                    key={oferta.universidad.id}
                    onClick={() => setUniversidadActivaId(oferta.universidad.id)}
                    className={`cursor-pointer transition-colors ${
                      activa
                        ? "bg-blue-50/80 dark:bg-blue-950/30"
                        : "hover:bg-slate-50 dark:hover:bg-slate-800/60"
                    }`}
                  >
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{
                            backgroundColor: oferta.universidad.color_hex,
                          }}
                        />
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white leading-tight">
                            {oferta.universidad.sigla}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
                            {oferta.universidad.nombre}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          oferta.universidad.tipo === "Pública"
                            ? "bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200"
                            : "bg-indigo-100 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-300"
                        }`}
                      >
                        {oferta.universidad.tipo}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                      {oferta.universidad.ciudad}
                    </td>
                    <td className="py-3 px-3">
                      <p className="font-semibold text-slate-900 dark:text-white leading-snug">
                        {oferta.nombre_programa}
                      </p>
                      {oferta.nota_equivalencia && (
                        <span className="inline-block mt-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                          {oferta.nota_equivalencia}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      {oferta.tiene_malla_local ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                          <CheckCircle2 className="w-3 h-3" />
                          Cargada ({cursosDeCarreraActiva.length} cursos)
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                          En indexación
                        </span>
                      )}
                    </td>
                    <td className="py-3 pl-3 text-right whitespace-nowrap">
                      <a
                        href={oferta.url_oficial}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-[#002855] hover:text-white text-[#002855] dark:text-blue-300 font-bold text-[11px] transition-colors"
                      >
                        <span>Visitar</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
