"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  ArrowLeft,
  Building2,
  ChevronDown,
  ChevronRight,
  Filter,
  GraduationCap,
  Search,
  Star,
  Users,
} from "lucide-react";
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
import { formatearNombreDocente } from "@/app/utils/docentesCatalogoLoader";
import { obtenerInicialesDocente } from "@/app/utils/portalFormatters";
import { OptimizedImage } from "@/app/components/ui/OptimizedImage";
import { useI18n } from "@/app/i18n/I18nProvider";
import {
  EXPLORER_LABELS,
  getAreaI18n,
  getCareerNameI18n,
} from "@/app/i18n/catalogTranslations";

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
  const { t, locale } = useI18n();
  const L = EXPLORER_LABELS[locale] || EXPLORER_LABELS.es;
  const esHarvard = disenoActivo === "harvard_editorial";
  const esAcademico = disenoActivo === "academico_moderno";
  const esTodasCarreras = filtroDocenteCarrera === "TODAS";

  const [univLocal, setUnivLocal] = useState<string>(filtroDocenteUniversidad);
  const [filtroCondicion, setFiltroCondicion] = useState<string>("TODAS");
  const [carrerasToggle, setCarrerasToggle] = useState<Record<string, boolean>>({});
  const [univsToggle, setUnivsToggle] = useState<Record<string, boolean>>({});
  const [limiteCarreras, setLimiteCarreras] = useState<number>(20);

  const busquedaNorm = busquedaDocentes.trim().toLowerCase();
  const hayBusquedaActiva = busquedaNorm.length >= 2;

  useEffect(() => {
    setUnivLocal(filtroDocenteUniversidad);
  }, [filtroDocenteUniversidad]);

  useEffect(() => {
    setLimiteCarreras(20);
    setCarrerasToggle({});
    setUnivsToggle({});
  }, [filtroDocenteCarrera, filtroDocenteUniversidad, busquedaNorm]);

  const univActivaId = onCambiarUniversidad ? filtroDocenteUniversidad : univLocal;
  const cambiarUniv = (val: string) => {
    if (onCambiarUniversidad) onCambiarUniversidad(val);
    else setUnivLocal(val);
  };

  const univObj =
    univActivaId === "TODAS"
      ? null
      : UNIVERSIDADES_PERU.find((u) => u.id === univActivaId) || null;

  const carreraPorId = useMemo(
    () => new Map(carreras.map((c) => [c.id, c])),
    [carreras]
  );

  const carreraObj = esTodasCarreras
    ? null
    : carreraPorId.get(filtroDocenteCarrera) || CARRERAS_INICIALES[0];
  const temaCar = carreraObj ? obtenerTemaCarrera(carreraObj.id, carreraObj) : null;

  const [filtroAreaId, setFiltroAreaId] = useState<string>(() =>
    carreraObj ? resolverAreaIdDeCarrera(carreraObj, facultades) : "TODAS"
  );

  useEffect(() => {
    if (carreraObj) {
      setFiltroAreaId(resolverAreaIdDeCarrera(carreraObj, facultades));
    }
  }, [carreraObj, facultades]);

  // Resolver la universidad de cada docente UNA sola vez (evita O(N*M) en cada render)
  const univPorDocenteId = useMemo(() => {
    const mapa = new Map<string, (typeof UNIVERSIDADES_PERU)[number]>();
    for (const d of docentes) {
      mapa.set(d.id, resolverUniversidadDeDocente(d));
    }
    return mapa;
  }, [docentes]);

  // Conteos precalculados en una sola pasada O(N) para los <select> y pills
  const { conteoPorUniv, conteoPorUnivEnCarrera, conteoPorCarrera } = useMemo(() => {
    const cUniv = new Map<string, number>();
    const cUnivCar = new Map<string, number>();
    const cCar = new Map<string, number>();

    for (const d of docentes) {
      const uid = (univPorDocenteId.get(d.id) || UNIVERSIDADES_PERU[0]).id;
      cUniv.set(uid, (cUniv.get(uid) || 0) + 1);
      if (esTodasCarreras || d.carrera_id === filtroDocenteCarrera) {
        cUnivCar.set(uid, (cUnivCar.get(uid) || 0) + 1);
      }
      if (univActivaId === "TODAS" || uid === univActivaId) {
        cCar.set(d.carrera_id, (cCar.get(d.carrera_id) || 0) + 1);
      }
    }
    return {
      conteoPorUniv: cUniv,
      conteoPorUnivEnCarrera: cUnivCar,
      conteoPorCarrera: cCar,
    };
  }, [docentes, univPorDocenteId, esTodasCarreras, filtroDocenteCarrera, univActivaId]);

  const areaPorCarreraId = useMemo(() => {
    const mapa = new Map<string, string>();
    for (const c of carreras) {
      mapa.set(c.id, resolverAreaIdDeCarrera(c, facultades));
    }
    return mapa;
  }, [carreras, facultades]);

  const carrerasDisponibles = useMemo(
    () =>
      filtroAreaId === "TODAS"
        ? carreras
        : carreras.filter((c) => areaPorCarreraId.get(c.id) === filtroAreaId),
    [carreras, areaPorCarreraId, filtroAreaId]
  );

  // Universidades que tienen docentes registrados (para accesos rápidos)
  const univsConDocentes = useMemo(
    () =>
      UNIVERSIDADES_PERU.filter((u) => conteoPorUnivEnCarrera.has(u.id)).map((u) => ({
        ...u,
        total: conteoPorUnivEnCarrera.get(u.id) || 0,
      })),
    [conteoPorUnivEnCarrera]
  );

  // Aplicar filtros adicionales en una sola pasada memoizada
  const docentesVisibles = useMemo(
    () =>
      docentesFiltradosHome.filter((d) => {
        if (univActivaId !== "TODAS" && (univPorDocenteId.get(d.id) || UNIVERSIDADES_PERU[0]).id !== univActivaId) {
          return false;
        }
        if (filtroCondicion !== "TODAS" && d.condicion !== filtroCondicion) {
          return false;
        }
        if (esTodasCarreras && filtroAreaId !== "TODAS") {
          if (areaPorCarreraId.get(d.carrera_id) !== filtroAreaId) return false;
        }
        return true;
      }),
    [docentesFiltradosHome, univActivaId, univPorDocenteId, filtroCondicion, esTodasCarreras, filtroAreaId, areaPorCarreraId]
  );

  const univsRepresentadasVisibles = useMemo(() => {
    const s = new Set<string>();
    for (const d of docentesVisibles) {
      s.add((univPorDocenteId.get(d.id) || UNIVERSIDADES_PERU[0]).id);
    }
    return s.size;
  }, [docentesVisibles, univPorDocenteId]);

  // Agrupación jerárquica en una sola pasada O(N): Carrera -> Universidad -> Docentes
  const gruposPorCarrera = useMemo(() => {
    const mapaCarreras = new Map<
      string,
      Map<string, { universidad: (typeof UNIVERSIDADES_PERU)[number]; docentes: Docente[] }>
    >();

    for (const doc of docentesVisibles) {
      if (!esTodasCarreras && doc.carrera_id !== filtroDocenteCarrera) continue;
      if (!carreraPorId.has(doc.carrera_id)) continue;

      let mapaUniv = mapaCarreras.get(doc.carrera_id);
      if (!mapaUniv) {
        mapaUniv = new Map();
        mapaCarreras.set(doc.carrera_id, mapaUniv);
      }

      const univ = univPorDocenteId.get(doc.id) || UNIVERSIDADES_PERU[0];
      let bucket = mapaUniv.get(univ.id);
      if (!bucket) {
        bucket = { universidad: univ, docentes: [] };
        mapaUniv.set(univ.id, bucket);
      }
      bucket.docentes.push(doc);
    }

    const resultado = [];
    for (const carrera of carreras) {
      const mapaUniv = mapaCarreras.get(carrera.id);
      if (!mapaUniv) continue;
      const universidades = Array.from(mapaUniv.values()).sort(
        (a, b) =>
          b.docentes.length - a.docentes.length ||
          a.universidad.sigla.localeCompare(b.universidad.sigla)
      );
      const totalDocentes = universidades.reduce((acc, u) => acc + u.docentes.length, 0);
      resultado.push({
        carrera,
        tema: obtenerTemaCarrera(carrera.id, carrera),
        totalDocentes,
        universidades,
      });
    }
    return resultado;
  }, [carreras, carreraPorId, docentesVisibles, esTodasCarreras, filtroDocenteCarrera, univPorDocenteId]);

  const estaCarreraExpandida = (carreraId: string): boolean => {
    if (carreraId in carrerasToggle) return carrerasToggle[carreraId];
    return !esTodasCarreras || hayBusquedaActiva;
  };

  const estaUnivExpandida = (clave: string, totalDocentes: number, totalUnivs: number): boolean => {
    if (clave in univsToggle) return univsToggle[clave];
    return univActivaId !== "TODAS" || hayBusquedaActiva || totalDocentes <= 12 || totalUnivs <= 2;
  };

  const toggleCarrera = (carreraId: string) => {
    const actual = estaCarreraExpandida(carreraId);
    setCarrerasToggle((prev) => ({ ...prev, [carreraId]: !actual }));
  };

  const toggleUniv = (clave: string, totalDocentes: number, totalUnivs: number) => {
    const actual = estaUnivExpandida(clave, totalDocentes, totalUnivs);
    setUnivsToggle((prev) => ({ ...prev, [clave]: !actual }));
  };

  const gruposMostrados = hayBusquedaActiva
    ? gruposPorCarrera.slice(0, limiteCarreras)
    : gruposPorCarrera;
  const hayMasCarreras = hayBusquedaActiva && gruposPorCarrera.length > limiteCarreras;
  const hayAlgunaExpandidaManual = Object.values(carrerasToggle).some(Boolean);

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
                ? `${t("docentes.title")} — ${carreraObj.nombre} (${univObj.sigla})`
                : univObj
                ? `${t("docentes.title")} — ${univObj.nombre}`
                : carreraObj
                ? `${t("docentes.title")} — ${carreraObj.nombre}`
                : t("docentes.title")}
            </h1>
            <p className="text-xs sm:text-sm text-white/85 max-w-2xl leading-relaxed">
              {t("docentes.subtitle")}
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

      {/* Barra completa de parámetros: Carrera, Universidad, Área, Categoría, Condición y Buscador */}
      <div
        className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4 ${
          esHarvard ? "rounded-none border-t-4 border-t-[#8B1515]" : "rounded-2xl"
        }`}
      >
        {/* Fila 1: Carrera -> Universidad -> Área (mismo orden que los bloques) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 border-b border-slate-100 dark:border-slate-800 pb-4 text-xs">
          <div>
            <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1">
              1. Carrera Profesional
            </label>
            <select
              value={filtroDocenteCarrera}
              onChange={(e) => onCambiarCarrera(e.target.value as "TODAS" | CarreraId)}
              className="w-full py-2.5 px-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-bold text-slate-800 dark:text-white"
            >
              <option value="TODAS">Todas las Carreras ({carrerasDisponibles.length})</option>
              {carrerasDisponibles.map((c) => (
                <option key={c.id} value={c.id}>
                  {getCareerNameI18n(locale, c.nombre)} ({conteoPorCarrera.get(c.id) || 0})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1">
              {t("docentes.blockUniversities")} ({UNIVERSIDADES_PERU.length})
            </label>
            <select
              value={univActivaId}
              onChange={(e) => cambiarUniv(e.target.value)}
              className="w-full py-2.5 px-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-bold text-slate-800 dark:text-white"
            >
              <option value="TODAS">{t("areas.allUniversities")} ({docentes.length})</option>
              {UNIVERSIDADES_PERU.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.sigla} — {u.nombre} ({conteoPorUniv.get(u.id) || 0})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1">
              3. {L.areaWord}
            </label>
            <select
              value={filtroAreaId}
              onChange={(e) => {
                setFiltroAreaId(e.target.value);
                onCambiarCarrera("TODAS");
              }}
              className="w-full py-2.5 px-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-bold text-slate-800 dark:text-white"
            >
              <option value="TODAS">{L.allAreas} ({areasAcademicas.length})</option>
              {areasAcademicas.map((a) => (
                <option key={a.id} value={a.id}>
                  {t("areas.areaPrefix", { code: a.letra })}: {getAreaI18n(locale, a.id, a).nombre_corto}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Pills rápidas de universidades con docentes registrados */}
        {univsConDocentes.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mr-1">
              {t("docentes.withTeachers")}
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
              {t("docentes.allUniversities")}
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
              placeholder={t("docentes.searchPlaceholder")}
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
              <option value="TODAS">{t("docentes.allCategories")}</option>
              <option value="Principal">Principal</option>
              <option value="Asociado">Asociado</option>
              <option value="Auxiliar">Auxiliar</option>
              <option value="Investigador">Investigador</option>
              <option value="Docente">Docente</option>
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
              <option value="Tiempo Completo">Tiempo Completo</option>
              <option value="Por verificar">Por verificar</option>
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
        <div className="space-y-4">
          {esTodasCarreras && !hayBusquedaActiva && (
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-500 dark:text-slate-400">
              <span>
                Mostrando <strong className="text-[#002855] dark:text-white">{gruposPorCarrera.length}</strong> bloques de carrera. Haz clic en una carrera para ver sus universidades y docentes.
              </span>
              {hayAlgunaExpandidaManual && (
                <button
                  type="button"
                  onClick={() => {
                    setCarrerasToggle({});
                    setUnivsToggle({});
                  }}
                  className="font-bold text-[#002855] dark:text-blue-300 hover:underline cursor-pointer"
                >
                  Contraer todas
                </button>
              )}
            </div>
          )}

          {gruposMostrados.map(({ carrera: carreraGrupo, tema: temaGrupo, totalDocentes, universidades }) => {
            const carreraExpandida = estaCarreraExpandida(carreraGrupo.id);

            return (
              /* BLOQUE 1: CARRERA PROFESIONAL */
              <section
                key={carreraGrupo.id}
                aria-label={`Carrera ${carreraGrupo.nombre}`}
                style={{ contentVisibility: "auto", containIntrinsicSize: "0 88px" }}
                className={`bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 shadow-xs overflow-hidden ${
                  esHarvard ? "rounded-none border-t-4 border-t-[#8B1515]" : "rounded-2xl"
                }`}
              >
                {!esHarvard && <div className={`h-1.5 w-full ${temaGrupo.headerBg}`} />}

                {/* Cabecera del Bloque de Carrera */}
                <div className={`px-5 py-4 bg-slate-50/90 dark:bg-slate-900 flex flex-wrap items-center justify-between gap-3 ${carreraExpandida ? "border-b border-slate-200 dark:border-slate-800" : ""}`}>
                  <button
                    type="button"
                    onClick={() => toggleCarrera(carreraGrupo.id)}
                    aria-expanded={carreraExpandida}
                    className="flex items-center gap-3 text-left min-w-0 cursor-pointer group flex-1"
                  >
                    <div
                      className={`w-10 h-10 shrink-0 flex items-center justify-center text-white shadow-xs ${
                        esHarvard ? "rounded-none bg-[#8B1515]" : `rounded-xl ${temaGrupo.headerBg}`
                      }`}
                    >
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-extrabold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                        Carrera Profesional • {carreraGrupo.codigo_escuela}
                      </span>
                      <div className="flex flex-wrap items-center gap-2 mt-0.5">
                        <h2
                          className={`text-lg sm:text-xl font-bold text-[#002855] dark:text-white leading-tight ${
                            esHarvard
                              ? "font-harvard-serif group-hover:text-[#8B1515] dark:group-hover:text-amber-300"
                              : temaGrupo.groupHoverText
                          } transition-colors`}
                        >
                          {carreraGrupo.nombre}
                        </h2>
                        <span
                          className={`px-2.5 py-0.5 text-[11px] font-bold border ${
                            esHarvard ? "rounded-none" : "rounded-full"
                          } ${temaGrupo.badgeSoft}`}
                        >
                          {universidades.length}{" "}
                          {universidades.length === 1 ? "universidad" : "universidades"}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 text-[11px] font-bold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 ${
                            esHarvard ? "rounded-none" : "rounded-full"
                          }`}
                        >
                          {totalDocentes} {totalDocentes === 1 ? "docente" : "docentes"}
                        </span>
                      </div>
                    </div>
                  </button>

                  <div className="flex items-center gap-2 shrink-0">
                    {esTodasCarreras ? (
                      <button
                        type="button"
                        onClick={() => onCambiarCarrera(carreraGrupo.id)}
                        className={`px-3 py-1.5 text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#002855] dark:text-blue-300 hover:bg-[#002855] hover:text-white hover:border-[#002855] transition-colors cursor-pointer ${
                          esHarvard ? "rounded-none" : "rounded-xl"
                        }`}
                      >
                        Ver solo esta carrera →
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onCambiarCarrera("TODAS")}
                        className={`px-3 py-1.5 text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-[#002855] hover:text-white hover:border-[#002855] transition-colors cursor-pointer ${
                          esHarvard ? "rounded-none" : "rounded-xl"
                        }`}
                      >
                        ← Ver todas las carreras
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleCarrera(carreraGrupo.id)}
                      aria-expanded={carreraExpandida}
                      aria-label={carreraExpandida ? `Contraer ${carreraGrupo.nombre}` : `Expandir ${carreraGrupo.nombre}`}
                      className={`p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-[#002855] dark:hover:text-white cursor-pointer ${
                        esHarvard ? "rounded-none" : "rounded-xl"
                      }`}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          carreraExpandida ? "rotate-0" : "-rotate-90"
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Contenido del Bloque de Carrera: BLOQUES DE UNIVERSIDADES */}
                {carreraExpandida && (
                  <div className="p-4 sm:p-5 space-y-4">
                    {universidades.map(({ universidad: univGrupo, docentes: docsUniv }) => {
                      const claveUniv = `${carreraGrupo.id}::${univGrupo.id}`;
                      const univExpandida = estaUnivExpandida(claveUniv, totalDocentes, universidades.length);

                      return (
                        /* BLOQUE 2: UNIVERSIDAD */
                        <div
                          key={claveUniv}
                          style={{
                            borderLeftWidth: "4px",
                            borderLeftColor: univGrupo.color_hex,
                          }}
                          className={`border border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-950/60 overflow-hidden ${
                            esHarvard ? "rounded-none" : "rounded-xl"
                          }`}
                        >
                          {/* Cabecera del Bloque de Universidad */}
                          <div className={`px-4 py-3 bg-white/90 dark:bg-slate-900/90 flex flex-wrap items-center justify-between gap-2.5 ${univExpandida ? "border-b border-slate-200/80 dark:border-slate-800" : ""}`}>
                            <button
                              type="button"
                              onClick={() => toggleUniv(claveUniv, totalDocentes, universidades.length)}
                              aria-expanded={univExpandida}
                              className="flex items-center gap-3 text-left min-w-0 cursor-pointer flex-1"
                            >
                              <span
                                style={{ backgroundColor: univGrupo.color_hex }}
                                className={`px-2.5 py-1 text-[11px] font-mono font-bold text-white shadow-xs shrink-0 ${
                                  esHarvard ? "rounded-none" : "rounded-lg"
                                }`}
                              >
                                {univGrupo.sigla}
                              </span>
                              <div className="min-w-0">
                                <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                  <Building2 className="w-3 h-3 shrink-0" />
                                  <span>
                                    Universidad • {univGrupo.tipo} • {univGrupo.ciudad}
                                  </span>
                                </span>
                                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                                  {univGrupo.nombre}
                                </h3>
                              </div>
                            </button>

                            <div className="flex items-center gap-2 shrink-0">
                              <span
                                className={`px-2.5 py-0.5 text-[11px] font-bold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 ${
                                  esHarvard ? "rounded-none" : "rounded-full"
                                }`}
                              >
                                {docsUniv.length} {docsUniv.length === 1 ? "docente" : "docentes"}
                              </span>

                              {univActivaId === univGrupo.id ? (
                                <button
                                  type="button"
                                  onClick={() => cambiarUniv("TODAS")}
                                  className={`px-2.5 py-1 text-[11px] font-bold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-[#002855] hover:text-white transition-colors cursor-pointer ${
                                    esHarvard ? "rounded-none" : "rounded-lg"
                                  }`}
                                >
                                  Ver todas
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => cambiarUniv(univGrupo.id)}
                                  className={`px-2.5 py-1 text-[11px] font-bold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#002855] dark:text-blue-300 hover:bg-[#002855] hover:text-white transition-colors cursor-pointer ${
                                    esHarvard ? "rounded-none" : "rounded-lg"
                                  }`}
                                >
                                  Solo {univGrupo.sigla} →
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={() => toggleUniv(claveUniv, totalDocentes, universidades.length)}
                                aria-expanded={univExpandida}
                                aria-label={
                                  univExpandida
                                    ? `Contraer docentes de ${univGrupo.sigla}`
                                    : `Expandir docentes de ${univGrupo.sigla}`
                                }
                                className={`p-1.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-[#002855] dark:hover:text-white cursor-pointer ${
                                  esHarvard ? "rounded-none" : "rounded-lg"
                                }`}
                              >
                                <ChevronDown
                                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                    univExpandida ? "rotate-0" : "-rotate-90"
                                  }`}
                                />
                              </button>
                            </div>
                          </div>

                          {/* NIVEL 3: PROFESORES DEL BLOQUE (CARRERA + UNIVERSIDAD) */}
                          {univExpandida && (
                            <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                              {docsUniv.map((doc) => {
                                const statsDoc = obtenerEstadisticasDocente(doc.id);
                                return (
                                  <div
                                    key={doc.id}
                                    onClick={() => abrirModalDocente(doc)}
                                    className={`group bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 shadow-xs overflow-hidden cursor-pointer flex flex-col justify-between text-center transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-md ${
                                      esHarvard
                                        ? "rounded-none border-t-4 border-t-[#8B1515]"
                                        : `rounded-2xl ${temaGrupo.cardHoverBorder}`
                                    }`}
                                  >
                                    <div>
                                      <div className="relative h-52 w-full bg-slate-100 dark:bg-slate-800 overflow-hidden border-b border-slate-100 dark:border-slate-800">
                                        {doc.foto_url ? (
                                          <OptimizedImage
                                            src={doc.foto_url}
                                            alt={formatearNombreDocente(doc)}
                                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                                            fallback={
                                              <div
                                                className={`w-full h-full ${
                                                  esHarvard ? "bg-[#001a38]" : temaGrupo.headerBg
                                                } flex items-center justify-center text-white text-3xl font-bold tracking-wider ${
                                                  esHarvard ? "font-harvard-serif" : ""
                                                }`}
                                              >
                                                {obtenerInicialesDocente(doc.nombre_completo)}
                                              </div>
                                            }
                                          />
                                        ) : (
                                          <div
                                            className={`w-full h-full ${
                                              esHarvard ? "bg-[#001a38]" : temaGrupo.headerBg
                                            } flex items-center justify-center text-white text-3xl font-bold tracking-wider ${
                                              esHarvard ? "font-harvard-serif" : ""
                                            }`}
                                          >
                                            {obtenerInicialesDocente(doc.nombre_completo)}
                                          </div>
                                        )}
                                        <span
                                          className={`absolute top-2.5 right-2.5 px-2.5 py-0.5 text-[10px] font-bold bg-black/80 text-white z-10 ${
                                            esHarvard
                                              ? "rounded-none uppercase tracking-wider"
                                              : "rounded-md"
                                          }`}
                                        >
                                          {doc.categoria_docente}
                                        </span>
                                      </div>

                                      <div
                                        className={`h-1.5 w-full ${
                                          esHarvard ? "bg-[#8B1515]" : temaGrupo.headerBg
                                        }`}
                                      />

                                      <div className="p-5 space-y-2">
                                        <div className="flex flex-wrap items-center justify-center gap-1.5">
                                          {doc.condicion && doc.condicion !== "Por verificar" ? (
                                            <span
                                              className={`inline-block px-2.5 py-0.5 text-[10px] font-bold uppercase border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 ${
                                                esHarvard ? "rounded-none" : "rounded-full"
                                              }`}
                                            >
                                              {doc.condicion}
                                            </span>
                                          ) : null}
                                          {doc.es_externo_verificado ? (
                                            <span
                                              className={`inline-block px-2 py-0.5 text-[10px] font-bold border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 ${
                                                esHarvard ? "rounded-none" : "rounded-full"
                                              }`}
                                            >
                                              ✓ {doc.fuente_verificacion || "ORCID"}
                                            </span>
                                          ) : null}
                                        </div>
                                        <h4
                                          className={`text-sm sm:text-base font-bold text-[#002855] dark:text-white ${
                                            esHarvard
                                              ? "font-harvard-serif group-hover:text-[#8B1515] dark:group-hover:text-amber-300"
                                              : temaGrupo.groupHoverText
                                          } transition-colors leading-snug`}
                                        >
                                          {formatearNombreDocente(doc)}
                                        </h4>

                                        <div className="flex flex-wrap items-center justify-center gap-1.5">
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
                                          {doc.h_index && doc.h_index > 0 ? (
                                            <span
                                              className={`inline-flex items-center px-2 py-0.5 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-[10px] font-mono font-bold text-blue-700 dark:text-blue-300 ${
                                                esHarvard ? "rounded-none" : "rounded-full"
                                              }`}
                                            >
                                              h:{doc.h_index}
                                            </span>
                                          ) : null}
                                          {doc.cursos_dictados.length > 0 ? (
                                            <span
                                              className={`inline-flex items-center px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-[10px] font-bold text-indigo-700 dark:text-indigo-300 ${
                                                esHarvard ? "rounded-none" : "rounded-full"
                                              }`}
                                            >
                                              {doc.cursos_dictados.length}{" "}
                                              {doc.cursos_dictados.length === 1 ? "curso" : "cursos"}
                                            </span>
                                          ) : null}
                                        </div>

                                        <p className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                                          {doc.especialidad}
                                        </p>

                                        {(doc.linkedin_url ||
                                          doc.orcid_url ||
                                          doc.google_scholar_url ||
                                          doc.cti_vitae_url ||
                                          doc.scopus_url ||
                                          doc.researchgate_url) && (
                                          <div className="flex flex-wrap items-center justify-center gap-1 pt-1">
                                            {doc.orcid_url && /0000-/.test(doc.orcid_url) && (
                                              <span className="px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-[9px] font-bold">
                                                ORCID
                                              </span>
                                            )}
                                            {doc.linkedin_url && (
                                              <span className="px-1.5 py-0.5 rounded bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 text-[9px] font-bold">
                                                LinkedIn
                                              </span>
                                            )}
                                            {doc.cti_vitae_url && doc.cti_vitae_url.length > 35 && (
                                              <span className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-[9px] font-bold">
                                                CTI Vitae
                                              </span>
                                            )}
                                            {doc.google_scholar_url && doc.google_scholar_url.length > 30 && (
                                              <span className="px-1.5 py-0.5 rounded bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-blue-300 text-[9px] font-bold">
                                                Scholar
                                              </span>
                                            )}
                                            {doc.scopus_url && (
                                              <span className="px-1.5 py-0.5 rounded bg-orange-100 dark:bg-orange-950/70 text-orange-800 dark:text-orange-300 text-[9px] font-bold">
                                                Scopus
                                              </span>
                                            )}
                                            {doc.researchgate_url && (
                                              <span className="px-1.5 py-0.5 rounded bg-teal-100 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 text-[9px] font-bold">
                                                RG
                                              </span>
                                            )}
                                          </div>
                                        )}
                                      </div>
                                    </div>

                                    <div
                                      className={`px-4 py-3 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-100 dark:border-slate-800 flex items-center justify-center gap-1.5 text-[11px] font-bold text-[#002855] dark:text-blue-300 ${
                                        esHarvard
                                          ? "group-hover:text-[#8B1515] dark:group-hover:text-red-400"
                                          : temaGrupo.groupHoverText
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
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
          {hayMasCarreras && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setLimiteCarreras((prev) => prev + 20)}
                className="px-6 py-2.5 rounded-xl bg-[#002855] hover:bg-blue-900 text-white text-xs font-bold shadow-sm cursor-pointer transition-colors"
              >
                Mostrar más carreras ({gruposPorCarrera.length - limiteCarreras} restantes)
              </button>
            </div>
          )}
        </div>
      )}
    </main>
  );
}
