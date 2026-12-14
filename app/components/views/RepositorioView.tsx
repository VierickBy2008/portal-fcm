"use client";

import React from "react";
import { BookOpen, Download, Filter, FolderGit2, Search, Upload, UserCheck } from "lucide-react";
import type {
  Carrera,
  CarreraId,
  CursoMalla,
  DisenoPortadaId,
  MaterialRepositorio,
  TipoArchivo,
  VistaPortal,
} from "@/app/types/portal";
import { TEMA_CARRERA } from "@/app/data/portalInitialData";
import { RepositoriosHubBar } from "@/app/components/views/RepositoriosHubBar";
import { sanitizarTextoEnriquecido, sanitizarUrlSegura } from "@/app/utils/securitySanitizer";

interface RepositorioViewProps {
  disenoActivo?: DisenoPortadaId;
  navegar?: (vista: VistaPortal) => void;
  carreras: Carrera[];
  malla: CursoMalla[];
  repoFiltroCarrera: "TODAS" | CarreraId;
  setRepoFiltroCarrera: (v: "TODAS" | CarreraId) => void;
  repoFiltroCiclo: "TODOS" | number;
  setRepoFiltroCiclo: (v: "TODOS" | number) => void;
  repoFiltroCurso: string;
  setRepoFiltroCurso: (v: string) => void;
  repoFiltroTipo: "TODOS" | TipoArchivo;
  setRepoFiltroTipo: (v: "TODOS" | TipoArchivo) => void;
  repoBusquedaTexto: string;
  setRepoBusquedaTexto: (v: string) => void;
  cursosDisponiblesFiltroRepo: CursoMalla[];
  materialesFiltradosRepo: MaterialRepositorio[];
  materialesPaginadosRepo: MaterialRepositorio[];
  inicioIndiceRepo: number;
  finIndiceRepo: number;
  totalPaginasRepo: number;
  repoPaginaActual: number;
  cambiarPaginaRepo: (p: number) => void;
  obtenerNumerosPaginaRepo: () => (number | "...")[];
  renderIconoArchivo: (tipo: TipoArchivo) => React.ReactNode;
  onAbrirModalSubir: () => void;
}

export function RepositorioView({
  disenoActivo = "bento_moderno",
  navegar,
  carreras,
  malla,
  repoFiltroCarrera,
  setRepoFiltroCarrera,
  repoFiltroCiclo,
  setRepoFiltroCiclo,
  repoFiltroCurso,
  setRepoFiltroCurso,
  repoFiltroTipo,
  setRepoFiltroTipo,
  repoBusquedaTexto,
  setRepoBusquedaTexto,
  cursosDisponiblesFiltroRepo,
  materialesFiltradosRepo,
  materialesPaginadosRepo,
  inicioIndiceRepo,
  finIndiceRepo,
  totalPaginasRepo,
  repoPaginaActual,
  cambiarPaginaRepo,
  obtenerNumerosPaginaRepo,
  renderIconoArchivo,
  onAbrirModalSubir,
}: RepositorioViewProps) {
  const esHarvard = disenoActivo === "harvard_editorial";
  const esAcademico = disenoActivo === "academico_moderno";

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-10 space-y-8 view-transition-gpu">
      {navegar && <RepositoriosHubBar activo="/repositorio" navegar={navegar} />}
      {esHarvard ? (
        <div className="rounded-none bg-gradient-to-r from-[#8B1515] via-[#2b070c] to-[#002855] text-white p-6 sm:p-10 border-t-4 border-amber-400 border-b-4 border-b-[#8B1515] shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-amber-300 font-bold">
              <BookOpen className="w-3.5 h-3.5" />
              CATÁLOGO BIBLIOGRÁFICO Y REPOSITORIO ACADÉMICO • FCM HOLLIS
            </span>
            <h1 className="text-2xl sm:text-4xl font-bold text-white font-harvard-serif tracking-tight">
              Biblioteca Digital y Archivo de Cátedra
            </h1>
            <p className="text-xs sm:text-sm text-amber-100/90 max-w-2xl leading-relaxed">
              Consulta monografías, exámenes resueltos, apuntes en LaTeX, sílabos oficiales y código científico indexado por{" "}
              <strong className="text-white">I. Escuela ➔ II. Ciclo ➔ III. Asignatura ➔ IV. Formato</strong>.
            </p>
          </div>
          <button
            onClick={onAbrirModalSubir}
            className="px-6 py-3.5 rounded-none bg-amber-400 hover:bg-amber-300 text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-950 shadow-lg flex items-center gap-2 shrink-0 cursor-pointer gpu-btn"
          >
            <Upload className="w-4 h-4" /> Aportar Manuscrito / Recurso
          </button>
        </div>
      ) : esAcademico ? (
        <div className="rounded-2xl bg-gradient-to-r from-[#001833] via-[#002855] to-[#4d0713] text-white p-6 sm:p-9 border-l-4 border-l-amber-400 border-b-4 border-b-[#8B1515] shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#8B1515]/80 border border-amber-400/30 text-[11px] font-mono uppercase tracking-widest text-amber-200 font-bold">
              <BookOpen className="w-3.5 h-3.5 text-amber-300" />
              CAMPUS ACADÉMICO MODERNO • BIBLIOTECA Y SÍLABOS FCM
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Repositorio Digital y Material de Cátedra
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
              Filtra sílabos oficiales, exámenes resueltos, guías en LaTeX y repositorios de código por{" "}
              <strong className="text-amber-300">Escuela ➔ Ciclo ➔ Asignatura ➔ Formato</strong>.
            </p>
          </div>
          <button
            onClick={onAbrirModalSubir}
            className="px-5 py-3.5 rounded-xl bg-[#8B1515] hover:bg-red-700 text-xs sm:text-sm font-extrabold text-white border border-amber-400/30 shadow-lg flex items-center gap-2 shrink-0 cursor-pointer gpu-btn"
          >
            <Upload className="w-4 h-4 text-amber-300" /> ➕ Aportar Recurso Académico
          </button>
        </div>
      ) : (
        <div className="rounded-3xl bg-[#002855] text-white p-6 sm:p-8 border-b-4 border-red-700 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <span className="text-xs font-mono uppercase text-red-300 font-bold">
              Comunidad Académica FCM • /repositorio
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Repositorio Académico de la Facultad
            </h1>
            <p className="text-xs sm:text-sm text-blue-100 max-w-2xl">
              Filtra exámenes resueltos, apuntes en LaTeX, libros y código por{" "}
              <strong>Carrera ➔ Ciclo ➔ Curso ➔ Formato</strong>.
            </p>
          </div>
          <button
            onClick={onAbrirModalSubir}
            className="px-5 py-3.5 rounded-xl bg-red-700 hover:bg-red-600 text-xs sm:text-sm font-bold text-white shadow-lg flex items-center gap-2 shrink-0 cursor-pointer gpu-btn"
          >
            <Upload className="w-4 h-4" /> ➕ Aportar Material Académico
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside
          className={`lg:col-span-3 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5 h-fit shadow-sm ${
            esHarvard
              ? "rounded-none border-t-4 border-t-[#8B1515]"
              : "rounded-2xl"
          }`}
        >
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3
              className={`text-sm font-bold text-[#002855] dark:text-white flex items-center gap-2 ${
                esHarvard ? "font-harvard-serif uppercase tracking-wider" : ""
              }`}
            >
              <Filter className="w-4 h-4 text-[#8B1515] dark:text-red-400" />{" "}
              {esHarvard ? "Índice de Catalogación" : "Filtros Acumulativos"}
            </h3>
            <button
              onClick={() => {
                setRepoFiltroCarrera("TODAS");
                setRepoFiltroCiclo("TODOS");
                setRepoFiltroCurso("TODOS");
                setRepoFiltroTipo("TODOS");
                setRepoBusquedaTexto("");
              }}
              className="text-xs font-bold text-red-700 hover:underline cursor-pointer"
            >
              Reiniciar
            </button>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              {esHarvard ? "I. Escuela Profesional" : "1. Carrera Profesional"}
            </label>
            <select
              value={repoFiltroCarrera}
              onChange={(e) => {
                setRepoFiltroCarrera(e.target.value as "TODAS" | CarreraId);
                setRepoFiltroCurso("TODOS");
              }}
              className={`w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:border-red-500 ${
                esHarvard ? "rounded-none" : "rounded-xl"
              }`}
            >
              <option value="TODAS">Todas las Carreras (4)</option>
              {carreras.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              {esHarvard ? "II. Ciclo Académico (I - X)" : "2. Ciclo Académico (1 - 10)"}
            </label>
            <select
              value={repoFiltroCiclo}
              onChange={(e) => {
                setRepoFiltroCiclo(e.target.value === "TODOS" ? "TODOS" : Number(e.target.value));
                setRepoFiltroCurso("TODOS");
              }}
              className={`w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:border-red-500 ${
                esHarvard ? "rounded-none" : "rounded-xl"
              }`}
            >
              <option value="TODOS">Todos los Ciclos</option>
              {Array.from({ length: 10 }, (_, i) => i + 1).map((c) => (
                <option key={c} value={c}>
                  Ciclo {c}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              {esHarvard
                ? `III. Asignatura (${cursosDisponiblesFiltroRepo.length})`
                : `3. Curso (${cursosDisponiblesFiltroRepo.length})`}
            </label>
            <select
              value={repoFiltroCurso}
              onChange={(e) => setRepoFiltroCurso(e.target.value)}
              className={`w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:border-red-500 ${
                esHarvard ? "rounded-none" : "rounded-xl"
              }`}
            >
              <option value="TODOS">Todos los cursos</option>
              {cursosDisponiblesFiltroRepo.map((cur) => (
                <option key={cur.id} value={cur.id}>
                  [{cur.codigo}] {cur.nombre_curso}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              {esHarvard ? "IV. Tipo de Documento" : "4. Formato de Archivo"}
            </label>
            <select
              value={repoFiltroTipo}
              onChange={(e) => setRepoFiltroTipo(e.target.value as "TODOS" | TipoArchivo)}
              className={`w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:border-red-500 ${
                esHarvard ? "rounded-none" : "rounded-xl"
              }`}
            >
              <option value="TODOS">Todos los formatos</option>
              <option value="Examen">Examen Resuelto</option>
              <option value="Apunte">Apuntes LaTeX / Clase</option>
              <option value="Codigo">Código Fuente / Lab</option>
              <option value="PDF">Libro / Guía PDF</option>
              <option value="Silabo">Sílabo Oficial</option>
            </select>
          </div>
        </aside>

        <section id="seccion-recursos-repo" className="lg:col-span-9 space-y-4 scroll-mt-28">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={repoBusquedaTexto}
              onChange={(e) => setRepoBusquedaTexto(e.target.value)}
              placeholder="Filtrar recursos por título, código de curso, nombre del curso o docente..."
              className={`w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-red-500 shadow-xs ${
                esHarvard ? "rounded-none border-l-4 border-l-[#8B1515]" : "rounded-xl"
              }`}
            />
          </div>

          {materialesFiltradosRepo.length === 0 ? (
            <div
              className={`border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-12 text-center space-y-3 ${
                esHarvard ? "rounded-none border-t-4 border-t-[#8B1515]" : "rounded-2xl"
              }`}
            >
              <FolderGit2 className="w-10 h-10 text-slate-400 mx-auto" />
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                No hay materiales aprobados para esta selección
              </h3>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {materialesPaginadosRepo.map((mat) => {
                  const curso = malla.find((c) => c.id === mat.curso_id);
                  const carrera = carreras.find((ca) => ca.id === mat.carrera_id);
                  return (
                    <article
                      key={mat.id}
                      className={`border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4 shadow-sm ${
                        esHarvard
                          ? "rounded-none border-t-4 border-t-[#8B1515] harvard-card-gpu"
                          : "rounded-2xl hover:border-[#002855] dark:hover:border-blue-600 gpu-card"
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`px-2.5 py-1 text-xs font-mono font-bold bg-red-50 dark:bg-red-950/60 text-[#8B1515] dark:text-red-300 border border-red-200 dark:border-red-800 ${
                              esHarvard ? "rounded-none" : "rounded-md"
                            }`}
                          >
                            [{curso?.codigo || "CURSO"}] • Ciclo {mat.ciclo || curso?.ciclo || 1}
                          </span>
                          <span
                            className={`px-2.5 py-1 text-[11px] font-bold border ${
                              esHarvard ? "rounded-none" : "rounded-md"
                            } ${TEMA_CARRERA[mat.carrera_id].badgeSoft}`}
                          >
                            {carrera?.nombre}
                          </span>
                        </div>
                        <div className="flex items-start gap-3">
                          <div
                            className={`p-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shrink-0 mt-0.5 ${
                              esHarvard ? "rounded-none" : "rounded-xl"
                            }`}
                          >
                            {renderIconoArchivo(mat.tipo_archivo)}
                          </div>
                          <div className="space-y-1">
                            <h3
                              className={`font-bold text-sm text-[#002855] dark:text-white leading-snug ${
                                esHarvard ? "font-harvard-serif text-base" : ""
                              }`}
                            >
                              {sanitizarTextoEnriquecido(mat.titulo)}
                            </h3>
                            <p className="text-xs text-[#8B1515] dark:text-red-400 font-bold">
                              Asignatura: {curso?.nombre_curso}
                            </p>
                            <p className="text-xs text-slate-700 dark:text-slate-300 flex items-center gap-1.5 pt-0.5">
                              <UserCheck className="w-3.5 h-3.5 text-[#002855] dark:text-blue-400" />
                              <span>
                                Cátedra: <strong>{sanitizarTextoEnriquecido(mat.docente)}</strong>
                              </span>
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                        <span className="text-slate-500 dark:text-slate-400">
                          Aportado por:{" "}
                          <strong className="text-slate-800 dark:text-slate-200">
                            {sanitizarTextoEnriquecido(mat.autor_alias)}
                          </strong>
                        </span>
                        <a
                          href={sanitizarUrlSegura(mat.url_archivo)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`px-3.5 py-1.5 text-white font-bold flex items-center gap-1.5 gpu-btn ${
                            esHarvard
                              ? "rounded-none bg-[#8B1515] hover:bg-[#002855] uppercase tracking-wider text-[11px]"
                              : "rounded-xl bg-[#002855] hover:bg-blue-900"
                          }`}
                        >
                          <Download className="w-3.5 h-3.5" /> Descargar
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* BARRA DE PAGINACIÓN INSTITUCIONAL FCM */}
              <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col items-center gap-3">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Mostrando{" "}
                  <strong className="text-[#002855] dark:text-blue-400">
                    {materialesFiltradosRepo.length === 0 ? 0 : inicioIndiceRepo + 1}
                  </strong>{" "}
                  -{" "}
                  <strong className="text-[#002855] dark:text-blue-400">{finIndiceRepo}</strong> de{" "}
                  <strong className="text-[#002855] dark:text-blue-400">
                    {materialesFiltradosRepo.length}
                  </strong>{" "}
                  materiales académicos
                </p>

                {totalPaginasRepo > 1 && (
                  <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onClick={() => cambiarPaginaRepo(repoPaginaActual - 1)}
                      disabled={repoPaginaActual <= 1}
                      className={`px-3.5 py-2 text-xs font-bold transition-all flex items-center gap-1 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-700 hover:text-[#002855] dark:hover:text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-xs ${
                        esHarvard ? "rounded-none" : "rounded-xl"
                      }`}
                    >
                      ← Anterior
                    </button>

                    <div className="flex items-center gap-1 sm:gap-1.5">
                      {obtenerNumerosPaginaRepo().map((p, idx) => {
                        if (p === "...") {
                          return (
                            <span
                              key={`p-dots-${idx}`}
                              className="w-8 h-8 flex items-center justify-center text-xs font-bold text-slate-400"
                            >
                              ...
                            </span>
                          );
                        }
                        const esActiva = p === repoPaginaActual;
                        return (
                          <button
                            key={`p-num-${p}`}
                            type="button"
                            onClick={() => cambiarPaginaRepo(p)}
                            className={`min-w-[34px] sm:min-w-[38px] h-[34px] sm:h-[38px] px-2 text-xs sm:text-sm transition-all duration-150 flex items-center justify-center cursor-pointer ${
                              esHarvard ? "rounded-none" : "rounded-xl"
                            } ${
                              esActiva
                                ? esHarvard
                                  ? "bg-[#8B1515] text-white font-bold shadow-md border border-[#8B1515]"
                                  : "bg-[#002855] dark:bg-blue-600 text-white font-bold shadow-md scale-105 border border-[#002855] dark:border-blue-500"
                                : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-700 hover:text-[#002855] font-bold border border-slate-200 dark:border-slate-700 shadow-xs"
                            }`}
                          >
                            {p}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => cambiarPaginaRepo(repoPaginaActual + 1)}
                      disabled={repoPaginaActual >= totalPaginasRepo}
                      className={`px-3.5 py-2 text-xs font-bold transition-all flex items-center gap-1 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-700 hover:text-[#002855] dark:hover:text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-xs ${
                        esHarvard ? "rounded-none" : "rounded-xl"
                      }`}
                    >
                      Siguiente →
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
