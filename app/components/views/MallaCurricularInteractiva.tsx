"use client";

import React, { useMemo, useState, useEffect } from "react";
import {
  ChevronDown,
  Download,
  ExternalLink,
  Printer,
  Sparkles,
  X,
} from "lucide-react";
import type { CarreraId, CursoMalla } from "@/app/types/portal";
import { useI18n } from "@/app/i18n/I18nProvider";

export interface TemaMallaVisual {
  borderAccent: string;
  cycleBtn: string;
  cyclePill: string;
  badgeSolid: string;
  badgeSoft: string;
  cardHoverBorder: string;
  textAccent: string;
}

interface MallaCurricularInteractivaProps {
  claveReset: string;
  titulo: string;
  subtitulo?: string;
  cursos: CursoMalla[];
  modoMalla: "acordeon" | "roadmap";
  setModoMalla: (modo: "acordeon" | "roadmap") => void;
  ciclosAbiertos: number[];
  toggleCicloAcordeon: (numCiclo: number) => void;
  esHarvard?: boolean;
  tema?: TemaMallaVisual;
  univColorHex?: string;
  univSigla?: string;
  carreraId: CarreraId;
  mostrarCreditos?: boolean;
  fuenteUrl?: string;
  fuenteNota?: string;
  handleDescargarMallaPDF?: () => void;
  handleDescargarPoster?: () => void;
  onIrRepositorioCurso?: (
    carreraId: CarreraId,
    ciclo: number | "TODOS",
    cursoId: string
  ) => void;
}

export function MallaCurricularInteractiva({
  claveReset,
  titulo,
  subtitulo = "Pasa el cursor o haz clic sobre cualquier asignatura para iluminar su cadena de prerrequisitos y los cursos futuros que desbloquea.",
  cursos,
  modoMalla,
  setModoMalla,
  ciclosAbiertos,
  toggleCicloAcordeon,
  esHarvard = false,
  tema,
  univColorHex = "#002855",
  univSigla,
  carreraId,
  mostrarCreditos = true,
  fuenteUrl,
  fuenteNota,
  handleDescargarMallaPDF,
  handleDescargarPoster,
  onIrRepositorioCurso,
}: MallaCurricularInteractivaProps) {
  const { t } = useI18n();
  const [cursoHoverCodigo, setCursoHoverCodigo] = useState<string | null>(null);
  const [cursoFijadoCodigo, setCursoFijadoCodigo] = useState<string | null>(null);

  useEffect(() => {
    setCursoHoverCodigo(null);
    setCursoFijadoCodigo(null);
  }, [claveReset]);

  const codigoActivo = cursoHoverCodigo || cursoFijadoCodigo;
  const usarColorInline = !tema;

  const relacionCursos = useMemo(() => {
    if (!codigoActivo) {
      return {
        cursoEnFoco: null as CursoMalla | null,
        prerrequisitosSet: new Set<string>(),
        desbloqueadosSet: new Set<string>(),
      };
    }
    const cursoEnFoco = cursos.find((c) => c.codigo === codigoActivo) || null;
    const prerrequisitosSet = new Set<string>(cursoEnFoco?.prerequisitos || []);
    const desbloqueadosSet = new Set<string>(
      cursos
        .filter((c) => c.prerequisitos.includes(codigoActivo))
        .map((c) => c.codigo)
    );
    return { cursoEnFoco, prerrequisitosSet, desbloqueadosSet };
  }, [codigoActivo, cursos]);

  const ciclosLista = useMemo(() => {
    if (cursos.length === 0) return [];
    return Array.from(new Set(cursos.map((c) => c.ciclo))).sort((a, b) => a - b);
  }, [cursos]);

  const tieneAlgunCredito = useMemo(
    () => mostrarCreditos && cursos.some((c) => c.creditos > 0),
    [mostrarCreditos, cursos]
  );

  const handleToggleFijarCurso = (codigo: string) => {
    setCursoFijadoCodigo((prev) => (prev === codigo ? null : codigo));
  };

  if (cursos.length === 0) return null;

  return (
    <section className="space-y-5">
      {/* CABECERA DE LA MALLA CON BOTONES Y LEYENDA */}
      <div
        className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4 print:hidden ${
          esHarvard ? "rounded-none border-t-4 border-t-[#8B1515]" : "rounded-2xl"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h2
              className={`text-lg sm:text-xl font-bold text-[#002855] dark:text-white flex flex-wrap items-center gap-2 ${
                esHarvard ? "font-harvard-serif text-2xl" : ""
              }`}
            >
              <span>{titulo}</span>
              {univSigla && (
                <span
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold text-white"
                  style={{ backgroundColor: univColorHex }}
                >
                  {univSigla}
                </span>
              )}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">{subtitulo}</p>
            {(fuenteNota || fuenteUrl) && (
              <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-slate-500 dark:text-slate-400">
                {fuenteNota && <span>{fuenteNota}</span>}
                {fuenteUrl && (
                  <a
                    href={fuenteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#002855] dark:text-blue-300 hover:underline"
                  >
                    <span>{t("common.officialLink")}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setModoMalla("acordeon")}
              style={
                usarColorInline && modoMalla === "acordeon"
                  ? { backgroundColor: univColorHex, borderColor: univColorHex }
                  : undefined
              }
              className={`px-3.5 py-2 text-xs font-bold border cursor-pointer gpu-btn ${
                esHarvard ? "rounded-none uppercase tracking-wider" : "rounded-xl"
              } ${
                modoMalla === "acordeon"
                  ? esHarvard
                    ? "bg-[#8B1515] text-white border-[#8B1515]"
                    : tema
                    ? tema.badgeSolid
                    : "text-white shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700"
              }`}
            >
              {t("carreras.viewAccordion")}
            </button>
            <button
              type="button"
              onClick={() => setModoMalla("roadmap")}
              style={
                usarColorInline && modoMalla === "roadmap"
                  ? { backgroundColor: univColorHex, borderColor: univColorHex }
                  : undefined
              }
              className={`px-3.5 py-2 text-xs font-bold border cursor-pointer gpu-btn ${
                esHarvard ? "rounded-none uppercase tracking-wider" : "rounded-xl"
              } ${
                modoMalla === "roadmap"
                  ? esHarvard
                    ? "bg-[#8B1515] text-white border-[#8B1515]"
                    : tema
                    ? tema.badgeSolid
                    : "text-white shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700"
              }`}
            >
              {t("carreras.viewRoadmap")}
            </button>
            {handleDescargarPoster && (
              <button
                type="button"
                onClick={handleDescargarPoster}
                style={
                  usarColorInline
                    ? { backgroundColor: univColorHex, borderColor: univColorHex }
                    : undefined
                }
                className={`px-3.5 py-2 ${
                  usarColorInline
                    ? "text-white hover:opacity-90"
                    : "bg-[#002855] hover:bg-[#001c3d] text-white border-[#002855]"
                } text-xs font-bold border flex items-center gap-1.5 shadow-sm cursor-pointer gpu-btn ${
                  esHarvard ? "rounded-none uppercase tracking-wider" : "rounded-xl"
                }`}
              >
                <Download className="w-3.5 h-3.5" /> {t("carreras.downloadPoster")}
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (handleDescargarMallaPDF) {
                  handleDescargarMallaPDF();
                } else if (typeof window !== "undefined") {
                  window.print();
                }
              }}
              className={`px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer gpu-btn ${
                esHarvard ? "rounded-none uppercase tracking-wider" : "rounded-xl"
              }`}
            >
              <Printer className="w-3.5 h-3.5" /> {t("carreras.viewMallaPdf")}
            </button>
          </div>
        </div>

        {/* LEYENDA VISUAL INTERACTIVA */}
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
                  {relacionCursos.desbloqueadosSet.size === 1
                    ? "curso futuro"
                    : "cursos futuros"}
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

      {/* VISTA ACORDEÓN O ROADMAP */}
      {modoMalla === "acordeon" ? (
        <div className="space-y-4">
          {ciclosLista.map((numCiclo) => {
            const cursosCiclo = cursos.filter((c) => c.ciclo === numCiclo);
            const totalCreditos = cursosCiclo.reduce(
              (acc, c) => acc + c.creditos,
              0
            );
            const abierto = ciclosAbiertos.includes(numCiclo);

            return (
              <div
                key={numCiclo}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleCicloAcordeon(numCiclo)}
                  style={
                    usarColorInline
                      ? {
                          background: `linear-gradient(90deg, #0b1e3b 0%, ${univColorHex} 140%)`,
                        }
                      : undefined
                  }
                  className={`w-full px-5 py-4 flex items-center justify-between ${
                    tema ? tema.cycleBtn : ""
                  } text-white transition-colors cursor-pointer`}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      style={
                        usarColorInline
                          ? { backgroundColor: univColorHex }
                          : undefined
                      }
                      className={`px-3 py-1 rounded-lg text-xs font-bold ${
                        tema ? tema.cyclePill : "text-white"
                      } shadow-sm border border-white/20`}
                    >
                      CICLO {numCiclo}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-white">
                      {cursosCiclo.length}{" "}
                      {cursosCiclo.length === 1 ? "Asignatura" : "Asignaturas"}
                    </span>
                    {tieneAlgunCredito && totalCreditos > 0 && (
                      <span className="text-xs text-white/85 font-mono">
                        • {totalCreditos.toFixed(1)} Créditos
                      </span>
                    )}
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-white transition-transform duration-300 ${
                      abierto ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`accordion-grid-gpu ${
                    abierto ? "is-open" : "is-closed"
                  }`}
                >
                  <div className="accordion-inner-gpu">
                    <div className="p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 bg-slate-50/70 dark:bg-slate-950/40">
                      {cursosCiclo.map((cur) => {
                        const esEnFoco = codigoActivo === cur.codigo;
                        const esPrereq = relacionCursos.prerrequisitosSet.has(
                          cur.codigo
                        );
                        const esDesbloqueado =
                          relacionCursos.desbloqueadosSet.has(cur.codigo);
                        const atenuado = Boolean(
                          codigoActivo &&
                            !esEnFoco &&
                            !esPrereq &&
                            !esDesbloqueado
                        );
                        const desbloqueaCount = cursos.filter((x) =>
                          x.prerequisitos.includes(cur.codigo)
                        ).length;

                        let cardClasses = `border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 ${
                          tema ? tema.cardHoverBorder : "hover:border-slate-400"
                        }`;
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
                                  style={
                                    usarColorInline
                                      ? {
                                          color: univColorHex,
                                          borderColor: `${univColorHex}33`,
                                          backgroundColor: `${univColorHex}12`,
                                        }
                                      : undefined
                                  }
                                  className={`font-mono text-xs font-bold px-2.5 py-0.5 rounded border ${
                                    tema ? tema.badgeSoft : ""
                                  }`}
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
                                    {cur.tipo_curso === "O"
                                      ? "Obligatorio"
                                      : "Electivo"}
                                  </span>
                                  {tieneAlgunCredito && cur.creditos > 0 && (
                                    <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                                      {cur.creditos.toFixed(1)} cr.
                                    </span>
                                  )}
                                </div>
                              </div>

                              <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white leading-snug">
                                {cur.nombre_curso}
                              </h4>

                              {(esEnFoco || esPrereq || esDesbloqueado) && (
                                <div className="pt-0.5">
                                  {esEnFoco && (
                                    <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-[#002855] dark:bg-blue-600 text-white shadow-2xs">
                                      Requiere:{" "}
                                      {cur.prerequisitos.length > 0
                                        ? `[${cur.prerequisitos.join(", ")}]`
                                        : "Ninguno"}{" "}
                                      • Desbloquea: {desbloqueaCount}{" "}
                                      {desbloqueaCount === 1
                                        ? "curso futuro"
                                        : "cursos futuros"}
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

                            <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] gap-2">
                              <span className="text-slate-600 dark:text-slate-400 truncate">
                                Pre-req:{" "}
                                <strong className="text-slate-900 dark:text-slate-200 font-mono">
                                  {cur.prerequisitos.length > 0
                                    ? cur.prerequisitos.join(", ")
                                    : "Ninguno"}
                                </strong>
                              </span>
                              {onIrRepositorioCurso && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onIrRepositorioCurso(
                                      carreraId,
                                      cur.ciclo,
                                      cur.id
                                    );
                                  }}
                                  style={
                                    usarColorInline
                                      ? { color: univColorHex }
                                      : undefined
                                  }
                                  className={`shrink-0 ${
                                    tema ? tema.textAccent : ""
                                  } dark:text-blue-300 hover:underline font-bold cursor-pointer`}
                                >
                                  Materiales →
                                </button>
                              )}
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
            const cursosCiclo = cursos.filter((c) => c.ciclo === numCiclo);
            const totalCred = cursosCiclo.reduce(
              (acc, c) => acc + c.creditos,
              0
            );
            return (
              <div
                key={numCiclo}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden flex flex-col"
              >
                <div
                  style={
                    usarColorInline
                      ? {
                          background: `linear-gradient(90deg, #0b1e3b 0%, ${univColorHex} 140%)`,
                          borderBottomColor: univColorHex,
                        }
                      : undefined
                  }
                  className={`${
                    tema ? `${tema.cycleBtn} ${tema.borderAccent}` : ""
                  } text-white px-4 py-2.5 flex items-center justify-between border-b-2`}
                >
                  <span className="text-xs font-bold">CICLO {numCiclo}</span>
                  {tieneAlgunCredito && totalCred > 0 ? (
                    <span className="text-[11px] font-mono text-white/90">
                      {totalCred.toFixed(0)} cr.
                    </span>
                  ) : (
                    <span className="text-[11px] font-mono text-white/90">
                      {cursosCiclo.length} cursos
                    </span>
                  )}
                </div>
                <div className="p-3 space-y-2.5 flex-1 bg-slate-50/50 dark:bg-slate-950/40">
                  {cursosCiclo.map((cur) => {
                    const esEnFoco = codigoActivo === cur.codigo;
                    const esPrereq = relacionCursos.prerrequisitosSet.has(
                      cur.codigo
                    );
                    const esDesbloqueado =
                      relacionCursos.desbloqueadosSet.has(cur.codigo);
                    const atenuado = Boolean(
                      codigoActivo &&
                        !esEnFoco &&
                        !esPrereq &&
                        !esDesbloqueado
                    );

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
                          <span
                            style={
                              usarColorInline
                                ? { color: univColorHex }
                                : undefined
                            }
                            className={`font-mono font-bold ${
                              tema ? tema.textAccent : ""
                            } dark:text-blue-300`}
                          >
                            {cur.codigo}
                          </span>
                          {tieneAlgunCredito && cur.creditos > 0 && (
                            <span className="font-semibold text-slate-600 dark:text-slate-400">
                              {cur.creditos.toFixed(1)} cr.
                            </span>
                          )}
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
  );
}
