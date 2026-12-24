"use client";

import React, { useState, useEffect, useMemo } from "react";
import { ArrowLeft, Building2, ChevronRight, Filter, Search, Star, Users } from "lucide-react";
import type {
  AreaAcademica,
  Carrera,
  CarreraId,
  DisenoPortadaId,
  Docente,
  FacultadUnmsm,
} from "@/app/types/portal";
import { CARRERAS_INICIALES, obtenerTemaCarrera } from "@/app/data/portalInitialData";
import {
  AREAS_UNMSM_INICIALES,
  FACULTADES_UNMSM_INICIALES,
  resolverAreaIdDeCarrera,
} from "@/app/data/unmsmEstructuraData";
import { UNIVERSIDADES_PERU } from "@/app/data/universidadesPeruData";
import { resolverUniversidadDeDocente } from "@/app/utils/docenteHelpers";
import { obtenerInicialesDocente } from "@/app/utils/portalFormatters";
import { OptimizedImage } from "@/app/components/ui/OptimizedImage";

interface DocentesViewProps {
  disenoActivo?: DisenoPortadaId;
  areasAcademicas?: AreaAcademica[];
  facultades?: FacultadUnmsm[];
  carreras: Carrera[];
  docentes: Docente[];
  docentesFiltradosHome: Docente[];
  filtroDocenteCarrera: "TODAS" | CarreraId;
  filtroDocenteUniversidad?: "TODAS" | string;
  onCambiarUniversidad?: (universidadId: "TODAS" | string) => void;
  busquedaDocentes: string;
  setBusquedaDocentes: (v: string) => void;
  filtroCategoriaDocente: string;
  setFiltroCategoriaDocente: (v: string) => void;
  obtenerEstadisticasDocente: (docenteId: string) => { promedio: number; total: number };
  abrirModalDocente: (doc: Docente) => void;
  onCambiarCarrera: (carrera: "TODAS" | CarreraId) => void;
  onVolverInicio: () => void;
}

export function DocentesView({
  disenoActivo = "bento_moderno",
  areasAcademicas = AREAS_UNMSM_INICIALES,
  facultades = FACULTADES_UNMSM_INICIALES,
  carreras,
  docentes,
  docentesFiltradosHome,
  filtroDocenteCarrera,
  filtroDocenteUniversidad = "TODAS",
  onCambiarUniversidad,
  busquedaDocentes,
  setBusquedaDocentes,
  filtroCategoriaDocente,
  setFiltroCategoriaDocente,
  obtenerEstadisticasDocente,
  abrirModalDocente,
  onCambiarCarrera,
  onVolverInicio,
}: DocentesViewProps) {
  const esHarvard = disenoActivo === "harvard_editorial";
  const esAcademico = disenoActivo === "academico_moderno";
  const esTodasCarreras = filtroDocenteCarrera === "TODAS";

  const [univLocal, setUnivLocal] = useState<string>(filtroDocenteUniversidad);
  const [filtroCondicion, setFiltroCondicion] = useState<string>("TODAS");

  useEffect(() => {
    setUnivLocal(filtroDocenteUniversidad);
  }, [filtroDocenteUniversidad]);

  const univActivaId = onCambiarUniversidad ? filtroDocenteUniversidad : univLocal;
  const cambiarUniv = (val: string) => {
    if (onCambiarUniversidad) onCambiarUniversidad(val);
    else setUnivLocal(val);
  };

  const univObj =
    univActivaId === "TODAS"
      ? null
      : UNIVERSIDADES_PERU.find((u) => u.id === univActivaId) || null;

  const carreraObj = esTodasCarreras
    ? null
    : carreras.find((c) => c.id === filtroDocenteCarrera) || CARRERAS_INICIALES[0];
  const temaCar = carreraObj ? obtenerTemaCarrera(carreraObj.id, carreraObj) : null;

  const [filtroAreaId, setFiltroAreaId] = useState<string>(() =>
    carreraObj ? resolverAreaIdDeCarrera(carreraObj, facultades) : "TODAS"
  );

  useEffect(() => {
    if (carreraObj) {
      setFiltroAreaId(resolverAreaIdDeCarrera(carreraObj, facultades));
    }
  }, [carreraObj, facultades]);

  const carrerasDisponibles = useMemo(
    () =>
      carreras.filter((c) => {
        if (filtroAreaId !== "TODAS") {
          return resolverAreaIdDeCarrera(c, facultades) === filtroAreaId;
        }
        return true;
      }),
    [carreras, facultades, filtroAreaId]
  );

  // Universidades que tienen docentes registrados (para accesos rápidos)
  const univsConDocentes = useMemo(() => {
    const mapa = new Map<string, number>();
    for (const d of docentes) {
      if (!esTodasCarreras && d.carrera_id !== filtroDocenteCarrera) continue;
      const u = resolverUniversidadDeDocente(d);
      mapa.set(u.id, (mapa.get(u.id) || 0) + 1);
    }
    return UNIVERSIDADES_PERU.filter((u) => mapa.has(u.id)).map((u) => ({
      ...u,
      total: mapa.get(u.id) || 0,
    }));
  }, [docentes, esTodasCarreras, filtroDocenteCarrera]);

  // Aplicar filtros adicionales: Universidad, Área y Condición
  const docentesVisibles = docentesFiltradosHome.filter((d) => {
    if (univActivaId !== "TODAS" && resolverUniversidadDeDocente(d).id !== univActivaId) {
      return false;
    }
    if (filtroCondicion !== "TODAS" && d.condicion !== filtroCondicion) {
      return false;
    }
    if (esTodasCarreras && filtroAreaId !== "TODAS") {
      const car = carreras.find((c) => c.id === d.carrera_id);
      if (!car || resolverAreaIdDeCarrera(car, facultades) !== filtroAreaId) return false;
    }
    return true;
  });

  const univsRepresentadasVisibles = new Set(
    docentesVisibles.map((d) => resolverUniversidadDeDocente(d).id)
  ).size;

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8 view-transition-gpu">
      {/* Barra superior de retorno */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-3 shadow-xs ${
          esHarvard ? "rounded-none border-l-4 border-l-[#8B1515]" : "rounded-2xl"
        }`}
      >
        <button
          type="button"
          onClick={onVolverInicio}
          className={`px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-[#002855] hover:text-white text-slate-800 dark:text-slate-200 text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer ${
            esHarvard ? "rounded-none uppercase tracking-wider" : "rounded-xl"
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>← Volver al Portal Principal</span>
        </button>

        <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Building2 className="w-4 h-4 text-[#002855] dark:text-blue-400" />
            {univsRepresentadasVisibles}{" "}
            {univsRepresentadasVisibles === 1 ? "universidad" : "universidades"}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="w-4 h-4 text-red-700" />
            {docentesVisibles.length}{" "}
            {docentesVisibles.length === 1 ? "docente encontrado" : "docentes encontrados"}
          </span>
        </div>
      </div>

      {/* Banner Institucional Multiuniversitario */}
      <div
        style={
          univObj
            ? {
                background: `linear-gradient(120deg, ${univObj.color_hex} 0%, #0f172a 100%)`,
              }
            : undefined
        }
        className={`p-6 sm:p-8 text-white shadow-md relative overflow-hidden ${
          univObj
            ? "rounded-2xl border-l-4 border-l-amber-400 border-b-4 border-white/20"
            : esHarvard
            ? "rounded-none bg-gradient-to-r from-[#8B1515] via-[#2b070c] to-[#002855] border-t-4 border-t-amber-400 border-b-4 border-b-[#8B1515]"
            : esAcademico
            ? `rounded-2xl ${
                esTodasCarreras
                  ? "bg-gradient-to-r from-[#001833] via-[#002855] to-[#4d0713] border-l-4 border-l-amber-400 border-b-4 border-b-[#8B1515]"
                  : `${temaCar?.headerBg} border-l-4 border-l-amber-400 border-b-4 ${temaCar?.borderAccent}`
              }`
            : `rounded-3xl ${
                esTodasCarreras
                  ? "bg-gradient-to-r from-[#002855] via-[#001c3d] to-[#4d0713]"
                  : `${temaCar?.headerBg} border-b-4 ${temaCar?.borderAccent}`
              }`
        }`}
      >
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div
              className={`inline-flex items-center gap-2 px-3 py-1 bg-white/15 backdrop-blur-xs border border-white/20 text-xs font-bold uppercase tracking-wider ${
                esHarvard ? "rounded-none text-amber-300" : "rounded-full"
              }`}
            >
              <Users className="w-3.5 h-3.5 text-amber-300" />
              <span>
                {univObj
                  ? `${univObj.sigla} • ${univObj.tipo} • ${univObj.ciudad}`
                  : esTodasCarreras
                  ? `MATHUB • ${UNIVERSIDADES_PERU.length} UNIVERSIDADES Y ${carreras.length} CARRERAS`
                  : `${carreraObj?.codigo_escuela} • Plana Docente Interuniversitaria`}
              </span>
            </div>
            <h1
              className={`text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight ${
                esHarvard ? "font-harvard-serif" : ""
              }`}
            >
              {carreraObj && univObj
                ? `Docentes de ${carreraObj.nombre} — ${univObj.sigla}`
                : univObj
                ? `Plana Docente — ${univObj.nombre}`
                : carreraObj
                ? `Docentes de ${carreraObj.nombre}`
                : "Claustro Docente e Investigadores Universitarios"}
            </h1>
            <p className="text-xs sm:text-sm text-white/85 max-w-2xl leading-relaxed">
              {univObj
                ? `Catedráticos e investigadores registrados de ${univObj.nombre} en MATHUB. Filtra por área, carrera, categoría o condición.`
                : `Directorio colaborativo organizado por Universidad (${UNIVERSIDADES_PERU.length} licenciadas por SUNEDU), Área Académica (A–E), Carrera, Categoría y Condición docente.`}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`bg-white/10 backdrop-blur-xs border border-white/20 p-4 text-center min-w-[120px] ${
                esHarvard ? "rounded-none border-t-2 border-t-amber-400" : "rounded-2xl"
              }`}
            >
              <span
                className={`text-2xl sm:text-3xl font-bold block ${
                  esHarvard ? "font-harvard-serif text-amber-300" : ""
                }`}
              >
                {docentesVisibles.length}
              </span>
              <span className="text-[11px] font-bold text-white/80 uppercase tracking-wider">
                {docentesVisibles.length === 1 ? "Catedrático" : "Catedráticos"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Barra completa de parámetros: Universidad, Área, Carrera, Categoría, Condición y Buscador */}
      <div
        className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4 ${
          esHarvard ? "rounded-none border-t-4 border-t-[#8B1515]" : "rounded-2xl"
        }`}
      >
        {/* Fila 1: Universidad + Área + Carrera */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 border-b border-slate-100 dark:border-slate-800 pb-4 text-xs">
          <div>
            <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1">
              1. Universidad ({UNIVERSIDADES_PERU.length})
            </label>
            <select
              value={univActivaId}
              onChange={(e) => cambiarUniv(e.target.value)}
              className="w-full py-2.5 px-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-bold text-slate-800 dark:text-white"
            >
              <option value="TODAS">Todas las Universidades ({docentes.length})</option>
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

          <div>
            <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1">
              2. Área Académica
            </label>
            <select
              value={filtroAreaId}
              onChange={(e) => {
                setFiltroAreaId(e.target.value);
                onCambiarCarrera("TODAS");
              }}
              className="w-full py-2.5 px-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-bold text-slate-800 dark:text-white"
            >
              <option value="TODAS">Todas las Áreas ({areasAcademicas.length})</option>
              {areasAcademicas.map((a) => (
                <option key={a.id} value={a.id}>
                  Área {a.letra}: {a.nombre_corto}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1">
              3. Carrera Profesional
            </label>
            <select
              value={filtroDocenteCarrera}
              onChange={(e) => onCambiarCarrera(e.target.value as "TODAS" | CarreraId)}
              className="w-full py-2.5 px-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-bold text-slate-800 dark:text-white"
            >
              <option value="TODAS">Todas las Carreras ({carrerasDisponibles.length})</option>
              {carrerasDisponibles.map((c) => {
                const cnt = docentes.filter(
                  (d) =>
                    d.carrera_id === c.id &&
                    (univActivaId === "TODAS" ||
                      resolverUniversidadDeDocente(d).id === univActivaId)
                ).length;
                return (
                  <option key={c.id} value={c.id}>
                    {c.nombre} ({cnt})
                  </option>
                );
              })}
            </select>
          </div>
        </div>

        {/* Pills rápidas de universidades con docentes registrados */}
        {univsConDocentes.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mr-1">
              Con docentes:
            </span>
            <button
              type="button"
              onClick={() => cambiarUniv("TODAS")}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                univActivaId === "TODAS"
                  ? "bg-[#002855] text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              Todas
            </button>
            {univsConDocentes.map((u) => {
              const activa = univActivaId === u.id;
              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => cambiarUniv(u.id)}
                  style={activa ? { backgroundColor: u.color_hex } : undefined}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer flex items-center gap-1 ${
                    activa
                      ? "text-white shadow-xs"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  {!activa && (
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: u.color_hex }}
                    />
                  )}
                  <span>{u.sigla}</span>
                  <span className="opacity-75">({u.total})</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Fila 2: Buscador + Categoría + Condición */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={busquedaDocentes}
              onChange={(e) => setBusquedaDocentes(e.target.value)}
              placeholder="Buscar por apellido, especialidad, curso o universidad..."
              className={`w-full pl-10 pr-20 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-[#002855] dark:focus:border-blue-500 ${
                esHarvard ? "rounded-none" : "rounded-xl"
              }`}
            />
            {busquedaDocentes && (
              <button
                type="button"
                onClick={() => setBusquedaDocentes("")}
                className="absolute right-2.5 top-2 px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-[11px] font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                Limpiar
              </button>
            )}
          </div>

          <div className="md:col-span-3 flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={filtroCategoriaDocente}
              onChange={(e) => setFiltroCategoriaDocente(e.target.value)}
              className={`w-full py-2.5 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-white focus:outline-none focus:border-[#002855] dark:focus:border-blue-500 ${
                esHarvard ? "rounded-none" : "rounded-xl"
              }`}
            >
              <option value="TODAS">Todas las Categorías</option>
              <option value="Principal">Principal</option>
              <option value="Asociado">Asociado</option>
              <option value="Auxiliar">Auxiliar</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={filtroCondicion}
              onChange={(e) => setFiltroCondicion(e.target.value)}
              className={`w-full py-2.5 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-white focus:outline-none focus:border-[#002855] dark:focus:border-blue-500 ${
                esHarvard ? "rounded-none" : "rounded-xl"
              }`}
            >
              <option value="TODAS">Todas las Condiciones</option>
              <option value="Nombrado">Nombrado</option>
              <option value="Contratado">Contratado</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid de Docentes */}
      {docentesVisibles.length === 0 ? (
        <div
          className={`max-w-xl mx-auto border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-12 text-center space-y-4 shadow-sm ${
            esHarvard ? "rounded-none border-t-4 border-t-[#8B1515]" : "rounded-3xl"
          }`}
        >
          <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-slate-400">
            <Users className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-[#002855] dark:text-white">
            No se encontraron docentes con esos filtros
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            {univObj
              ? `Aún no hay catedráticos registrados para ${univObj.sigla} con esa combinación. Puedes cambiar de universidad o registrar nuevos perfiles desde el Panel Admin CMS.`
              : "Intenta seleccionando otra universidad, área, carrera, categoría o limpiando el buscador."}
          </p>
          <button
            type="button"
            onClick={() => {
              setBusquedaDocentes("");
              setFiltroCategoriaDocente("TODAS");
              setFiltroCondicion("TODAS");
              setFiltroAreaId("TODAS");
              cambiarUniv("TODAS");
              onCambiarCarrera("TODAS");
            }}
            className="px-5 py-2.5 rounded-xl bg-[#002855] hover:bg-blue-900 text-white text-xs font-bold cursor-pointer shadow-sm transition-all"
          >
            Restablecer Filtros
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {(esTodasCarreras
            ? carreras.filter((c) => docentesVisibles.some((d) => d.carrera_id === c.id))
            : carreras.filter((c) => c.id === filtroDocenteCarrera)
          ).map((carreraGrupo) => {
            const temaGrupo = obtenerTemaCarrera(carreraGrupo.id, carreraGrupo);
            const listaDocentesGrupo = docentesVisibles.filter(
              (d) => d.carrera_id === carreraGrupo.id
            );
            return (
              <div key={carreraGrupo.id} className="space-y-4">
                {esTodasCarreras && (
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-slate-200 dark:border-slate-800 pb-2.5">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-3.5 h-3.5 ${
                          esHarvard ? "rounded-none bg-[#8B1515]" : `rounded-full ${temaGrupo.headerBg}`
                        }`}
                      />
                      <h2
                        className={`text-lg font-bold text-[#002855] dark:text-white ${
                          esHarvard ? "font-harvard-serif text-xl" : ""
                        }`}
                      >
                        {carreraGrupo.nombre}
                      </h2>
                      <span
                        className={`px-2.5 py-0.5 text-[11px] font-bold border ${
                          esHarvard ? "rounded-none" : "rounded-full"
                        } ${temaGrupo.badgeSoft}`}
                      >
                        {listaDocentesGrupo.length}{" "}
                        {listaDocentesGrupo.length === 1 ? "docente" : "docentes"}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onCambiarCarrera(carreraGrupo.id)}
                      className="text-xs font-bold text-[#002855] dark:text-blue-300 hover:text-red-700 dark:hover:text-red-400 cursor-pointer"
                    >
                      Ver solo esta carrera →
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {listaDocentesGrupo.map((doc) => {
                    const carDoc = carreras.find((c) => c.id === doc.carrera_id);
                    const temaDoc = obtenerTemaCarrera(doc.carrera_id, carDoc);
                    const univDoc = resolverUniversidadDeDocente(doc);
                    const statsDoc = obtenerEstadisticasDocente(doc.id);
                    return (
                      <div
                        key={doc.id}
                        onClick={() => abrirModalDocente(doc)}
                        className={`group bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 shadow-sm overflow-hidden cursor-pointer flex flex-col justify-between text-center ${
                          esHarvard
                            ? "rounded-none border-t-4 border-t-[#8B1515] harvard-card-gpu"
                            : `rounded-2xl ${temaDoc.cardHoverBorder} transition-all gpu-card`
                        }`}
                      >
                        <div>
                          <div className="relative h-52 w-full bg-slate-100 dark:bg-slate-800 overflow-hidden border-b border-slate-100 dark:border-slate-800">
                            {doc.foto_url ? (
                              <OptimizedImage
                                src={doc.foto_url}
                                alt={`${doc.grado_academico} ${doc.nombre_completo}`}
                                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                              />
                            ) : (
                              <div
                                className={`w-full h-full ${
                                  esHarvard ? "bg-[#001a38]" : temaDoc.headerBg
                                } flex items-center justify-center text-white text-3xl font-bold tracking-wider ${
                                  esHarvard ? "font-harvard-serif" : ""
                                }`}
                              >
                                {obtenerInicialesDocente(doc.nombre_completo)}
                              </div>
                            )}
                            <span
                              style={{ backgroundColor: univDoc.color_hex }}
                              className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 text-[10px] font-mono font-bold text-white shadow z-10 border border-white/25 ${
                                esHarvard ? "rounded-none" : "rounded-md"
                              }`}
                            >
                              {univDoc.sigla}
                            </span>
                            <span
                              className={`absolute top-2.5 right-2.5 px-2.5 py-0.5 text-[10px] font-bold bg-black/75 text-white backdrop-blur-xs z-10 ${
                                esHarvard ? "rounded-none uppercase tracking-wider" : "rounded-md"
                              }`}
                            >
                              {doc.categoria_docente}
                            </span>
                          </div>

                          <div
                            className={`h-1.5 w-full ${
                              esHarvard ? "bg-[#8B1515]" : temaDoc.headerBg
                            }`}
                          />

                          <div className="p-5 space-y-2">
                            <div className="flex flex-wrap items-center justify-center gap-1.5">
                              <span
                                className={`inline-block px-2.5 py-0.5 text-[10px] font-bold uppercase border ${
                                  esHarvard ? "rounded-none" : "rounded-full"
                                } ${temaDoc.badgeSoft}`}
                              >
                                {carDoc?.nombre || doc.carrera_id}
                              </span>
                            </div>
                            <h3
                              className={`text-sm sm:text-base font-bold text-[#002855] dark:text-white ${
                                esHarvard
                                  ? "font-harvard-serif group-hover:text-[#8B1515] dark:group-hover:text-amber-300"
                                  : temaDoc.groupHoverText
                              } transition-colors leading-snug`}
                            >
                              {doc.grado_academico} {doc.nombre_completo}
                            </h3>

                            <div className="flex items-center justify-center">
                              {statsDoc.total > 0 ? (
                                <span
                                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 bg-amber-50 border border-amber-200 text-[11px] font-bold text-amber-800 ${
                                    esHarvard ? "rounded-none" : "rounded-full"
                                  }`}
                                >
                                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                                  <span>{statsDoc.promedio.toFixed(1)}</span>
                                  <span className="text-amber-600 font-semibold">
                                    ({statsDoc.total})
                                  </span>
                                </span>
                              ) : (
                                <span
                                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 bg-slate-100 border border-slate-200 text-[10px] font-bold text-slate-600 ${
                                    esHarvard ? "rounded-none" : "rounded-full"
                                  }`}
                                >
                                  <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                                  <span>Nuevo • Calificar</span>
                                </span>
                              )}
                            </div>

                            <p className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                              {doc.especialidad}
                            </p>
                          </div>
                        </div>

                        <div
                          className={`px-4 py-3 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-100 dark:border-slate-800 flex items-center justify-center gap-1.5 text-[11px] font-bold text-[#002855] dark:text-blue-300 ${
                            esHarvard
                              ? "group-hover:text-[#8B1515] dark:group-hover:text-red-400"
                              : temaDoc.groupHoverText
                          }`}
                        >
                          <span className={esHarvard ? "uppercase tracking-wider" : ""}>
                            Ver Ficha y Calificar
                          </span>
                          <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
