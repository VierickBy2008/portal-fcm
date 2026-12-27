"use client";

import React, { useState } from "react";
import { ArrowLeft, Award, ChevronRight, Filter, Search, Trophy } from "lucide-react";
import type {
  AreaAcademica,
  Carrera,
  CarreraId,
  DisenoPortadaId,
  FacultadUnmsm,
  OrgulloItem,
} from "@/app/types/portal";
import {
  AREAS_UNMSM_INICIALES,
  FACULTADES_UNMSM_INICIALES,
  resolverAreaIdDeCarrera,
  resolverFacultadIdDeCarrera,
} from "@/app/data/unmsmEstructuraData";
import { OptimizedImage } from "@/app/components/ui/OptimizedImage";
import { useI18n } from "@/app/i18n/I18nProvider";
import { useDynamicTranslations } from "@/app/i18n/useDynamicTranslation";
import { EXPLORER_LABELS } from "@/app/i18n/catalogTranslations";

interface OrgulloGalleryViewProps {
  disenoActivo?: DisenoPortadaId;
  areasAcademicas?: AreaAcademica[];
  facultades?: FacultadUnmsm[];
  carreras: Carrera[];
  orgulloItems: OrgulloItem[];
  orgulloFiltrados: OrgulloItem[];
  filtroOrgulloCarrera: "TODAS" | CarreraId | "fcm" | "unmsm";
  setFiltroOrgulloCarrera: (v: "TODAS" | CarreraId | "fcm" | "unmsm") => void;
  busquedaOrgullo: string;
  setBusquedaOrgullo: (v: string) => void;
  setModalDetalleOrgullo: (item: OrgulloItem) => void;
  onVolverInicio: () => void;
}

export function OrgulloGalleryView({
  disenoActivo = "academico_moderno",
  areasAcademicas = AREAS_UNMSM_INICIALES,
  facultades = FACULTADES_UNMSM_INICIALES,
  carreras,
  orgulloItems,
  orgulloFiltrados,
  filtroOrgulloCarrera,
  setFiltroOrgulloCarrera,
  busquedaOrgullo,
  setBusquedaOrgullo,
  setModalDetalleOrgullo,
  onVolverInicio,
}: OrgulloGalleryViewProps) {
  const { t, locale } = useI18n();
  const L = EXPLORER_LABELS[locale] || EXPLORER_LABELS.es;
  const { getText } = useDynamicTranslations(
    orgulloItems.slice(0, 36).flatMap((o) => [o.titulo, o.subtitulo_categoria, o.descripcion, o.estudiante])
  );
  const esHarvard = disenoActivo === "harvard_editorial";
  const esAcademico = disenoActivo === "academico_moderno";

  const [filtroUniversidad, setFiltroUniversidad] = useState<string>("TODAS");
  const [filtroAreaId, setFiltroAreaId] = useState<string>("TODAS");
  const [filtroFacultadId, setFiltroFacultadId] = useState<string>("TODAS");

  const universidadesDisponibles = Array.from(
    new Set(
      orgulloItems
        .map((item) => item.universidad?.trim())
        .filter((u): u is string => Boolean(u))
    )
  ).sort((a, b) => a.localeCompare(b, "es"));

  const facultadesDisponibles =
    filtroAreaId === "TODAS"
      ? facultades
      : facultades.filter((f) => f.area_id === filtroAreaId);

  const escuelasDisponibles = carreras.filter((c) => {
    if (filtroFacultadId !== "TODAS") {
      return resolverFacultadIdDeCarrera(c) === filtroFacultadId;
    }
    if (filtroAreaId !== "TODAS") {
      return resolverAreaIdDeCarrera(c, facultades) === filtroAreaId;
    }
    return true;
  });

  const orgulloVisibles = orgulloFiltrados.filter((item) => {
    if (filtroUniversidad !== "TODAS") {
      if ((item.universidad || "").trim() !== filtroUniversidad) return false;
    }
    if (filtroOrgulloCarrera !== "TODAS") return true;
    if (
      item.carrera_id === "general" ||
      item.carrera_id === "unmsm" ||
      item.carrera_id === "fcm"
    ) {
      if (item.carrera_id === "fcm") {
        if (filtroFacultadId !== "TODAS") return filtroFacultadId === "fac-ciencias-matematicas";
        if (filtroAreaId !== "TODAS") return filtroAreaId === "area-b";
      }
      return filtroAreaId === "TODAS" && filtroFacultadId === "TODAS";
    }
    const car = carreras.find((c) => c.id === item.carrera_id);
    if (!car) return filtroAreaId === "TODAS" && filtroFacultadId === "TODAS";
    if (filtroFacultadId !== "TODAS") {
      return resolverFacultadIdDeCarrera(car) === filtroFacultadId;
    }
    if (filtroAreaId !== "TODAS") {
      return resolverAreaIdDeCarrera(car, facultades) === filtroAreaId;
    }
    return true;
  });

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8 view-transition-gpu">
      {/* Barra superior de retorno */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-3 shadow-xs ${
          esHarvard
            ? "rounded-none border-l-4 border-l-[#8B1515]"
            : esAcademico
            ? "rounded-2xl border-l-4 border-l-amber-500"
            : "rounded-2xl"
        }`}
      >
        <button
          type="button"
          onClick={onVolverInicio}
          className={`px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-[#002855] dark:hover:bg-blue-600 text-slate-800 dark:text-slate-100 hover:text-white text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer ${
            esHarvard ? "rounded-none uppercase tracking-wider" : "rounded-xl"
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>← Volver al Portal Principal</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
          <Trophy className="w-4 h-4 text-amber-500" />
          <span>{orgulloVisibles.length} reconocimientos registrados</span>
        </div>
      </div>

      {/* Banner Institucional de la Galería de Orgullo */}
      <div
        className={`p-6 sm:p-8 text-white shadow-md relative overflow-hidden ${
          esHarvard
            ? "rounded-none bg-gradient-to-r from-[#8B1515] via-[#2b070c] to-[#002855] border-t-4 border-amber-400 border-b-4 border-b-[#8B1515]"
            : esAcademico
            ? "rounded-2xl bg-gradient-to-r from-[#001833] via-[#002855] to-[#4d0713] border-l-4 border-l-amber-400 border-b-4 border-b-amber-500"
            : "rounded-3xl bg-gradient-to-r from-[#002855] via-[#001c3d] to-[#4d0713] border-b-4 border-amber-500"
        }`}
      >
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div
              className={`inline-flex items-center gap-2 px-3 py-1 bg-white/15 backdrop-blur-xs border border-white/20 text-xs font-bold uppercase tracking-wider text-amber-300 ${
                esHarvard ? "rounded-none" : "rounded-full"
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>EXCELENCIA ESTUDIANTIL E IMPACTO INTERNACIONAL • MATHUB</span>
            </div>
            <h1
              className={`text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight flex items-center gap-3 ${
                esHarvard ? "font-harvard-serif" : ""
              }`}
            >
              <Trophy className="w-8 h-8 text-amber-400" />
              <span>
                {esHarvard
                  ? "Cuadro de Honor y Distinciones Académicas"
                  : "Galería de Orgullo Universitario"}
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-white/85 max-w-2xl leading-relaxed">
              Historias de éxito, distinciones internacionales, becas, hackathones y logros destacados de estudiantes e investigadores universitarios del Perú.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`bg-white/10 backdrop-blur-xs border border-white/20 p-4 text-center min-w-[120px] ${
                esHarvard ? "rounded-none border-t-2 border-t-amber-400" : "rounded-2xl"
              }`}
            >
              <span
                className={`text-2xl sm:text-3xl font-bold block text-amber-300 ${
                  esHarvard ? "font-harvard-serif" : ""
                }`}
              >
                {orgulloItems.length}
              </span>
              <span className="text-[11px] font-bold text-white/80 uppercase tracking-wider">
                Distinciones
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Filtros jerárquicos: Área -> Facultad -> Escuela + Buscador */}
      <div
        className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4 ${
          esHarvard ? "rounded-none border-t-4 border-t-[#8B1515]" : "rounded-2xl"
        }`}
      >
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
          <button
            type="button"
            onClick={() => {
              setFiltroUniversidad("TODAS");
              setFiltroAreaId("TODAS");
              setFiltroFacultadId("TODAS");
              setFiltroOrgulloCarrera("TODAS");
            }}
            className={`px-3.5 py-2 text-xs font-bold transition-all cursor-pointer flex items-center gap-2 rounded-xl ${
              filtroUniversidad === "TODAS" &&
              filtroAreaId === "TODAS" &&
              filtroFacultadId === "TODAS" &&
              filtroOrgulloCarrera === "TODAS"
                ? "bg-[#002855] dark:bg-blue-600 text-white shadow-md border-b-2 border-amber-500"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            }`}
          >
            <span>Todas las Universidades</span>
            <span className="px-2 py-0.5 text-[10px] rounded-full bg-amber-500 text-slate-950 font-bold">
              {orgulloItems.length}
            </span>
          </button>

          {areasAcademicas.map((area) => {
            const activa = filtroAreaId === area.id && filtroOrgulloCarrera === "TODAS";
            return (
              <button
                key={area.id}
                type="button"
                onClick={() => {
                  setFiltroAreaId(area.id);
                  setFiltroFacultadId("TODAS");
                  setFiltroOrgulloCarrera("TODAS");
                }}
                className={`px-3.5 py-2 text-xs font-bold transition-all cursor-pointer rounded-xl ${
                  activa
                    ? "bg-[#8B1515] text-white shadow-md border-b-2 border-amber-400"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                Área {area.letra}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-center">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={filtroUniversidad}
              onChange={(e) => setFiltroUniversidad(e.target.value)}
              className="w-full py-2.5 px-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-100"
            >
              <option value="TODAS">Todas las Universidades ({universidadesDisponibles.length})</option>
              {universidadesDisponibles.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>

          <select
            value={filtroFacultadId}
            onChange={(e) => {
              setFiltroFacultadId(e.target.value);
              setFiltroOrgulloCarrera("TODAS");
            }}
            className="w-full py-2.5 px-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-100"
          >
            <option value="TODAS">Todas las Áreas / Facultades ({facultadesDisponibles.length})</option>
            {facultadesDisponibles.map((f) => (
              <option key={f.id} value={f.id}>
                {f.nombre}
              </option>
            ))}
          </select>

          <select
            value={filtroOrgulloCarrera}
            onChange={(e) =>
              setFiltroOrgulloCarrera(e.target.value as "TODAS" | CarreraId | "fcm" | "unmsm")
            }
            className="w-full py-2.5 px-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-100"
          >
            <option value="TODAS">Todas las Carreras ({escuelasDisponibles.length})</option>
            <option value="unmsm">Delegaciones y General</option>
            {escuelasDisponibles.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre}
              </option>
            ))}
          </select>

          {/* Buscador de Logros */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={busquedaOrgullo}
              onChange={(e) => setBusquedaOrgullo(e.target.value)}
              placeholder="Buscar por estudiante, certamen o logro..."
              className="w-full pl-10 pr-20 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-[#002855] dark:focus:border-blue-500"
            />
            {busquedaOrgullo && (
              <button
                type="button"
                onClick={() => setBusquedaOrgullo("")}
                className="absolute right-2.5 top-2 px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-[11px] font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                Limpiar
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Grid de Logros Completo */}
      {orgulloVisibles.length === 0 ? (
        <div
          className={`max-w-xl mx-auto border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-12 text-center space-y-4 shadow-sm ${
            esHarvard ? "rounded-none border-t-4 border-t-[#8B1515]" : "rounded-3xl"
          }`}
        >
          <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-slate-400">
            <Trophy className="w-8 h-8 text-amber-500" />
          </div>
          <h3 className="text-lg font-bold text-[#002855] dark:text-white">
            No se encontraron reconocimientos con esos filtros
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            Intenta limpiando el texto del buscador o seleccionando otra área, facultad o escuela.
          </p>
          <button
            type="button"
            onClick={() => {
              setBusquedaOrgullo("");
              setFiltroUniversidad("TODAS");
              setFiltroAreaId("TODAS");
              setFiltroFacultadId("TODAS");
              setFiltroOrgulloCarrera("TODAS");
            }}
            className="px-5 py-2.5 rounded-xl bg-[#002855] hover:bg-blue-900 text-white text-xs font-bold cursor-pointer shadow-sm transition-all"
          >
            Restablecer Filtros
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {orgulloVisibles.map((item) => (
            <div
              key={item.id}
              onClick={() => setModalDetalleOrgullo(item)}
              className={`group relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md flex flex-col justify-between overflow-hidden cursor-pointer ${
                esHarvard
                  ? "rounded-none border-t-4 border-t-[#8B1515] harvard-card-gpu"
                  : "rounded-2xl hover:border-red-600 dark:hover:border-red-500 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] gpu-card"
              }`}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-950">
                <OptimizedImage
                  src={item.foto_url}
                  alt={item.titulo}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent pointer-events-none z-10" />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none z-20">
                  <span
                    className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-[#002855]/90 text-white backdrop-blur-md border border-white/20 shadow-md ${
                      esHarvard ? "rounded-none" : "rounded-lg"
                    }`}
                  >
                    {getText(item.subtitulo_categoria)}
                  </span>
                  <span
                    className={`px-2 py-0.5 text-[10px] font-bold bg-amber-500 text-slate-950 shadow-sm ${
                      esHarvard ? "rounded-none" : "rounded-md"
                    }`}
                  >
                    {item.anio}
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 space-y-1 text-white pointer-events-none z-20">
                  <span className="text-[11px] font-semibold text-amber-300 block uppercase tracking-wider">
                    {item.universidad || item.carrera_nombre || "Comunidad Universitaria"}
                  </span>
                  <h3
                    className={`text-base font-bold leading-tight line-clamp-2 drop-shadow-md ${
                      esHarvard ? "font-harvard-serif text-lg" : ""
                    }`}
                  >
                    {getText(item.titulo)}
                  </h3>
                  <p className="text-xs text-slate-200 font-medium line-clamp-1">
                    👤 {getText(item.estudiante)}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-100 dark:border-slate-800 space-y-3 flex-1 flex flex-col justify-between">
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                  {getText(item.descripcion)}
                </p>

                <div className="flex items-center justify-between pt-1 border-t border-slate-200/60 dark:border-slate-700/60">
                  <span className="text-[11px] font-bold text-[#002855] dark:text-blue-300">
                    {item.tipo_tarjeta === "afiche"
                      ? `📜 ${L.posterBadge}`
                      : item.tipo_tarjeta === "estudiante"
                      ? `⭐ ${L.recognitionBadge}`
                      : `🏆 ${L.achievementBadge}`}
                  </span>
                  <span className="text-xs font-bold text-[#8B1515] dark:text-red-400 group-hover:text-red-800 dark:group-hover:text-red-300 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    <span className={esHarvard ? "uppercase tracking-wider" : ""}>{t("common.viewDetails")}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
