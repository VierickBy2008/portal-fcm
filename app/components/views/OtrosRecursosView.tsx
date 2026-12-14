"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  BookOpen,
  Building2,
  Calendar,
  ExternalLink,
  Library,
  Loader2,
  Plus,
  Search,
  X,
} from "lucide-react";
import type {
  CategoriaRecurso,
  DisenoPortadaId,
  OtroRecursoItem,
  VistaPortal,
} from "@/app/types/portal";
import { RepositoriosHubBar } from "@/app/components/views/RepositoriosHubBar";
import { sanitizarUrlSegura } from "@/app/utils/securitySanitizer";

interface OtrosRecursosViewProps {
  disenoActivo?: DisenoPortadaId;
  navegar: (vista: VistaPortal) => void;
  lanzarToast: (msg: string) => void;
}

const CATEGORIAS: CategoriaRecurso[] = [
  "Artículo",
  "Libro",
  "Dataset",
  "Software / Código",
  "Guía / Manual",
];

export function OtrosRecursosView({
  disenoActivo = "academico_moderno",
  navegar,
  lanzarToast,
}: OtrosRecursosViewProps) {
  const esHarvard = disenoActivo === "harvard_editorial";

  const [query, setQuery] = useState("");
  const [categoria, setCategoria] = useState("");
  const [institucion, setInstitucion] = useState("");
  const [items, setItems] = useState<OtroRecursoItem[]>([]);
  const [instituciones, setInstituciones] = useState<string[]>([]);
  const [totalCatalogo, setTotalCatalogo] = useState(0);
  const [totalResultados, setTotalResultados] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const pageSize = 18;
  const [cargando, setCargando] = useState(true);

  // Modal sugerir recurso (comunidad con moderación)
  const [modalAbierto, setModalAbierto] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [titulo, setTitulo] = useState("");
  const [catForm, setCatForm] = useState<CategoriaRecurso>("Artículo");
  const [autores, setAutores] = useState("");
  const [instForm, setInstForm] = useState("");
  const [anio, setAnio] = useState(String(new Date().getFullYear()));
  const [temas, setTemas] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [urlExterna, setUrlExterna] = useState("");
  const [aportadoPor, setAportadoPor] = useState("");
  const [botTrap, setBotTrap] = useState("");

  const cargarRecursos = useCallback(async () => {
    setCargando(true);
    try {
      const params = new URLSearchParams();
      if (query.trim()) params.set("q", query.trim());
      if (categoria) params.set("categoria", categoria);
      if (institucion) params.set("institucion", institucion);
      params.set("page", String(page));
      params.set("pageSize", String(pageSize));

      const res = await fetch(`/api/public/recursos?${params.toString()}`, {
        cache: "no-store",
      });
      if (res.ok) {
        const data = await res.json();
        if (data.ok) {
          setItems(Array.isArray(data.items) ? data.items : []);
          setTotalCatalogo(Number(data.totalCatalogo || 0));
          setTotalResultados(Number(data.totalResultados ?? (Array.isArray(data.items) ? data.items.length : 0)));
          setTotalPages(Math.max(1, Number(data.totalPages || 1)));
          if (data.facets?.instituciones) {
            setInstituciones(data.facets.instituciones);
          }
        }
      }
    } catch {
      // noop
    } finally {
      setCargando(false);
    }
  }, [query, categoria, institucion, page]);

  useEffect(() => {
    setPage(1);
  }, [query, categoria, institucion]);

  useEffect(() => {
    const t = setTimeout(() => {
      void cargarRecursos();
    }, 150);
    return () => clearTimeout(t);
  }, [cargarRecursos]);

  const handleEnviarRecurso = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnviando(true);
    try {
      const res = await fetch("/api/public/recursos/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          titulo,
          categoria: catForm,
          autores: autores
            .split(/[;\n]+/)
            .map((s) => s.trim())
            .filter(Boolean),
          institucion: instForm || "Comunidad Universitaria",
          anio: Number(anio) || new Date().getFullYear(),
          temas: temas
            .split(/[,;\n]+/)
            .map((s) => s.trim())
            .filter(Boolean),
          descripcion,
          url_externa: urlExterna.trim(),
          aportado_por: aportadoPor.trim() || "Comunidad Universitaria",
          bot_trap: botTrap,
        }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        lanzarToast("✅ Recurso enviado a moderación en /admin. ¡Gracias!");
        setModalAbierto(false);
        setTitulo("");
        setAutores("");
        setInstForm("");
        setTemas("");
        setDescripcion("");
        setUrlExterna("");
      } else {
        lanzarToast(`⚠️ ${data?.error || "Revisa los datos ingresados."}`);
      }
    } catch {
      lanzarToast("⚠️ Error al enviar el recurso.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6 view-transition-gpu">
      <RepositoriosHubBar activo="/recursos" navegar={navegar} />

      <div
        className={`${
          esHarvard
            ? "rounded-none bg-gradient-to-r from-[#002855] via-[#102a4c] to-[#8B1515] border-t-4 border-amber-400"
            : "rounded-2xl bg-gradient-to-r from-[#001833] via-[#002855] to-[#1e3a5f] border-l-4 border-l-emerald-400"
        } text-white p-6 sm:p-9 border-b-4 border-b-[#8B1515] shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6`}
      >
        <div className="space-y-2">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-900/70 border border-emerald-400/35 text-[11px] font-mono uppercase tracking-widest text-emerald-200 font-bold">
            <Library className="w-3.5 h-3.5" />
            BIBLIOTECA COMPLEMENTARIA • OTROS RECURSOS
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Papers Científicos, Libros Abiertos, Datasets y Código
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
            Espacio separado de las tesis y materiales de curso. Incluye artículos científicos enrutados
            automáticamente desde OpenAlex/ALICIA y aportes verificados de la comunidad.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalAbierto(true)}
          className="px-5 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-extrabold shadow-lg flex items-center gap-2 shrink-0 cursor-pointer transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Sugerir Recurso</span>
        </button>
      </div>

      {/* Filtros horizontales */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar artículos, libros abiertos, datasets, software o temas..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white"
          />
        </div>

        <select
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
          className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2.5 text-xs font-semibold text-slate-900 dark:text-white"
        >
          <option value="">Todas las categorías</option>
          {CATEGORIAS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={institucion}
          onChange={(e) => setInstitucion(e.target.value)}
          className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2.5 text-xs font-semibold text-slate-900 dark:text-white max-w-xs"
        >
          <option value="">Todas las instituciones</option>
          {instituciones.map((inst) => (
            <option key={inst} value={inst}>
              {inst}
            </option>
          ))}
        </select>
      </div>

      {/* Contador de resultados */}
      <div className="text-xs text-slate-600 dark:text-slate-400">
        Mostrando{" "}
        <strong className="text-[#002855] dark:text-white">
          {totalResultados === 0
            ? 0
            : `${((page - 1) * pageSize + 1).toLocaleString("es-PE")}–${Math.min(
                page * pageSize,
                totalResultados
              ).toLocaleString("es-PE")}`}
        </strong>{" "}
        de{" "}
        <strong className="text-[#002855] dark:text-white">
          {totalResultados.toLocaleString("es-PE")}
        </strong>{" "}
        recursos (catálogo verificado: <strong>{totalCatalogo.toLocaleString("es-PE")}</strong>)
      </div>

      {/* Grid de Recursos */}
      {cargando ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-12 text-center">
          <Loader2 className="w-7 h-7 animate-spin text-[#002855] dark:text-blue-400 mx-auto" />
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center space-y-2">
          <Library className="w-9 h-9 text-slate-400 mx-auto" />
          <p className="text-sm font-bold text-[#002855] dark:text-white">
            Sin resultados para estos filtros
          </p>
          <p className="text-xs text-slate-500">
            Prueba otra categoría o sugiere un enlace útil para toda la comunidad universitaria.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((r) => (
            <article
              key={r.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm hover:border-[#002855] dark:hover:border-blue-500 transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                    {r.categoria}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    <Calendar className="w-3 h-3" /> {r.anio}
                  </span>
                  {r.fuente === "openalex" && (
                    <span className="px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300">
                      OpenAlex / Enrutado IA
                    </span>
                  )}
                </div>

                <h2 className="text-sm sm:text-base font-extrabold text-[#002855] dark:text-white leading-snug">
                  {r.titulo}
                </h2>

                <p className="text-xs text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-[#8B1515] shrink-0" />
                  <span className="truncate">
                    <strong>{r.institucion}</strong>
                    {r.autores?.length ? ` • ${r.autores.slice(0, 3).join(", ")}` : ""}
                  </span>
                </p>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                  {r.descripcion}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="flex flex-wrap gap-1">
                  {(r.temas || []).slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold text-slate-600 dark:text-slate-300"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
                <a
                  href={sanitizarUrlSegura(r.url_externa)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#002855] hover:bg-[#8B1515] text-white text-xs font-bold transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Abrir enlace</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            disabled={page <= 1 || cargando}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              window.scrollTo({ top: 240, behavior: "smooth" });
            }}
            className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-[#002855] dark:text-white disabled:opacity-40 cursor-pointer"
          >
            ← Anterior
          </button>
          <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
            Página <strong className="text-[#002855] dark:text-white">{page}</strong> de{" "}
            <strong className="text-[#002855] dark:text-white">
              {totalPages.toLocaleString("es-PE")}
            </strong>
          </span>
          <button
            type="button"
            disabled={page >= totalPages || cargando}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 240, behavior: "smooth" });
            }}
            className="px-4 py-2 rounded-xl bg-[#002855] hover:bg-blue-900 text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
          >
            Siguiente →
          </button>
        </div>
      )}

      {/* Modal: Sugerir Recurso Comunitario */}
      {modalAbierto && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-4 my-8">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-extrabold text-[#002855] dark:text-white">
                  Sugerir Recurso a Otros Materiales
                </h3>
                <p className="text-[11px] text-slate-500">
                  Papers, libros libres, datasets o código científico. Se revisará en /admin antes de publicarse.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalAbierto(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleEnviarRecurso} className="space-y-3 text-xs">
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={botTrap}
                onChange={(e) => setBotTrap(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Título *
                </label>
                <input
                  type="text"
                  required
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Categoría *
                  </label>
                  <select
                    value={catForm}
                    onChange={(e) => setCatForm(e.target.value as CategoriaRecurso)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-900 dark:text-white"
                  >
                    {CATEGORIAS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Año *
                  </label>
                  <input
                    type="number"
                    required
                    min={1950}
                    max={2035}
                    value={anio}
                    onChange={(e) => setAnio(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Enlace oficial HTTPS *
                </label>
                <input
                  type="url"
                  required
                  value={urlExterna}
                  onChange={(e) => setUrlExterna(e.target.value)}
                  placeholder="https://arxiv.org/abs/... o https://github.com/..."
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Autor(es) (separa con ;)
                  </label>
                  <input
                    type="text"
                    value={autores}
                    onChange={(e) => setAutores(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Universidad / Institución
                  </label>
                  <input
                    type="text"
                    value={instForm}
                    onChange={(e) => setInstForm(e.target.value)}
                    placeholder="UNMSM / MIT / arXiv"
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Temas (separados por coma)
                </label>
                <input
                  type="text"
                  value={temas}
                  onChange={(e) => setTemas(e.target.value)}
                  placeholder="Python, Estadística, Dataset Médico"
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Descripción breve *
                </label>
                <textarea
                  rows={3}
                  required
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Tu nombre o alias (opcional)
                </label>
                <input
                  type="text"
                  value={aportadoPor}
                  onChange={(e) => setAportadoPor(e.target.value)}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-900 dark:text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalAbierto(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={enviando}
                  className="px-5 py-2.5 rounded-xl bg-[#002855] hover:bg-blue-900 text-white font-bold flex items-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {enviando && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Enviar a Moderación</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
