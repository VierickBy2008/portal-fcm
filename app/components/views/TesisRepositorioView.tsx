"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  BookOpen,
  Building2,
  Calendar,
  ExternalLink,
  Filter,
  GraduationCap,
  Loader2,
  Plus,
  Search,
  Sparkles,
  Tag,
  User,
  Users,
  X,
} from "lucide-react";
import type {
  DisenoPortadaId,
  GradoTesis,
  TesisItem,
  VistaPortal,
} from "@/app/types/portal";
import { RepositoriosHubBar } from "@/app/components/views/RepositoriosHubBar";
import { sanitizarUrlSegura } from "@/app/utils/securitySanitizer";

interface TesisRepositorioViewProps {
  disenoActivo?: DisenoPortadaId;
  navegar: (vista: VistaPortal) => void;
  lanzarToast: (msg: string) => void;
}

interface AiInterpretationResponse {
  queryTerms: string[];
  universidad?: string;
  area?: string;
  grado?: GradoTesis;
  anioMin?: number;
  anioMax?: number;
  explicacion: string;
  usedAI: boolean;
}

const FUENTE_BADGE: Record<TesisItem["fuente"], { label: string; color: string }> = {
  cybertesis_unmsm: {
    label: "Cybertesis UNMSM",
    color: "bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300 border-red-200 dark:border-red-800",
  },
  alicia_concytec: {
    label: "ALICIA CONCYTEC",
    color: "bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-800",
  },
  openalex: {
    label: "OpenAlex",
    color: "bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300 border-purple-200 dark:border-purple-800",
  },
  oai_pmh: {
    label: "Repositorio OAI-PMH",
    color: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
  },
  comunidad: {
    label: "Aporte Verificado",
    color: "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-800",
  },
};

export function TesisRepositorioView({
  disenoActivo = "academico_moderno",
  navegar,
  lanzarToast,
}: TesisRepositorioViewProps) {
  const esHarvard = disenoActivo === "harvard_editorial";

  // Estado de búsqueda y filtros
  const [query, setQuery] = useState("");
  const [aiMode, setAiMode] = useState(true);
  const [universidad, setUniversidad] = useState("");
  const [area, setArea] = useState("");
  const [tema, setTema] = useState("");
  const [autor, setAutor] = useState("");
  const [asesor, setAsesor] = useState("");
  const [grado, setGrado] = useState("");
  const [anioMin, setAnioMin] = useState("");
  const [anioMax, setAnioMax] = useState("");

  // Resultados, paginación y facetas
  const [items, setItems] = useState<TesisItem[]>([]);
  const [totalCatalogo, setTotalCatalogo] = useState(0);
  const [totalResultados, setTotalResultados] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const pageSize = 20;
  const [cargando, setCargando] = useState(true);
  const [aiInfo, setAiInfo] = useState<AiInterpretationResponse | null>(null);
  const [facetUnis, setFacetUnis] = useState<string[]>([]);
  const [facetAreas, setFacetAreas] = useState<string[]>([]);
  const [facetTemas, setFacetTemas] = useState<Array<{ nombre: string; total: number }>>([]);

  // Modal de sugerencia con extracción IA por enlace
  const [modalAbierto, setModalAbierto] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const [extrayendo, setExtrayendo] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [formTitulo, setFormTitulo] = useState("");
  const [formAutores, setFormAutores] = useState("");
  const [formAsesores, setFormAsesores] = useState("");
  const [formUniversidad, setFormUniversidad] = useState("");
  const [formFacultad, setFormFacultad] = useState("");
  const [formGrado, setFormGrado] = useState<GradoTesis>("Título Profesional");
  const [formAnio, setFormAnio] = useState(String(new Date().getFullYear()));
  const [formArea, setFormArea] = useState("Computación Científica");
  const [formTemas, setFormTemas] = useState("");
  const [formResumenIa, setFormResumenIa] = useState("");
  const [formResumenOrig, setFormResumenOrig] = useState("");
  const [formAportadoPor, setFormAportadoPor] = useState("");
  const [botTrap, setBotTrap] = useState("");

  const cargarTesis = useCallback(
    async (overrides?: { q?: string; ai?: boolean; targetPage?: number }) => {
      setCargando(true);
      try {
        const params = new URLSearchParams();
        const qVal = overrides?.q !== undefined ? overrides.q : query;
        const aiVal = overrides?.ai !== undefined ? overrides.ai : aiMode;
        const pageVal = overrides?.targetPage ?? page;
        if (qVal.trim()) params.set("q", qVal.trim());
        if (aiVal && qVal.trim()) params.set("aiMode", "true");
        if (universidad) params.set("universidad", universidad);
        if (area) params.set("area", area);
        if (tema) params.set("tema", tema);
        if (autor.trim()) params.set("autor", autor.trim());
        if (asesor.trim()) params.set("asesor", asesor.trim());
        if (grado) params.set("grado", grado);
        if (anioMin) params.set("anioMin", anioMin);
        if (anioMax) params.set("anioMax", anioMax);
        params.set("page", String(pageVal));
        params.set("pageSize", String(pageSize));

        const res = await fetch(`/api/public/tesis?${params.toString()}`, {
          cache: "no-store",
        });
        if (res.ok) {
          const data = await res.json();
          if (data.ok) {
            setItems(Array.isArray(data.items) ? data.items : []);
            setTotalCatalogo(Number(data.totalCatalogo || 0));
            setTotalResultados(Number(data.totalResultados ?? (Array.isArray(data.items) ? data.items.length : 0)));
            setTotalPages(Math.max(1, Number(data.totalPages || 1)));
            setAiInfo(data.aiInterpretation || null);
            if (data.facets) {
              setFacetUnis(data.facets.universidades || []);
              setFacetAreas(data.facets.areas || []);
              setFacetTemas(data.facets.temasPopulares || []);
            }
          }
        }
      } catch {
        // noop
      } finally {
        setCargando(false);
      }
    },
    [query, aiMode, universidad, area, tema, autor, asesor, grado, anioMin, anioMax, page]
  );

  // Reiniciar a página 1 cuando cambian filtros
  useEffect(() => {
    setPage(1);
  }, [universidad, area, tema, autor, asesor, grado, anioMin, anioMax]);

  useEffect(() => {
    const t = setTimeout(() => {
      void cargarTesis();
    }, 180);
    return () => clearTimeout(t);
  }, [cargarTesis]);

  const limpiarFiltros = () => {
    setQuery("");
    setUniversidad("");
    setArea("");
    setTema("");
    setAutor("");
    setAsesor("");
    setGrado("");
    setAnioMin("");
    setAnioMax("");
    setPage(1);
    setAiInfo(null);
  };

  const handleAnalizarUrlConIA = async () => {
    if (!urlInput.trim()) {
      lanzarToast("⚠️ Pega primero el enlace oficial HTTPS de la tesis.");
      return;
    }
    setExtrayendo(true);
    try {
      const res = await fetch("/api/public/tesis/extract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: urlInput.trim() }),
      });
      const data = await res.json();
      if (res.ok && data.ok && data.draft) {
        const d = data.draft;
        setFormTitulo(d.titulo || "");
        setFormAutores((d.autores || []).join("; "));
        setFormAsesores((d.asesores || []).join("; "));
        setFormUniversidad(d.universidad || "");
        setFormFacultad(d.facultad_escuela || "");
        setFormGrado(d.grado || "Título Profesional");
        setFormAnio(String(d.anio || new Date().getFullYear()));
        setFormArea(d.area_conocimiento || "Computación Científica");
        setFormTemas((d.temas || []).join(", "));
        setFormResumenIa(d.resumen_ia || "");
        setFormResumenOrig(d.resumen_original || "");
        lanzarToast(
          data.usedAI
            ? "✨ Agente IA extrajo y clasificó la ficha bibliográfica automáticamente."
            : "✅ Metadatos académicos extraídos del enlace. Revisa y confirma."
        );
      } else {
        lanzarToast(`⚠️ ${data?.error || "No se pudo extraer automáticamente. Puedes llenar los campos manualmente."}`);
      }
    } catch {
      lanzarToast("⚠️ Error conectando con el extractor de enlaces.");
    } finally {
      setExtrayendo(false);
    }
  };

  const handleEnviarSugerencia = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnviando(true);
    try {
      const autoresList = formAutores
        .split(/[;\n]+/)
        .map((s) => s.trim())
        .filter(Boolean);
      const asesoresList = formAsesores
        .split(/[;\n]+/)
        .map((s) => s.trim())
        .filter(Boolean);
      const temasList = formTemas
        .split(/[,;\n]+/)
        .map((s) => s.trim())
        .filter(Boolean);

      const res = await fetch("/api/public/tesis/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          titulo: formTitulo,
          autores: autoresList,
          asesores: asesoresList,
          universidad: formUniversidad,
          facultad_escuela: formFacultad,
          grado: formGrado,
          anio: Number(formAnio) || new Date().getFullYear(),
          area_conocimiento: formArea,
          temas: temasList,
          resumen_ia: formResumenIa,
          resumen_original: formResumenOrig,
          url_oficial: urlInput.trim(),
          aportado_por: formAportadoPor.trim() || "Comunidad Universitaria",
          bot_trap: botTrap,
        }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        lanzarToast("✅ Tesis enviada a moderación en /admin. ¡Gracias por aportar!");
        setModalAbierto(false);
        setUrlInput("");
        setFormTitulo("");
        setFormAutores("");
        setFormAsesores("");
        setFormUniversidad("");
        setFormTemas("");
        setFormResumenIa("");
        setFormResumenOrig("");
      } else {
        lanzarToast(`⚠️ ${data?.error || "Revisa los campos obligatorios."}`);
      }
    } catch {
      lanzarToast("⚠️ Error al enviar la sugerencia de tesis.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6 view-transition-gpu">
      {/* Conmutador entre los 3 Repositorios Separados */}
      <RepositoriosHubBar activo="/tesis" navegar={navegar} />

      {/* Banner Principal de Tesis IA */}
      <div
        className={`${
          esHarvard
            ? "rounded-none bg-gradient-to-r from-[#8B1515] via-[#2b070c] to-[#002855] border-t-4 border-amber-400"
            : "rounded-2xl bg-gradient-to-r from-[#001833] via-[#002855] to-[#4d0713] border-l-4 border-l-amber-400"
        } text-white p-6 sm:p-9 border-b-4 border-b-[#8B1515] shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6`}
      >
        <div className="space-y-2">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#8B1515]/85 border border-amber-400/35 text-[11px] font-mono uppercase tracking-widest text-amber-200 font-bold">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            REPOSITORIO DE TESIS E INVESTIGACIÓN • AGENTE IA MATHUB
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Buscador Inteligente de Tesis Universitarias
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
            Explora tesis reales indexadas desde{" "}
            <strong className="text-amber-300">Cybertesis UNMSM, ALICIA CONCYTEC y OpenAlex</strong>{" "}
            por tema, autor, asesor, universidad, grado y año, con enlace directo a la universidad de origen.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalAbierto(true)}
          className="px-5 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-extrabold shadow-lg flex items-center gap-2 shrink-0 cursor-pointer transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Sugerir Tesis con IA</span>
        </button>
      </div>

      {/* Barra de Búsqueda Natural con IA */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setPage(1);
          void cargarTesis({ q: query, ai: aiMode, targetPage: 1 });
        }}
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-3"
      >
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-[#002855] dark:text-blue-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                aiMode
                  ? 'Pregunta al Agente IA: ej. "tesis sobre redes neuronales o SVM de la UNMSM desde 2010"...'
                  : "Buscar por título, palabra clave, universidad, autor o tema..."
              }
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:border-[#002855] dark:focus:border-blue-500"
            />
          </div>

          <button
            type="button"
            onClick={() => setAiMode((prev) => !prev)}
            className={`px-4 py-3 rounded-xl text-xs font-extrabold border flex items-center justify-center gap-2 cursor-pointer transition-all shrink-0 ${
              aiMode
                ? "bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-400"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700"
            }`}
            title="Activa la interpretación de consultas en lenguaje natural con IA"
          >
            <Sparkles className="w-4 h-4" />
            <span>{aiMode ? "Modo IA Activo" : "Modo Exacto"}</span>
          </button>

          <button
            type="submit"
            disabled={cargando}
            className="px-6 py-3 rounded-xl bg-[#002855] hover:bg-blue-900 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer shrink-0 disabled:opacity-60"
          >
            {cargando ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            <span>Buscar</span>
          </button>
        </div>

        {aiInfo && (
          <div className="flex flex-wrap items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-xs text-[#002855] dark:text-blue-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
            <span className="font-semibold">{aiInfo.explicacion}</span>
            <span className="ml-auto text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/80 dark:bg-slate-900 border border-blue-200 dark:border-blue-800">
              {aiInfo.usedAI ? "Gemini IA • Cero Alucinaciones" : "Motor Semántico Local"}
            </span>
          </div>
        )}
      </form>

      {/* Layout Principal: Filtros (3 cols) + Resultados (9 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <aside className="lg:col-span-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4 h-fit shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-[#002855] dark:text-white flex items-center gap-2">
              <Filter className="w-4 h-4 text-[#8B1515]" /> Filtros de Tesis
            </h3>
            <button
              type="button"
              onClick={limpiarFiltros}
              className="text-[11px] font-bold text-red-700 dark:text-red-400 hover:underline cursor-pointer"
            >
              Limpiar
            </button>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="font-bold text-slate-600 dark:text-slate-300 block mb-1">
                Universidad
              </label>
              <select
                value={universidad}
                onChange={(e) => setUniversidad(e.target.value)}
                className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-900 dark:text-white"
              >
                <option value="">Todas las universidades</option>
                {facetUnis.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-bold text-slate-600 dark:text-slate-300 block mb-1">
                Área de Conocimiento
              </label>
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-900 dark:text-white"
              >
                <option value="">Todas las áreas</option>
                {facetAreas.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-bold text-slate-600 dark:text-slate-300 block mb-1">
                Grado Académico
              </label>
              <select
                value={grado}
                onChange={(e) => setGrado(e.target.value)}
                className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-900 dark:text-white"
              >
                <option value="">Todos los grados</option>
                <option value="Bachiller">Bachiller</option>
                <option value="Título Profesional">Título Profesional</option>
                <option value="Maestría">Maestría</option>
                <option value="Doctorado">Doctorado</option>
              </select>
            </div>

            <div>
              <label className="font-bold text-slate-600 dark:text-slate-300 block mb-1">
                Autor
              </label>
              <input
                type="text"
                value={autor}
                onChange={(e) => setAutor(e.target.value)}
                placeholder="Apellido o nombre..."
                className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="font-bold text-slate-600 dark:text-slate-300 block mb-1">
                Asesor
              </label>
              <input
                type="text"
                value={asesor}
                onChange={(e) => setAsesor(e.target.value)}
                placeholder="Nombre del asesor..."
                className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-900 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="font-bold text-slate-600 dark:text-slate-300 block mb-1">
                  Desde año
                </label>
                <input
                  type="number"
                  min={1980}
                  max={2030}
                  value={anioMin}
                  onChange={(e) => setAnioMin(e.target.value)}
                  placeholder="2015"
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-2.5 py-2 text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="font-bold text-slate-600 dark:text-slate-300 block mb-1">
                  Hasta año
                </label>
                <input
                  type="number"
                  min={1980}
                  max={2030}
                  value={anioMax}
                  onChange={(e) => setAnioMax(e.target.value)}
                  placeholder="2026"
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-2.5 py-2 text-slate-900 dark:text-white"
                />
              </div>
            </div>

            {facetTemas.length > 0 && (
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                <span className="font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5 mb-2">
                  <Tag className="w-3.5 h-3.5 text-[#8B1515]" /> Temas Populares
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {facetTemas.slice(0, 12).map((tg) => (
                    <button
                      key={tg.nombre}
                      type="button"
                      onClick={() => setTema(tema === tg.nombre ? "" : tg.nombre)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border cursor-pointer transition-colors ${
                        tema === tg.nombre
                          ? "bg-[#002855] text-white border-[#002855]"
                          : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-[#002855]"
                      }`}
                    >
                      {tg.nombre} ({tg.total})
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>

        <section className="lg:col-span-9 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
            <span>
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
              resultados (catálogo verificado:{" "}
              <strong>{totalCatalogo.toLocaleString("es-PE")}</strong> tesis)
            </span>
            {tema && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950 text-[#002855] dark:text-blue-200 font-bold">
                Tema: {tema}
                <button type="button" onClick={() => setTema("")} className="cursor-pointer">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
          </div>

          {cargando ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-12 text-center space-y-3">
              <Loader2 className="w-8 h-8 animate-spin text-[#002855] dark:text-blue-400 mx-auto" />
              <p className="text-xs font-bold text-slate-600 dark:text-slate-300">
                Consultando repositorio de tesis...
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center space-y-3">
              <GraduationCap className="w-10 h-10 text-slate-400 mx-auto" />
              <h3 className="text-sm font-extrabold text-[#002855] dark:text-white">
                No encontramos tesis con esos filtros
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Prueba quitando algún filtro, buscando otro tema o sugiere un enlace oficial con el botón{" "}
                <strong>Sugerir Tesis con IA</strong>.
              </p>
              <button
                type="button"
                onClick={limpiarFiltros}
                className="px-4 py-2 rounded-xl bg-[#002855] text-white text-xs font-bold cursor-pointer"
              >
                Ver todo el catálogo
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((t) => {
                const badge = FUENTE_BADGE[t.fuente] || FUENTE_BADGE.comunidad;
                return (
                  <article
                    key={t.id}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm hover:border-[#002855] dark:hover:border-blue-500 transition-all space-y-3"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                      <span className={`px-2.5 py-0.5 rounded-full border ${badge.color}`}>
                        {badge.label}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                        {t.grado}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                        <Calendar className="w-3 h-3" /> {t.anio}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-[#002855] dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                        {t.area_conocimiento}
                      </span>
                    </div>

                    <h2 className="text-base sm:text-lg font-extrabold text-[#002855] dark:text-white leading-snug">
                      {t.titulo}
                    </h2>

                    <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                      <span className="inline-flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-[#8B1515]" />
                        <strong>{t.universidad}</strong>
                        {t.facultad_escuela ? ` • ${t.facultad_escuela}` : ""}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-blue-600" />
                        <span>Autor(es): {(t.autores || []).join("; ")}</span>
                      </span>
                      {t.asesores && t.asesores.length > 0 && (
                        <span className="inline-flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Asesor: {t.asesores.join("; ")}</span>
                        </span>
                      )}
                    </div>

                    {t.resumen_ia && (
                      <div className="rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-3.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        <span className="font-extrabold text-[#002855] dark:text-amber-300 inline-flex items-center gap-1 mr-1.5">
                          <Sparkles className="w-3.5 h-3.5" /> Síntesis IA:
                        </span>
                        {t.resumen_ia}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex flex-wrap gap-1.5">
                        {(t.temas || []).map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => setTema(tag)}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-100 dark:hover:bg-blue-950 text-[11px] font-semibold text-slate-700 dark:text-slate-200 cursor-pointer transition-colors"
                          >
                            #{tag}
                          </button>
                        ))}
                      </div>

                      <a
                        href={sanitizarUrlSegura(t.url_oficial)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#002855] hover:bg-[#8B1515] text-white text-xs font-bold transition-colors shrink-0"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Ver tesis en repositorio oficial</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </article>
                );
              })}

              {totalPages > 1 && (
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    disabled={page <= 1 || cargando}
                    onClick={() => {
                      const next = Math.max(1, page - 1);
                      setPage(next);
                      window.scrollTo({ top: 260, behavior: "smooth" });
                    }}
                    className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-[#002855] dark:text-white disabled:opacity-40 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    ← Anterior
                  </button>

                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300">
                    <span>
                      Página <strong className="text-[#002855] dark:text-white">{page}</strong> de{" "}
                      <strong className="text-[#002855] dark:text-white">
                        {totalPages.toLocaleString("es-PE")}
                      </strong>
                    </span>
                  </div>

                  <button
                    type="button"
                    disabled={page >= totalPages || cargando}
                    onClick={() => {
                      const next = Math.min(totalPages, page + 1);
                      setPage(next);
                      window.scrollTo({ top: 260, behavior: "smooth" });
                    }}
                    className="px-4 py-2 rounded-xl bg-[#002855] hover:bg-blue-900 text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
                  >
                    Siguiente →
                  </button>
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      {/* Modal: Sugerir Tesis con Extracción IA por Enlace */}
      {modalAbierto && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-5 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-extrabold text-[#002855] dark:text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  Sugerir Tesis al Repositorio con IA
                </h3>
                <p className="text-[11px] text-slate-500">
                  Pega el enlace oficial (Cybertesis, ALICIA, DSpace, DOI) y la IA completará la ficha. Todo aporte pasa por moderación.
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

            {/* Paso 1: Pegar enlace y analizar con IA */}
            <div className="rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 p-4 space-y-2">
              <label className="text-xs font-bold text-[#002855] dark:text-blue-200 block">
                1. Enlace oficial HTTPS de la tesis (sin subir PDF)
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="url"
                  required
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://hdl.handle.net/20.500.12672/... o https://cybertesis.unmsm.edu.pe/..."
                  className="flex-1 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2.5 text-xs text-slate-900 dark:text-white"
                />
                <button
                  type="button"
                  onClick={handleAnalizarUrlConIA}
                  disabled={extrayendo}
                  className="px-4 py-2.5 rounded-xl bg-[#002855] hover:bg-blue-900 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shrink-0 disabled:opacity-60"
                >
                  {extrayendo ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Sparkles className="w-4 h-4 text-amber-300" />
                  )}
                  <span>{extrayendo ? "Analizando..." : "Extraer con IA"}</span>
                </button>
              </div>
            </div>

            {/* Paso 2: Revisar y enviar */}
            <form onSubmit={handleEnviarSugerencia} className="space-y-3 text-xs">
              {/* Campo Honeypot oculto anti-bots */}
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
                  Título de la Tesis *
                </label>
                <input
                  type="text"
                  required
                  value={formTitulo}
                  onChange={(e) => setFormTitulo(e.target.value)}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Autor(es) * (separa con ;)
                  </label>
                  <input
                    type="text"
                    required
                    value={formAutores}
                    onChange={(e) => setFormAutores(e.target.value)}
                    placeholder="Apellidos, Nombres"
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Asesor(es) (opcional)
                  </label>
                  <input
                    type="text"
                    value={formAsesores}
                    onChange={(e) => setFormAsesores(e.target.value)}
                    placeholder="Dr. Apellidos, Nombres"
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Universidad *
                  </label>
                  <input
                    type="text"
                    required
                    value={formUniversidad}
                    onChange={(e) => setFormUniversidad(e.target.value)}
                    placeholder="Universidad Nacional Mayor de San Marcos"
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Facultad / Escuela
                  </label>
                  <input
                    type="text"
                    value={formFacultad}
                    onChange={(e) => setFormFacultad(e.target.value)}
                    placeholder="Facultad de Ciencias Matemáticas"
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Grado
                  </label>
                  <select
                    value={formGrado}
                    onChange={(e) => setFormGrado(e.target.value as GradoTesis)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-900 dark:text-white"
                  >
                    <option value="Bachiller">Bachiller</option>
                    <option value="Título Profesional">Título Profesional</option>
                    <option value="Maestría">Maestría</option>
                    <option value="Doctorado">Doctorado</option>
                    <option value="Otro">Otro</option>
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
                    value={formAnio}
                    onChange={(e) => setFormAnio(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Área
                  </label>
                  <input
                    type="text"
                    value={formArea}
                    onChange={(e) => setFormArea(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Temas / Palabras clave (separados por coma)
                </label>
                <input
                  type="text"
                  value={formTemas}
                  onChange={(e) => setFormTemas(e.target.value)}
                  placeholder="Machine Learning, Series Temporales, Estadística"
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Resumen breve (completado por IA o manual)
                </label>
                <textarea
                  rows={3}
                  value={formResumenIa}
                  onChange={(e) => setFormResumenIa(e.target.value)}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Tu nombre o alias (opcional)
                </label>
                <input
                  type="text"
                  value={formAportadoPor}
                  onChange={(e) => setFormAportadoPor(e.target.value)}
                  placeholder="Estudiante FCM"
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
                  className="px-5 py-2.5 rounded-xl bg-[#8B1515] hover:bg-red-700 text-white font-bold flex items-center gap-2 cursor-pointer disabled:opacity-60"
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
