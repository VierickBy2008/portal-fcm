"use client";

import React, { useState, useEffect } from "react";
import { Trophy, Plus, Upload, X, Sparkles, Loader2, RefreshCw } from "lucide-react";
import {
  AreaAcademica,
  Carrera,
  CarreraId,
  FacultadUnmsm,
  ImagenStorage,
  OrgulloItem,
} from "../../types/portal";
import { CARRERAS_INICIALES } from "../../data/portalInitialData";
import { UNIVERSIDADES_PERU } from "../../data/universidadesPeruData";
import {
  AREAS_UNMSM_INICIALES,
  FACULTADES_UNMSM_INICIALES,
  resolverAreaIdDeCarrera,
  resolverFacultadIdDeCarrera,
} from "../../data/unmsmEstructuraData";
import {
  sanitizarUrlHttpExterna,
  sanitizarUrlImagenSegura,
} from "../../utils/securitySanitizer";

export type FormOrgulloState = Omit<OrgulloItem, "carrera_nombre"> & {
  carrera_nombre?: string;
};

interface AdminOrgulloTabProps {
  areasAcademicas?: AreaAcademica[];
  facultades?: FacultadUnmsm[];
  carreras?: Carrera[];
  orgulloItems: OrgulloItem[];
  setOrgulloItems: React.Dispatch<React.SetStateAction<OrgulloItem[]>>;
  formOrgullo: FormOrgulloState;
  setFormOrgullo: React.Dispatch<React.SetStateAction<FormOrgulloState>>;
  editandoOrgulloId: string | null;
  setEditandoOrgulloId: React.Dispatch<React.SetStateAction<string | null>>;
  modalOrgulloFormAbierto: boolean;
  setModalOrgulloFormAbierto: React.Dispatch<React.SetStateAction<boolean>>;
  subiendoFotoOrgullo: boolean;
  setSubiendoFotoOrgullo: React.Dispatch<React.SetStateAction<boolean>>;
  imagenesStorage: ImagenStorage[];
  sincronizarPortalConfigSupabase: (payload: Record<string, unknown>) => Promise<boolean>;
  subirArchivoASupabaseStorage: (file: File, carpeta: string) => Promise<string | null>;
  lanzarToast: (msg: string) => void;
}

export function AdminOrgulloTab({
  areasAcademicas = AREAS_UNMSM_INICIALES,
  facultades = FACULTADES_UNMSM_INICIALES,
  carreras = CARRERAS_INICIALES,
  orgulloItems,
  setOrgulloItems,
  formOrgullo,
  setFormOrgullo,
  editandoOrgulloId,
  setEditandoOrgulloId,
  modalOrgulloFormAbierto,
  setModalOrgulloFormAbierto,
  subiendoFotoOrgullo,
  setSubiendoFotoOrgullo,
  imagenesStorage,
  sincronizarPortalConfigSupabase,
  subirArchivoASupabaseStorage,
  lanzarToast,
}: AdminOrgulloTabProps) {
  const [autoPublicando, setAutoPublicando] = useState(false);
  const [autoResumen, setAutoResumen] = useState<{
    nuevosPublicados: number;
    imagenesActualizadas?: number;
    totalCandidatosRss: number;
    totalFiltradosLogro: number;
    duplicadosOmitidos: number;
    modoCuracion: string;
    ejecutadoEn: string;
  } | null>(null);

  const esGeneralUnmsm =
    formOrgullo.carrera_id === "general" ||
    formOrgullo.carrera_id === "unmsm" ||
    formOrgullo.carrera_id === "fcm";
  const carreraSeleccionadaObj = esGeneralUnmsm
    ? undefined
    : carreras.find((c) => c.id === formOrgullo.carrera_id);

  const [formAreaId, setFormAreaId] = useState<string>(() =>
    carreraSeleccionadaObj
      ? resolverAreaIdDeCarrera(carreraSeleccionadaObj, facultades)
      : areasAcademicas[0]?.id || "area-a"
  );
  const [formFacId, setFormFacId] = useState<string>(() =>
    carreraSeleccionadaObj
      ? resolverFacultadIdDeCarrera(carreraSeleccionadaObj)
      : facultades[0]?.id || "fac-ciencias-matematicas"
  );

  useEffect(() => {
    if (carreraSeleccionadaObj) {
      setFormAreaId(resolverAreaIdDeCarrera(carreraSeleccionadaObj, facultades));
      setFormFacId(resolverFacultadIdDeCarrera(carreraSeleccionadaObj));
    }
  }, [carreraSeleccionadaObj, facultades]);

  const facsDelArea = facultades.filter((f) => f.area_id === formAreaId);
  const carsDeLaFac = carreras.filter((c) => resolverFacultadIdDeCarrera(c) === formFacId);
  const handleAutoPublicarAhora = async () => {
    setAutoPublicando(true);
    try {
      const res = await fetch("/api/cron/orgullo-auto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ maxPublish: 6 }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.ok) {
        if (Array.isArray(data.orgullo_data)) {
          setOrgulloItems(data.orgullo_data);
          if (typeof window !== "undefined") {
            window.localStorage.setItem(
              "fcm_orgullo_data",
              JSON.stringify(data.orgullo_data)
            );
          }
        }
        setAutoResumen(data.resumen || null);
        const n = Number(data.resumen?.nuevosPublicados || 0);
        lanzarToast(
          n > 0
            ? `✅ ${n} nuevo(s) logro(s) universitario(s) verificado(s) y auto-publicado(s).`
            : "ℹ️ No se encontraron nuevos logros sin publicar hoy."
        );
      } else {
        lanzarToast(`⚠️ ${data?.error || "No se pudo ejecutar la auto-publicación."}`);
      }
    } catch {
      lanzarToast("⚠️ Error conectando con el servicio de auto-publicación.");
    } finally {
      setAutoPublicando(false);
    }
  };

  return (
    <div className="space-y-6 view-transition-gpu">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div>
          <h3 className="font-bold text-base text-[#002855] dark:text-white flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            Gestión de Historias de Éxito: Orgullo Universitario
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Administra y auto-publica logros reales de estudiantes destacados de todas las universidades del Perú.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setFormOrgullo({
              id: "",
              titulo: "",
              subtitulo_categoria: "EXCELENCIA UNIVERSITARIA 2026",
              estudiante: "",
              universidad: "",
              carrera_id: "general",
              descripcion: "",
              foto_url: "",
              tipo_tarjeta: "delegacion",
              enlace_nota: "",
              anio: "2026",
              destacado: true,
            });
            setEditandoOrgulloId(null);
            setModalOrgulloFormAbierto(true);
          }}
          className="gpu-btn px-4 py-2 rounded-xl bg-red-700 hover:bg-red-800 text-white font-bold text-xs flex items-center gap-2 shadow cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>➕ Añadir Nuevo Logro</span>
        </button>
      </div>

      {/* PANEL DE AUTO-PUBLICACIÓN DIARIA CON VERIFICACIÓN */}
      <div className="rounded-2xl border border-amber-300/70 dark:border-amber-800/70 bg-gradient-to-r from-[#001f42] via-[#002855] to-[#3f0a14] text-white p-5 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-[10px] font-bold uppercase tracking-wider">
            <Sparkles className="w-3 h-3" />
            <span>Auto-Publicación Diaria • Cero Alucinaciones</span>
          </div>
          <h4 className="text-sm sm:text-base font-extrabold">
            Rastreo y Publicación Automática de Logros Estudiantiles
          </h4>
          <p className="text-xs text-blue-100/90 max-w-2xl leading-relaxed">
            Rastrea noticias reales verificadas de estudiantes peruanos premiados en olimpiadas,
            becas, hackathones y congresos internacionales, extrae su{" "}
            <strong>fotografía real del artículo</strong> (alojada en Supabase Storage) y la
            publica automáticamente en <strong>Orgullo Universitario</strong> sin duplicados.
            Se actualiza solo cada 6 horas y mediante Vercel Cron diario (08:00 a.m. Lima).
          </p>
          {autoResumen && (
            <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-semibold">
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-300/40 text-emerald-200">
                +{autoResumen.nuevosPublicados} publicados
              </span>
              {typeof autoResumen.imagenesActualizadas === "number" && (
                <span className="px-2 py-0.5 rounded bg-sky-500/20 border border-sky-300/40 text-sky-200">
                  {autoResumen.imagenesActualizadas} fotos reales actualizadas
                </span>
              )}
              <span className="px-2 py-0.5 rounded bg-white/10 text-blue-100">
                {autoResumen.totalFiltradosLogro}/{autoResumen.totalCandidatosRss} logros detectados
              </span>
              <span className="px-2 py-0.5 rounded bg-white/10 text-blue-100">
                {autoResumen.duplicadosOmitidos} duplicados omitidos
              </span>
              <span className="px-2 py-0.5 rounded bg-white/10 text-amber-200">
                Motor: {autoResumen.modoCuracion}
              </span>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handleAutoPublicarAhora}
          disabled={autoPublicando}
          className="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shrink-0 cursor-pointer disabled:opacity-60 transition-all"
        >
          {autoPublicando ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <RefreshCw className="w-4 h-4" />
          )}
          <span>{autoPublicando ? "Rastreando y publicando..." : "Buscar y Publicar Ahora"}</span>
        </button>
      </div>

      {/* Lista de Logros en CMS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {orgulloItems.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm flex flex-col justify-between space-y-3"
          >
            <div className="flex gap-3">
              <div className="w-20 h-28 shrink-0 rounded-xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-800">
                <img
                  src={sanitizarUrlImagenSegura(item.foto_url)}
                  alt={item.titulo}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-1 min-w-0">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 dark:bg-blue-950 text-[#002855] dark:text-blue-200">
                  {item.subtitulo_categoria}
                </span>
                <h4 className="font-bold text-xs sm:text-sm text-[#002855] dark:text-white truncate">
                  {item.titulo}
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  👤 {item.estudiante}
                </p>
                <p className="text-[10px] font-semibold text-red-700 dark:text-red-400">
                  {item.universidad || item.carrera_nombre} • {item.anio}
                </p>
                {item.auto_publicado && (
                  <span className="inline-block px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                    Auto-publicado
                  </span>
                )}
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
              {item.descripcion}
            </p>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setFormOrgullo(item);
                  setEditandoOrgulloId(item.id);
                  setModalOrgulloFormAbierto(true);
                }}
                className="px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900 text-[#002855] dark:text-blue-300 font-bold text-xs transition-colors cursor-pointer"
              >
                Editar
              </button>
              <button
                type="button"
                onClick={async () => {
                  if (
                    window.confirm(
                      `¿Estás seguro de eliminar "${item.titulo}" de Orgullo Universitario?`
                    )
                  ) {
                    const actualizados = orgulloItems.filter((x) => x.id !== item.id);
                    setOrgulloItems(actualizados);
                    if (typeof window !== "undefined") {
                      window.localStorage.setItem(
                        "fcm_orgullo_data",
                        JSON.stringify(actualizados)
                      );
                    }
                    const exito = await sincronizarPortalConfigSupabase({
                      orgullo_data: actualizados,
                    });
                    lanzarToast(
                      exito
                        ? "🗑️ Logro eliminado y cambios persistidos en Supabase."
                        : "⚠️ Error sincronizando la eliminación en Supabase. Intenta nuevamente."
                    );
                  }
                }}
                className="px-3 py-1.5 rounded-lg bg-red-50 dark:bg-red-950/60 hover:bg-red-100 dark:hover:bg-red-900 text-red-700 dark:text-red-300 font-bold text-xs transition-colors cursor-pointer"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL CMS: CREAR / EDITAR LOGRO ORGULLO UNIVERSITARIO */}
      {modalOrgulloFormAbierto && (
        <div
          onClick={() => setModalOrgulloFormAbierto(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm modal-backdrop-gpu"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="modal-panel-gpu bg-white dark:bg-slate-900 rounded-3xl max-w-xl w-full p-6 space-y-4 shadow-2xl border-2 border-[#002855] dark:border-blue-700 max-h-[92vh] overflow-y-auto text-left"
          >
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <h3 className="font-bold text-base text-[#002855] dark:text-white flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-500" />
                  {editandoOrgulloId
                    ? "Editar Logro en Orgullo Universitario"
                    : "Añadir Nuevo Logro en Orgullo Universitario"}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Completa los campos para publicar un reconocimiento con fotografía o póster oficial.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOrgulloFormAbierto(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!formOrgullo.titulo.trim() || !formOrgullo.foto_url.trim()) {
                  lanzarToast("⚠️ Debes ingresar un título y la URL de la imagen.");
                  return;
                }

                const fotoValida = sanitizarUrlImagenSegura(formOrgullo.foto_url, "");
                if (!fotoValida) {
                  lanzarToast("⚠️ La URL de la fotografía debe ser https://, http:// o ruta interna válida.");
                  return;
                }
                const enlaceRaw = (formOrgullo.enlace_nota || "").trim();
                const enlaceValido = enlaceRaw ? sanitizarUrlHttpExterna(enlaceRaw) : "";
                if (enlaceRaw && !enlaceValido) {
                  lanzarToast("⚠️ El enlace de la nota de prensa debe comenzar con https:// o http://.");
                  return;
                }

                const carMatch = carreras.find((c) => c.id === formOrgullo.carrera_id);
                const resolvedCarreraNombre =
                  formOrgullo.carrera_id === "general"
                    ? "Comunidad Universitaria"
                    : formOrgullo.carrera_id === "unmsm"
                    ? "Comunidad General UNMSM"
                    : formOrgullo.carrera_id === "fcm"
                    ? "Facultad de Ciencias Matemáticas"
                    : carMatch
                    ? carMatch.nombre
                    : "Comunidad Universitaria";

                const itemCompleto: OrgulloItem = {
                  ...formOrgullo,
                  foto_url: fotoValida,
                  enlace_nota: enlaceValido || undefined,
                  id: editandoOrgulloId || `org-${Date.now()}`,
                  carrera_nombre: resolvedCarreraNombre,
                };

                let actualizados: OrgulloItem[];
                if (editandoOrgulloId) {
                  actualizados = orgulloItems.map((item) =>
                    item.id === editandoOrgulloId ? itemCompleto : item
                  );
                } else {
                  actualizados = [itemCompleto, ...orgulloItems];
                }

                setOrgulloItems(actualizados);
                if (typeof window !== "undefined") {
                  window.localStorage.setItem(
                    "fcm_orgullo_data",
                    JSON.stringify(actualizados)
                  );
                }

                const exito = await sincronizarPortalConfigSupabase({
                  orgullo_data: actualizados,
                });

                setModalOrgulloFormAbierto(false);
                setEditandoOrgulloId(null);
                lanzarToast(
                  exito
                    ? "✅ Logro de Orgullo Universitario guardado y sincronizado en Supabase."
                    : "⚠️ No se pudo sincronizar con Supabase. Verifica tu sesión admin e intenta nuevamente."
                );
              }}
              className="space-y-3.5 text-xs"
            >
              <div>
                <label className="font-bold text-[#002855] dark:text-slate-200 block mb-1">
                  Título del Logro / Reconocimiento:
                </label>
                <input
                  type="text"
                  required
                  value={formOrgullo.titulo}
                  onChange={(e) => setFormOrgullo({ ...formOrgullo, titulo: e.target.value })}
                  placeholder="ej. Translational Neuroscience School — IBRO 2026"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-[#002855] dark:text-slate-200 block mb-1">
                    Categoría / Distintivo Superior:
                  </label>
                  <input
                    type="text"
                    required
                    value={formOrgullo.subtitulo_categoria}
                    onChange={(e) =>
                      setFormOrgullo({ ...formOrgullo, subtitulo_categoria: e.target.value })
                    }
                    placeholder="ej. SELECCIONADO POR IBRO 2026"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium"
                  />
                </div>
                <div>
                  <label className="font-bold text-[#002855] dark:text-slate-200 block mb-1">
                    Estudiante o Equipo Reconocido:
                  </label>
                  <input
                    type="text"
                    required
                    value={formOrgullo.estudiante}
                    onChange={(e) => setFormOrgullo({ ...formOrgullo, estudiante: e.target.value })}
                    placeholder="ej. Diego Quispe Huamán"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="font-bold text-[#002855] dark:text-slate-200 block mb-1">
                    Universidad:
                  </label>
                  <input
                    type="text"
                    list="mathub-universidades-orgullo"
                    value={formOrgullo.universidad || ""}
                    onChange={(e) =>
                      setFormOrgullo({ ...formOrgullo, universidad: e.target.value })
                    }
                    placeholder="ej. UNMSM, UNI, PUCP, UTEC, UNSA..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium"
                  />
                  <datalist id="mathub-universidades-orgullo">
                    {UNIVERSIDADES_PERU.map((u) => (
                      <option key={u.id} value={u.nombre} />
                    ))}
                  </datalist>
                </div>
              </div>

              <div className="space-y-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="font-bold text-[#002855] dark:text-slate-200">
                    Área o Carrera (Opcional):
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      if (esGeneralUnmsm) {
                        const firstCar =
                          carsDeLaFac[0] ||
                          carreras.find((c) => resolverAreaIdDeCarrera(c, facultades) === formAreaId) ||
                          carreras[0];
                        if (firstCar) {
                          setFormOrgullo({ ...formOrgullo, carrera_id: firstCar.id });
                        }
                      } else {
                        setFormOrgullo({ ...formOrgullo, carrera_id: "general" });
                      }
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                      esGeneralUnmsm
                        ? "bg-[#8B1515] text-white border-[#8B1515]"
                        : "bg-white dark:bg-slate-900 text-[#002855] dark:text-blue-300 border-slate-300 dark:border-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {esGeneralUnmsm
                      ? "✓ Alcance General Universitario (Clic para elegir carrera)"
                      : "Marcar como General Universitario"}
                  </button>
                </div>

                {!esGeneralUnmsm && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <select
                        value={formAreaId}
                        onChange={(e) => {
                          const aId = e.target.value;
                          setFormAreaId(aId);
                          const firstFac = facultades.find((f) => f.area_id === aId);
                          if (firstFac) {
                            setFormFacId(firstFac.id);
                            const firstCar = carreras.find(
                              (c) => resolverFacultadIdDeCarrera(c) === firstFac.id
                            );
                            if (firstCar) {
                              setFormOrgullo({ ...formOrgullo, carrera_id: firstCar.id });
                            }
                          }
                        }}
                        className="w-full px-2.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-semibold"
                      >
                        {areasAcademicas.map((a) => (
                          <option key={a.id} value={a.id}>
                            Área {a.letra}: {a.nombre_corto}
                          </option>
                        ))}
                      </select>

                      <select
                        value={formFacId}
                        onChange={(e) => {
                          const fId = e.target.value;
                          setFormFacId(fId);
                          const firstCar = carreras.find(
                            (c) => resolverFacultadIdDeCarrera(c) === fId
                          );
                          if (firstCar) {
                            setFormOrgullo({ ...formOrgullo, carrera_id: firstCar.id });
                          }
                        }}
                        className="w-full px-2.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-semibold"
                      >
                        {facsDelArea.map((f) => (
                          <option key={f.id} value={f.id}>
                            {f.nombre}
                          </option>
                        ))}
                      </select>
                    </div>

                    <select
                      value={formOrgullo.carrera_id}
                      onChange={(e) =>
                        setFormOrgullo({
                          ...formOrgullo,
                          carrera_id: e.target.value as CarreraId,
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold"
                    >
                      {carsDeLaFac.map((c) => (
                        <option key={c.id} value={c.id}>
                          E.P. de {c.nombre} ({c.codigo_escuela})
                        </option>
                      ))}
                    </select>
                  </>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-[#002855] dark:text-slate-200 block mb-1">
                    Tipo de Tarjeta:
                  </label>
                  <select
                    value={formOrgullo.tipo_tarjeta}
                    onChange={(e) =>
                      setFormOrgullo({
                        ...formOrgullo,
                        tipo_tarjeta: e.target.value as OrgulloItem["tipo_tarjeta"],
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium"
                  >
                    <option value="afiche">Afiche / Convocatoria</option>
                    <option value="estudiante">Protagonista / Estudiante</option>
                    <option value="delegacion">Delegación / Premiación</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-[#002855] dark:text-slate-200 block mb-1">
                    Año:
                  </label>
                  <input
                    type="text"
                    value={formOrgullo.anio}
                    onChange={(e) => setFormOrgullo({ ...formOrgullo, anio: e.target.value })}
                    placeholder="2026"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-[#002855] dark:text-slate-200 block mb-1">
                  URL de la Fotografía o Póster (Aspecto 3:4):
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={formOrgullo.foto_url}
                    onChange={(e) => setFormOrgullo({ ...formOrgullo, foto_url: e.target.value })}
                    placeholder="ej. /orgullo/card1.png o https://..."
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-mono text-[11px]"
                  />
                  <label className="px-3 py-2 rounded-xl bg-blue-50 dark:bg-blue-950 text-[#002855] dark:text-blue-200 border border-blue-200 dark:border-blue-800 font-bold hover:bg-blue-100 flex items-center gap-1.5 cursor-pointer whitespace-nowrap">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{subiendoFotoOrgullo ? "Subiendo..." : "Subir Foto"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        setSubiendoFotoOrgullo(true);
                        try {
                          const publicUrl = await subirArchivoASupabaseStorage(file, "orgullo");
                          if (publicUrl) {
                            setFormOrgullo((prev) => ({ ...prev, foto_url: publicUrl }));
                            lanzarToast("📸 Foto subida con éxito.");
                          } else {
                            lanzarToast("❌ Error al subir la imagen.");
                          }
                        } catch {
                          lanzarToast("❌ Error al procesar archivo.");
                        } finally {
                          setSubiendoFotoOrgullo(false);
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="font-bold text-[#002855] dark:text-slate-200 block mb-1">
                  Enlace a Nota de Prensa o Web Oficial (Opcional):
                </label>
                <input
                  type="url"
                  value={formOrgullo.enlace_nota || ""}
                  onChange={(e) => setFormOrgullo({ ...formOrgullo, enlace_nota: e.target.value })}
                  placeholder="https://ejemplo.unmsm.edu.pe/nota-prensa"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium"
                />
              </div>

              <div>
                <label className="font-bold text-[#002855] dark:text-slate-200 block mb-1">
                  Descripción / Resumen del Logro:
                </label>
                <textarea
                  rows={3}
                  value={formOrgullo.descripcion}
                  onChange={(e) => setFormOrgullo({ ...formOrgullo, descripcion: e.target.value })}
                  placeholder="Describe brevemente el impacto del logro..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setModalOrgulloFormAbierto(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="gpu-btn px-5 py-2 rounded-xl bg-red-700 hover:bg-red-800 text-white font-bold flex items-center gap-2 shadow cursor-pointer"
                >
                  <Trophy className="w-4 h-4 text-amber-300" />
                  <span>Guardar Logro</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
