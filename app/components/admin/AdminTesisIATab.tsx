"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Library,
  Loader2,
  RefreshCw,
  Rocket,
  Sparkles,
  Trash2,
  XCircle,
} from "lucide-react";
import type { TesisItem, OtroRecursoItem } from "@/app/types/portal";
import { sanitizarUrlSegura } from "@/app/utils/securitySanitizer";

interface AdminTesisIATabProps {
  lanzarToast: (msg: string) => void;
}

export function AdminTesisIATab({ lanzarToast }: AdminTesisIATabProps) {
  const [tesis, setTesis] = useState<TesisItem[]>([]);
  const [recursos, setRecursos] = useState<OtroRecursoItem[]>([]);
  const [totalTesis, setTotalTesis] = useState(0);
  const [totalRecursos, setTotalRecursos] = useState(0);
  const [persistenceMode, setPersistenceMode] = useState<"supabase" | "memory">("memory");
  const [cargando, setCargando] = useState(false);

  // Estado del Cosechador Automático IA
  const [fuente, setFuente] = useState<"cybertesis_unmsm" | "alicia_concytec" | "openalex" | "oai_pmh">(
    "cybertesis_unmsm"
  );
  const [queryHarvest, setQueryHarvest] = useState("computacion cientifica");
  const [limitHarvest, setLimitHarvest] = useState(8);
  const [onlyPeru, setOnlyPeru] = useState(true);
  const [soloTesis, setSoloTesis] = useState(false);
  const [autoApprove, setAutoApprove] = useState(false);
  const [oaiUrl, setOaiUrl] = useState("");
  const [setSpec, setSetSpec] = useState("");
  const [cosechando, setCosechando] = useState(false);
  const [ultimoResumen, setUltimoResumen] = useState<string | null>(null);

  // Sub-pestaña de moderación
  const [subTab, setSubTab] = useState<"tesis" | "recursos">("tesis");
  const [filtroEstado, setFiltroEstado] = useState<"todos" | "pendiente" | "aprobado">("todos");

  const cargarCatalogos = useCallback(async () => {
    setCargando(true);
    try {
      const res = await fetch("/api/admin/tesis", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data.ok) {
          setTesis(Array.isArray(data.tesis) ? data.tesis : []);
          setRecursos(Array.isArray(data.recursos) ? data.recursos : []);
          setTotalTesis(Number(data.totalTesis ?? (Array.isArray(data.tesis) ? data.tesis.length : 0)));
          setTotalRecursos(Number(data.totalRecursos ?? (Array.isArray(data.recursos) ? data.recursos.length : 0)));
          if (data.persistenceMode) setPersistenceMode(data.persistenceMode);
        } else {
          lanzarToast(`⚠️ ${data?.error || "No se pudo cargar el catálogo académico."}`);
        }
      } else {
        lanzarToast(`⚠️ Error HTTP ${res.status} al cargar el catálogo de tesis/recursos.`);
      }
    } catch {
      lanzarToast("⚠️ Error de red al consultar el catálogo académico.");
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    void cargarCatalogos();
  }, [cargarCatalogos]);

  const handleEjecutarCosecha = async (e: React.FormEvent) => {
    e.preventDefault();
    setCosechando(true);
    setUltimoResumen(null);
    try {
      const res = await fetch("/api/admin/tesis/harvest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fuente,
          query: queryHarvest,
          limit: limitHarvest,
          onlyPeru,
          soloTesis,
          autoApprove,
          oaiUrl: oaiUrl.trim() || undefined,
          setSpec: setSpec.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        const r = data.resumen;
        const msg = `✅ ${data.fuenteUsada}: ${r.tesisGuardadas} tesis guardadas en /tesis, ${r.recursosGuardados} papers/recursos enrutados a /recursos (${r.tesisDuplicadas + r.recursosDuplicados} duplicados omitidos).`;
        setUltimoResumen(msg);
        lanzarToast(msg);
        await cargarCatalogos();
      } else {
        lanzarToast(`⚠️ ${data?.error || "Error ejecutando la cosecha."}`);
      }
    } catch {
      lanzarToast("⚠️ Error de red ejecutando el cosechador.");
    } finally {
      setCosechando(false);
    }
  };

  const handleModerar = async (
    target: "tesis" | "recurso",
    action: "approve" | "reject" | "delete",
    id: string
  ) => {
    try {
      const res = await fetch("/api/admin/tesis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target, action, id }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        lanzarToast(`✅ ${data.mensaje}`);
        await cargarCatalogos();
      } else {
        lanzarToast(`⚠️ ${data?.error || "No se pudo completar la acción."}`);
      }
    } catch {
      lanzarToast("⚠️ Error de conexión al moderar.");
    }
  };

  const tesisPendientes = tesis.filter((t) => t.estado === "pendiente").length;
  const recursosPendientes = recursos.filter((r) => r.estado === "pendiente").length;

  const tesisFiltradas = tesis.filter((t) =>
    filtroEstado === "todos" ? true : t.estado === filtroEstado
  );
  const recursosFiltrados = recursos.filter((r) =>
    filtroEstado === "todos" ? true : r.estado === filtroEstado
  );

  return (
    <div className="space-y-6">
      {/* Banner y Panel del Agente Cosechador IA */}
      <div className="rounded-3xl bg-gradient-to-r from-[#001c3d] via-[#002855] to-[#450a0a] text-white p-6 sm:p-8 border-2 border-amber-400/40 shadow-xl space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-[11px] font-extrabold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> AGENTE IA COSECHADOR DE TESIS Y PAPERS
            </span>
            <h2 className="text-2xl font-extrabold">
              Cosecha Automática desde Repositorios Oficiales
            </h2>
            <p className="text-xs text-blue-100 max-w-2xl">
              Conecta en vivo con Cybertesis UNMSM, ALICIA CONCYTEC, OpenAlex u OAI-PMH. Clasifica
              temas y resume con IA: guarda solo tesis en <code>/tesis</code> y enruta papers/libros
              automáticamente a <code>/recursos</code> (sin alojar PDFs).
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/20 text-[11px] font-mono">
              Almacén: {persistenceMode === "supabase" ? "Supabase PostgreSQL" : "Memoria (ejecuta SQL)"}
            </span>
            <button
              type="button"
              onClick={() => void cargarCatalogos()}
              disabled={cargando}
              className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${cargando ? "animate-spin" : ""}`} />
              <span>Recargar</span>
            </button>
          </div>
        </div>

        <form
          onSubmit={handleEjecutarCosecha}
          className="rounded-2xl bg-slate-950/55 border border-white/15 p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-3 text-xs"
        >
          <div className="md:col-span-4">
            <label className="block text-blue-200 font-bold mb-1">Fuente Académica Oficial</label>
            <select
              value={fuente}
              onChange={(e) =>
                setFuente(
                  e.target.value as "cybertesis_unmsm" | "alicia_concytec" | "openalex" | "oai_pmh"
                )
              }
              className="w-full rounded-xl bg-slate-900 border border-white/20 px-3 py-2.5 text-white"
            >
              <option value="cybertesis_unmsm">Cybertesis UNMSM (DSpace REST en vivo)</option>
              <option value="alicia_concytec">ALICIA CONCYTEC (Universidades del Perú)</option>
              <option value="openalex">OpenAlex (Tesis ➔ /tesis • Papers ➔ /recursos)</option>
              <option value="oai_pmh">OAI-PMH Personalizado (Cualquier Universidad)</option>
            </select>
          </div>

          {fuente === "oai_pmh" ? (
            <>
              <div className="md:col-span-4">
                <label className="block text-blue-200 font-bold mb-1">URL Endpoint OAI-PMH</label>
                <input
                  type="url"
                  required
                  value={oaiUrl}
                  onChange={(e) => setOaiUrl(e.target.value)}
                  placeholder="https://repositorio.universidad.edu.pe/oai/request"
                  className="w-full rounded-xl bg-slate-900 border border-white/20 px-3 py-2.5 text-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-blue-200 font-bold mb-1">Set (opcional)</label>
                <input
                  type="text"
                  value={setSpec}
                  onChange={(e) => setSetSpec(e.target.value)}
                  placeholder="col_12345"
                  className="w-full rounded-xl bg-slate-900 border border-white/20 px-3 py-2.5 text-white"
                />
              </div>
            </>
          ) : (
            <div className="md:col-span-6">
              <label className="block text-blue-200 font-bold mb-1">
                Tema / Palabra Clave a Cosechar
              </label>
              <input
                type="text"
                required
                value={queryHarvest}
                onChange={(e) => setQueryHarvest(e.target.value)}
                placeholder="ej. computacion cientifica, estadistica, machine learning, optimizacion"
                className="w-full rounded-xl bg-slate-900 border border-white/20 px-3 py-2.5 text-white"
              />
            </div>
          )}

          <div className="md:col-span-2">
            <label className="block text-blue-200 font-bold mb-1">Lote (1–20)</label>
            <input
              type="number"
              min={1}
              max={20}
              value={limitHarvest}
              onChange={(e) => setLimitHarvest(Number(e.target.value) || 8)}
              className="w-full rounded-xl bg-slate-900 border border-white/20 px-3 py-2.5 text-white"
            />
          </div>

          <div className="md:col-span-8 flex flex-wrap items-center gap-4 pt-1">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={autoApprove}
                onChange={(e) => setAutoApprove(e.target.checked)}
                className="accent-amber-400"
              />
              <span>Publicar automáticamente (fuente oficial verificada)</span>
            </label>

            {fuente === "openalex" && (
              <>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlyPeru}
                    onChange={(e) => setOnlyPeru(e.target.checked)}
                    className="accent-amber-400"
                  />
                  <span>Solo instituciones del Perú</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={soloTesis}
                    onChange={(e) => setSoloTesis(e.target.checked)}
                    className="accent-amber-400"
                  />
                  <span>Solo dissertations (omitir papers)</span>
                </label>
              </>
            )}
          </div>

          <div className="md:col-span-4 flex justify-end">
            <button
              type="submit"
              disabled={cosechando}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 shadow-lg"
            >
              {cosechando ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Rocket className="w-4 h-4" />
              )}
              <span>{cosechando ? "Cosechando con IA..." : "Ejecutar Agente Cosechador"}</span>
            </button>
          </div>
        </form>

        {ultimoResumen && (
          <div className="rounded-xl bg-emerald-950/70 border border-emerald-400/40 px-4 py-3 text-xs font-bold text-emerald-200">
            {ultimoResumen}
          </div>
        )}
      </div>

      {/* Moderación de Tesis y Otros Recursos */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSubTab("tesis")}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer ${
                subTab === "tesis"
                  ? "bg-[#002855] text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>
                Tesis ({totalTesis.toLocaleString("es-PE")}){tesisPendientes > 0 ? ` • ${tesisPendientes} pend.` : ""}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setSubTab("recursos")}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer ${
                subTab === "recursos"
                  ? "bg-[#002855] text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
              }`}
            >
              <Library className="w-4 h-4" />
              <span>
                Otros Recursos ({totalRecursos.toLocaleString("es-PE")})
                {recursosPendientes > 0 ? ` • ${recursosPendientes} pend.` : ""}
              </span>
            </button>
          </div>

          <div className="flex gap-1.5 text-xs">
            {(["todos", "pendiente", "aprobado"] as const).map((est) => (
              <button
                key={est}
                type="button"
                onClick={() => setFiltroEstado(est)}
                className={`px-3 py-1.5 rounded-lg font-bold capitalize cursor-pointer ${
                  filtroEstado === est
                    ? "bg-[#8B1515] text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                }`}
              >
                {est}
              </button>
            ))}
          </div>
        </div>

        {subTab === "tesis" ? (
          <div className="space-y-3">
            {tesisFiltradas.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-6">
                No hay tesis en esta vista. Ejecuta el Agente Cosechador arriba para poblar el catálogo.
              </p>
            ) : (
              tesisFiltradas.map((t) => (
                <div
                  key={t.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold">
                      <span
                        className={`px-2 py-0.5 rounded-full uppercase ${
                          t.estado === "aprobado"
                            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                            : t.estado === "pendiente"
                            ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                            : "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300"
                        }`}
                      >
                        {t.estado}
                      </span>
                      <span className="text-slate-500">
                        {t.universidad} • {t.anio} • {t.grado}
                      </span>
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#002855] dark:text-white">
                      {t.titulo}
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      Autores: {(t.autores || []).join("; ")}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <a
                      href={sanitizarUrlSegura(t.url_oficial)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-100 text-slate-700 dark:text-slate-200"
                      title="Abrir enlace oficial"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    {t.estado !== "aprobado" && (
                      <button
                        type="button"
                        onClick={() => void handleModerar("tesis", "approve", t.id)}
                        className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Aprobar
                      </button>
                    )}
                    {t.estado === "pendiente" && (
                      <button
                        type="button"
                        onClick={() => void handleModerar("tesis", "reject", t.id)}
                        className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <XCircle className="w-3.5 h-3.5" /> Rechazar
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => void handleModerar("tesis", "delete", t.id)}
                      className="p-2 rounded-lg bg-red-50 dark:bg-red-950/60 hover:bg-red-100 text-red-700 dark:text-red-300 cursor-pointer"
                      title="Eliminar"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {recursosFiltrados.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-6">
                No hay otros recursos en esta vista.
              </p>
            ) : (
              recursosFiltrados.map((r) => (
                <div
                  key={r.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold">
                      <span
                        className={`px-2 py-0.5 rounded-full uppercase ${
                          r.estado === "aprobado"
                            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                            : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                        }`}
                      >
                        {r.estado}
                      </span>
                      <span className="text-slate-500">
                        {r.categoria} • {r.institucion} • {r.anio}
                      </span>
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#002855] dark:text-white">
                      {r.titulo}
                    </h4>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <a
                      href={sanitizarUrlSegura(r.url_externa)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-100 text-slate-700 dark:text-slate-200"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    {r.estado !== "aprobado" && (
                      <button
                        type="button"
                        onClick={() => void handleModerar("recurso", "approve", r.id)}
                        className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Aprobar
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => void handleModerar("recurso", "delete", r.id)}
                      className="p-2 rounded-lg bg-red-50 dark:bg-red-950/60 hover:bg-red-100 text-red-700 dark:text-red-300 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
