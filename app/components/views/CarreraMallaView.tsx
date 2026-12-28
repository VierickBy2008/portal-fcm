"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  Briefcase,
  Building2,
  CheckCircle2,
  Download,
  ExternalLink,
  FolderGit2,
  Globe,
  Lightbulb,
  Loader2,
  MapPin,
  Target,
} from "lucide-react";
import type {
  AreaAcademica,
  Carrera,
  CarreraId,
  CursoMalla,
  DisenoPortadaId,
  FacultadUnmsm,
  MallaExternaVerificada,
  OfertaUniversidadCarrera,
  VistaPortal,
} from "@/app/types/portal";
import { obtenerTemaCarrera } from "@/app/data/portalInitialData";
import {
  AREAS_UNMSM_INICIALES,
  FACULTADES_UNMSM_INICIALES,
  resolverAreaIdDeCarrera,
} from "@/app/data/unmsmEstructuraData";
import { obtenerOfertasPorCarrera } from "@/app/data/universidadesPeruData";
import { obtenerMetaMallaExterna } from "@/app/data/mallasDisponiblesIndex";
import {
  generarHtmlMallaImprimible,
  generarHtmlPosterOficial,
} from "@/app/utils/carreraDocumentosGenerator";
import { sanitizarUrlHttpExterna } from "@/app/utils/securitySanitizer";
import { MallaCurricularInteractiva } from "./MallaCurricularInteractiva";
import { useI18n } from "@/app/i18n/I18nProvider";
import {
  EXPLORER_LABELS,
  getAreaI18n,
  getCareerNameI18n,
} from "@/app/i18n/catalogTranslations";

function escapeHtmlInline(raw?: string | null): string {
  return String(raw ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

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
  const { t, locale } = useI18n();
  const L = EXPLORER_LABELS[locale] || EXPLORER_LABELS.es;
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
  const mallasCacheRef = useRef<Record<string, MallaExternaVerificada>>({});
  const [mallaExternaActiva, setMallaExternaActiva] =
    useState<MallaExternaVerificada | null>(null);
  const [cargandoMallaExterna, setCargandoMallaExterna] = useState(false);
  const [errorMallaExterna, setErrorMallaExterna] = useState<string | null>(null);
  const [ciclosAbiertosExterna, setCiclosAbiertosExterna] = useState<number[]>([]);

  useEffect(() => {
    setUniversidadActivaId("unmsm");
  }, [carreraSeleccionadaId]);

  const ofertaActiva =
    ofertasUniversidades.find((o) => o.universidad.id === universidadActivaId) ||
    ofertasUniversidades[0];
  const esUnmsm = ofertaActiva.universidad.id === "unmsm";
  const metaMallaExternaActiva = !esUnmsm
    ? obtenerMetaMallaExterna(carreraActiva.id, ofertaActiva.universidad.id)
    : null;

  useEffect(() => {
    if (esUnmsm || !metaMallaExternaActiva) {
      setMallaExternaActiva(null);
      setCargandoMallaExterna(false);
      setErrorMallaExterna(null);
      setCiclosAbiertosExterna([]);
      return;
    }

    const cacheKey = `${carreraActiva.id}::${ofertaActiva.universidad.id}`;
    const cached = mallasCacheRef.current[cacheKey];
    if (cached) {
      setMallaExternaActiva(cached);
      setCargandoMallaExterna(false);
      setErrorMallaExterna(null);
      const primerCiclo = cached.cursos.reduce(
        (min, c) => (c.ciclo < min ? c.ciclo : min),
        cached.cursos[0]?.ciclo ?? 1
      );
      setCiclosAbiertosExterna([primerCiclo]);
      return;
    }

    let cancelado = false;
    setCargandoMallaExterna(true);
    setErrorMallaExterna(null);
    setMallaExternaActiva(null);

    fetch(metaMallaExternaActiva.archivo)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<MallaExternaVerificada>;
      })
      .then((data) => {
        if (cancelado) return;
        mallasCacheRef.current[cacheKey] = data;
        setMallaExternaActiva(data);
        setCargandoMallaExterna(false);
        const primerCiclo = data.cursos.reduce(
          (min, c) => (c.ciclo < min ? c.ciclo : min),
          data.cursos[0]?.ciclo ?? 1
        );
        setCiclosAbiertosExterna([primerCiclo]);
      })
      .catch(() => {
        if (cancelado) return;
        setErrorMallaExterna(
          "No se pudo cargar la malla en este momento. Intenta nuevamente o consulta la fuente oficial."
        );
        setCargandoMallaExterna(false);
      });

    return () => {
      cancelado = true;
    };
  }, [esUnmsm, carreraActiva.id, ofertaActiva.universidad.id, metaMallaExternaActiva]);

  const toggleCicloExterna = (numCiclo: number) => {
    setCiclosAbiertosExterna((prev) =>
      prev.includes(numCiclo)
        ? prev.filter((c) => c !== numCiclo)
        : [...prev, numCiclo]
    );
  };

  const abrirHtmlEnPestana = (
    html: string,
    ventanaExistente?: Window | null
  ) => {
    if (ventanaExistente && !ventanaExistente.closed) {
      try {
        ventanaExistente.opener = null;
      } catch {
        // noop
      }
      ventanaExistente.document.open();
      ventanaExistente.document.write(html);
      ventanaExistente.document.close();
      return;
    }
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank", "noopener,noreferrer");
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  };

  const abrirPosterDeOferta = async (oferta: OfertaUniversidadCarrera) => {
    if (oferta.universidad.id === "unmsm") {
      handleDescargarPosterEstudios();
      return;
    }
    const meta = obtenerMetaMallaExterna(carreraActiva.id, oferta.universidad.id);
    if (!meta) return;

    const cacheKey = `${carreraActiva.id}::${oferta.universidad.id}`;
    const originUrl = typeof window !== "undefined" ? window.location.origin : "";
    const ventana =
      typeof window !== "undefined"
        ? window.open("", "_blank", "width=1360,height=900")
        : null;
    if (ventana) {
      try {
        ventana.opener = null;
      } catch {
        // noop
      }
    }

    let data = mallasCacheRef.current[cacheKey];
    if (!data) {
      if (ventana && !ventana.closed) {
        ventana.document.write(
          `<!DOCTYPE html><html lang="es"><body style="font-family:Georgia,serif;display:flex;align-items:center;justify-content:center;height:100vh;background:#0f172a;color:#fff;margin:0"><p>Generando póster oficial de ${escapeHtmlInline(oferta.universidad.sigla)}...</p></body></html>`
        );
      }
      try {
        const res = await fetch(meta.archivo);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        data = (await res.json()) as MallaExternaVerificada;
        mallasCacheRef.current[cacheKey] = data;
      } catch {
        if (ventana && !ventana.closed) ventana.close();
        return;
      }
    }

    const html = generarHtmlPosterOficial({
      carrera: carreraActiva,
      cursos: data.cursos,
      area: areaActivaObj,
      originUrl,
      universidad: oferta.universidad,
      nombrePrograma: oferta.nombre_programa,
      unidadAcademica: oferta.unidad_academica,
      enfoqueUniversidad: oferta.enfoque,
      planAnioOverride: data.plan_anio,
      fuenteUrl: data.fuente_oficial_url,
      fuenteNota: data.fuente_nota,
      creditosPublicados: data.creditos_publicados !== false,
    });
    abrirHtmlEnPestana(html, ventana);
  };

  const handleDescargarMallaPdfExterna = async () => {
    if (esUnmsm || !metaMallaExternaActiva) return;
    const cacheKey = `${carreraActiva.id}::${ofertaActiva.universidad.id}`;
    const ventana =
      typeof window !== "undefined"
        ? window.open("", "_blank", "width=1050,height=850")
        : null;
    if (ventana) {
      try {
        ventana.opener = null;
      } catch {
        // noop
      }
    }

    let data = mallaExternaActiva || mallasCacheRef.current[cacheKey];
    if (!data) {
      if (ventana && !ventana.closed) {
        ventana.document.write(
          `<!DOCTYPE html><html lang="es"><body style="font-family:Georgia,serif;display:flex;align-items:center;justify-content:center;height:100vh;background:#0f172a;color:#fff;margin:0"><p>Generando malla curricular oficial de ${escapeHtmlInline(ofertaActiva.universidad.sigla)}...</p></body></html>`
        );
      }
      try {
        const res = await fetch(metaMallaExternaActiva.archivo);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        data = (await res.json()) as MallaExternaVerificada;
        mallasCacheRef.current[cacheKey] = data;
      } catch {
        if (ventana && !ventana.closed) ventana.close();
        return;
      }
    }

    const html = generarHtmlMallaImprimible({
      carrera: carreraActiva,
      cursos: data.cursos,
      area: areaActivaObj,
      universidad: ofertaActiva.universidad,
      nombrePrograma: ofertaActiva.nombre_programa,
      planAnioOverride: data.plan_anio,
      creditosPublicados: data.creditos_publicados !== false,
      fuenteUrl: data.fuente_oficial_url,
      fuenteNota: data.fuente_nota,
    });
    abrirHtmlEnPestana(html, ventana);
  };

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
                  {getAreaI18n(locale, a.id, a).nombre}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1">
              2. {L.programWord} ({carrerasDelAreaActiva.length})
            </label>
            <select
              value={carreraSeleccionadaId}
              onChange={(e) => {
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
                    {getCareerNameI18n(locale, c.nombre)} ({nUniv} {L.univShort})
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
                  <span>{getCareerNameI18n(locale, c.nombre)}</span>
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
                {t("carreras.compareUniversities")}
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {t("carreras.selectUniversity")} —{" "}
                <strong>{getCareerNameI18n(locale, carreraActiva.nombre)}</strong>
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
            const tieneMalla =
              Boolean(oferta.tiene_malla_local) ||
              Boolean(
                obtenerMetaMallaExterna(carreraActiva.id, oferta.universidad.id)
              );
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
                {tieneMalla && (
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
                  {ofertaActiva.universidad.licenciada_sunedu && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-500/25 text-emerald-100 text-[11px] font-bold border border-emerald-300/40">
                      <CheckCircle2 className="w-3 h-3" />
                      Licenciada SUNEDU
                    </span>
                  )}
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
                {metaMallaExternaActiva && (
                  <button
                    type="button"
                    onClick={() => abrirPosterDeOferta(ofertaActiva)}
                    className="px-5 py-3.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 font-bold text-xs sm:text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer gpu-btn"
                  >
                    <Download
                      className="w-4 h-4"
                      style={{ color: ofertaActiva.universidad.color_hex }}
                    />
                    <span>Póster de la Malla ({ofertaActiva.universidad.sigla} • PDF)</span>
                  </button>
                )}
                {(() => {
                  const safeOficialUrl = sanitizarUrlHttpExterna(ofertaActiva.url_oficial);
                  if (!safeOficialUrl) return null;
                  return (
                    <a
                      href={safeOficialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-5 py-3 rounded-xl font-bold text-xs sm:text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer gpu-btn ${
                        metaMallaExternaActiva
                          ? "bg-black/25 hover:bg-black/35 text-white border border-white/25"
                          : "bg-white text-slate-900 hover:bg-slate-100"
                      }`}
                    >
                      <ExternalLink
                        className={`w-4 h-4 ${
                          metaMallaExternaActiva ? "text-white" : "text-[#002855]"
                        }`}
                      />
                      <span>Ir al portal oficial de {ofertaActiva.universidad.sigla}</span>
                    </a>
                  );
                })()}
                {metaMallaExternaActiva ? (
                  <button
                    type="button"
                    onClick={handleDescargarMallaPdfExterna}
                    className="px-4 py-2.5 rounded-xl bg-black/25 hover:bg-black/35 text-white text-xs font-semibold flex items-center justify-center gap-2 border border-white/25 cursor-pointer gpu-btn"
                  >
                    <Download className="w-4 h-4 text-emerald-300" />
                    <span>Malla Curricular ({ofertaActiva.universidad.sigla} • PDF)</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleDescargarMallaPDF}
                    className="px-4 py-2.5 rounded-xl bg-black/25 hover:bg-black/35 text-white text-xs font-semibold flex items-center justify-center gap-2 border border-white/25 cursor-pointer gpu-btn"
                  >
                    <Download className="w-4 h-4 text-emerald-300" />
                    <span>Descargar Malla en PDF (UNMSM)</span>
                  </button>
                )}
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
                {metaMallaExternaActiva ? (
                  <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/80 dark:bg-emerald-950/30 p-4 text-xs text-emerald-950 dark:text-emerald-200 leading-relaxed flex flex-wrap items-center justify-between gap-2">
                    <span>
                      <strong>Malla curricular oficial cargada:</strong>{" "}
                      {metaMallaExternaActiva.total_cursos} asignaturas registradas (Plan{" "}
                      {metaMallaExternaActiva.plan_anio}). Explora los ciclos e interactúa con
                      los prerrequisitos directamente abajo.
                    </span>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/80 dark:bg-amber-950/30 p-4 text-xs text-amber-950 dark:text-amber-200 leading-relaxed">
                    <strong>Estado del plan de estudios:</strong> La malla detallada ciclo por ciclo de{" "}
                    <strong>{ofertaActiva.universidad.sigla}</strong> está en proceso de indexación.
                    Para evitar datos inexactos o desactualizados, revisa la estructura curricular,
                    pensiones y modalidades de admisión directamente en su{" "}
                    <a
                      href={sanitizarUrlHttpExterna(ofertaActiva.url_oficial) || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-bold"
                    >
                      sitio web oficial
                    </a>
                    .
                  </div>
                )}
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
                {ofertaActiva.universidad.modalidades && (
                  <p className="text-slate-600 dark:text-slate-400">
                    Modalidades:{" "}
                    <strong className="text-slate-900 dark:text-white">
                      {ofertaActiva.universidad.modalidades}
                    </strong>
                  </p>
                )}
                {ofertaActiva.universidad.campus && (
                  <p className="text-slate-600 dark:text-slate-400">
                    Campus:{" "}
                    <strong className="text-slate-900 dark:text-white">
                      {ofertaActiva.universidad.campus}
                    </strong>
                  </p>
                )}
                {ofertaActiva.universidad.licenciada_sunedu && (
                  <p className="text-slate-600 dark:text-slate-400">
                    Licenciamiento:{" "}
                    <strong className="text-emerald-700 dark:text-emerald-300">
                      Licenciada por SUNEDU
                    </strong>
                  </p>
                )}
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

      {/* MALLA CURRICULAR INTERACTIVA (UNMSM) */}
      <MallaCurricularInteractiva
        claveReset={`unmsm-${carreraActiva.id}`}
        titulo={`Malla Curricular de ${carreraActiva.nombre} — Plan ${carreraActiva.plan_estudios_anio || "2026"} (Ciclo ${ciclosLista[0]} al Ciclo ${ciclosLista[ciclosLista.length - 1]})`}
        cursos={cursosDeCarreraActiva}
        modoMalla={modoMalla}
        setModoMalla={setModoMalla}
        ciclosAbiertos={ciclosAbiertos}
        toggleCicloAcordeon={toggleCicloAcordeon}
        esHarvard={esHarvard}
        tema={temaActivo}
        univColorHex="#002855"
        univSigla="UNMSM"
        carreraId={carreraActiva.id}
        mostrarCreditos={true}
        handleDescargarMallaPDF={handleDescargarMallaPDF}
        handleDescargarPoster={handleDescargarPosterEstudios}
        onIrRepositorioCurso={onIrRepositorioCurso}
      />
        </>
      )}

      {/* MALLA CURRICULAR INTERACTIVA (UNIVERSIDADES EXTERNAS CON PLAN VERIFICADO) */}
      {!esUnmsm && metaMallaExternaActiva && (
        <div className="space-y-4">
          {cargandoMallaExterna && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 flex items-center justify-center gap-3 text-sm font-semibold text-slate-600 dark:text-slate-300 shadow-sm">
              <Loader2 className="w-5 h-5 animate-spin text-[#002855] dark:text-blue-300" />
              <span>
                Cargando malla oficial de {ofertaActiva.universidad.sigla}...
              </span>
            </div>
          )}

          {!cargandoMallaExterna && errorMallaExterna && (
            <div className="rounded-2xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 p-5 text-xs text-red-800 dark:text-red-200">
              {errorMallaExterna}
            </div>
          )}

          {!cargandoMallaExterna && mallaExternaActiva && (
            <MallaCurricularInteractiva
              claveReset={`${ofertaActiva.universidad.id}-${carreraActiva.id}`}
              titulo={`Malla Curricular de ${ofertaActiva.nombre_programa} — Plan ${mallaExternaActiva.plan_anio}`}
              cursos={mallaExternaActiva.cursos}
              modoMalla={modoMalla}
              setModoMalla={setModoMalla}
              ciclosAbiertos={ciclosAbiertosExterna}
              toggleCicloAcordeon={toggleCicloExterna}
              esHarvard={esHarvard}
              univColorHex={ofertaActiva.universidad.color_hex}
              univSigla={ofertaActiva.universidad.sigla}
              carreraId={carreraActiva.id}
              mostrarCreditos={mallaExternaActiva.creditos_publicados !== false}
              fuenteUrl={mallaExternaActiva.fuente_oficial_url}
              fuenteNota={mallaExternaActiva.fuente_nota}
              handleDescargarMallaPDF={handleDescargarMallaPdfExterna}
              handleDescargarPoster={() => abrirPosterDeOferta(ofertaActiva)}
              onIrRepositorioCurso={onIrRepositorioCurso}
            />
          )}
        </div>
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
                      ) : (() => {
                        const metaRow = obtenerMetaMallaExterna(
                          carreraActiva.id,
                          oferta.universidad.id
                        );
                        if (metaRow) {
                          return (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                              <CheckCircle2 className="w-3 h-3" />
                              Cargada ({metaRow.total_cursos} cursos)
                            </span>
                          );
                        }
                        return (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                            En indexación
                          </span>
                        );
                      })()}
                    </td>
                    <td className="py-3 pl-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5 justify-end">
                        {(oferta.tiene_malla_local ||
                          Boolean(
                            obtenerMetaMallaExterna(
                              carreraActiva.id,
                              oferta.universidad.id
                            )
                          )) && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              abrirPosterDeOferta(oferta);
                            }}
                            style={{
                              backgroundColor: `${oferta.universidad.color_hex}14`,
                              color: oferta.universidad.color_hex,
                              borderColor: `${oferta.universidad.color_hex}40`,
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border hover:opacity-85 font-bold text-[11px] transition-opacity cursor-pointer"
                            title={`Abrir póster oficial A3 de ${oferta.universidad.sigla}`}
                          >
                            <Download className="w-3 h-3" />
                            <span>Póster</span>
                          </button>
                        )}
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
                      </div>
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
