"use client";

import React, { useState, useEffect, useRef } from "react";
import { AlertTriangle, GraduationCap, Loader2, RotateCcw, Upload, X } from "lucide-react";
import { HERO_BG_DEFAULT } from "../../data/portalInitialData";
import { HERO_CONFIG_ACADEMICO_INICIAL } from "../../data/portalExtrasData";
import {
  sanitizarColorHex,
  sanitizarUrlImagenSegura,
} from "../../utils/securitySanitizer";
import type {
  DisenoPortadaId,
  HeroAcademicoConfig,
  HeroBentoConfig,
  HeroHarvardConfig,
  Noticia,
} from "../../types/portal";

interface AdminHeroTabProps {
  noticias?: Noticia[];
  heroBgInputUrl: string;
  setHeroBgInputUrl: React.Dispatch<React.SetStateAction<string>>;
  heroBgUrl: string;
  heroBlur: number;
  setHeroBlur: React.Dispatch<React.SetStateAction<number>>;
  heroOverlayOpacity: number;
  setHeroOverlayOpacity: React.Dispatch<React.SetStateAction<number>>;
  heroOverlayColor: string;
  setHeroOverlayColor: React.Dispatch<React.SetStateAction<string>>;
  handleUsarComoFondoHero: (
    url: string,
    nuevoBlur?: number,
    nuevaOpacity?: number,
    nuevoColor?: string
  ) => Promise<void> | void;
  onSubirFondoHero?: (file: File) => Promise<string | null>;
  disenoPortadaActivo?: DisenoPortadaId;
  heroConfigBento?: HeroBentoConfig;
  heroConfigHarvard?: HeroHarvardConfig;
  heroConfigAcademico?: HeroAcademicoConfig;
  onGuardarHeroBento?: (cfg: HeroBentoConfig) => Promise<void> | void;
  onGuardarHeroHarvard?: (cfg: HeroHarvardConfig) => Promise<void> | void;
  onGuardarHeroAcademico?: (cfg: HeroAcademicoConfig) => Promise<void> | void;
  isModal?: boolean;
  modalHeroFondoAbierto?: boolean;
  setModalHeroFondoAbierto?: React.Dispatch<React.SetStateAction<boolean>>;
}

export function AdminHeroTab({
  noticias = [],
  onSubirFondoHero,
  heroConfigAcademico,
  onGuardarHeroAcademico,
  isModal = false,
  modalHeroFondoAbierto = false,
  setModalHeroFondoAbierto,
}: AdminHeroTabProps) {
  const fileFondoInputRef = useRef<HTMLInputElement | null>(null);
  const ignorarProximoSyncRef = useRef(false);
  const [subiendoFondoHero, setSubiendoFondoHero] = useState(false);
  const [errorPreviewImg, setErrorPreviewImg] = useState(false);

  const [formAcademico, setFormAcademico] = useState<HeroAcademicoConfig>(() => ({
    hero_bg_url:
      heroConfigAcademico?.hero_bg_url || HERO_CONFIG_ACADEMICO_INICIAL.hero_bg_url,
    hero_blur: heroConfigAcademico?.hero_blur ?? HERO_CONFIG_ACADEMICO_INICIAL.hero_blur,
    hero_overlay_opacity:
      heroConfigAcademico?.hero_overlay_opacity ??
      HERO_CONFIG_ACADEMICO_INICIAL.hero_overlay_opacity,
    hero_overlay_color:
      heroConfigAcademico?.hero_overlay_color ||
      HERO_CONFIG_ACADEMICO_INICIAL.hero_overlay_color,
    color_acento_principal:
      heroConfigAcademico?.color_acento_principal ||
      HERO_CONFIG_ACADEMICO_INICIAL.color_acento_principal ||
      "#8B1515",
    etiqueta_campus:
      heroConfigAcademico?.etiqueta_campus ||
      HERO_CONFIG_ACADEMICO_INICIAL.etiqueta_campus,
    titulo_principal:
      heroConfigAcademico?.titulo_principal ||
      HERO_CONFIG_ACADEMICO_INICIAL.titulo_principal,
    descripcion_campus:
      heroConfigAcademico?.descripcion_campus ||
      HERO_CONFIG_ACADEMICO_INICIAL.descripcion_campus,
    noticia_principal_id: heroConfigAcademico?.noticia_principal_id || "",
    noticia_secundaria_1_id: heroConfigAcademico?.noticia_secundaria_1_id || "",
    noticia_secundaria_2_id: heroConfigAcademico?.noticia_secundaria_2_id || "",
  }));

  useEffect(() => {
    if (heroConfigAcademico) {
      if (ignorarProximoSyncRef.current) {
        ignorarProximoSyncRef.current = false;
        setFormAcademico((prev) => ({
          ...prev,
          hero_bg_url: heroConfigAcademico.hero_bg_url || prev.hero_bg_url,
        }));
        return;
      }
      setFormAcademico(heroConfigAcademico);
      setErrorPreviewImg(false);
    }
  }, [heroConfigAcademico]);

  const handleArchivoFondoSeleccionado = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file || !onSubirFondoHero) return;
    setSubiendoFondoHero(true);
    ignorarProximoSyncRef.current = true;
    try {
      const publicUrl = await onSubirFondoHero(file);
      if (publicUrl) {
        setErrorPreviewImg(false);
        setFormAcademico((p) => ({ ...p, hero_bg_url: publicUrl }));
      } else {
        ignorarProximoSyncRef.current = false;
      }
    } finally {
      setSubiendoFondoHero(false);
      if (fileFondoInputRef.current) fileFondoInputRef.current.value = "";
    }
  };

  const renderControls = (onSaveDone?: () => void) => (
    <div className="space-y-4">
      {/* Cabecera de Edición Oficial: Campus Académico Moderno (Definitivo) */}
      <div className="p-3 rounded-2xl bg-gradient-to-r from-[#002855] via-[#001833] to-[#8B1515] text-white border border-amber-400/30 flex items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-2.5">
          <GraduationCap className="w-5 h-5 text-amber-300 shrink-0" />
          <div>
            <span className="text-xs font-extrabold tracking-wide block">
              Arquitectura Definitiva Activa: Campus Académico Moderno MATHUB
            </span>
            <span className="text-[10px] text-blue-100/90 block">
              Edita el Hero, imagen de fondo, colores y jerarquía de Noticias en Portada
            </span>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-[10px] font-extrabold uppercase tracking-wider shrink-0">
          Diseño Único Oficial
        </span>
      </div>

      <div className="space-y-4 layout-switch-gpu">
          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 text-[11px]">
            <span className="font-bold text-[#002855] dark:text-blue-200 flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-[#8B1515] dark:text-amber-400" />
              Editando portada oficial:{" "}
              <strong>Campus Académico Moderno — MATHUB</strong>
            </span>
            <span className="text-[10px] font-mono text-slate-500">100% Editable</span>
          </div>

          {/* Vista Previa en Tiempo Real - CAMPUS ACADÉMICO MODERNO (CENTRADO SIN TABLERO) */}
          <div
            className="relative h-52 rounded-2xl border-2 border-[#002855] dark:border-blue-800 border-t-4 border-t-[#8B1515] overflow-hidden transition-colors"
            style={{
              backgroundColor: sanitizarColorHex(
                formAcademico.hero_overlay_color,
                "#001833"
              ),
            }}
          >
            <img
              src={
                errorPreviewImg
                  ? HERO_BG_DEFAULT
                  : sanitizarUrlImagenSegura(
                      formAcademico.hero_bg_url ||
                        HERO_CONFIG_ACADEMICO_INICIAL.hero_bg_url,
                      HERO_BG_DEFAULT
                    )
              }
              alt="Vista previa Campus Académico MATHUB"
              onLoad={() => {
                if (
                  formAcademico.hero_bg_url &&
                  formAcademico.hero_bg_url !== HERO_BG_DEFAULT
                ) {
                  setErrorPreviewImg(false);
                }
              }}
              onError={() => {
                if (!errorPreviewImg) setErrorPreviewImg(true);
              }}
              className="w-full h-full object-cover transition-all duration-300"
              style={{ filter: `blur(${formAcademico.hero_blur}px)` }}
            />
            <div
              className="absolute inset-0 transition-all duration-200"
              style={{
                backgroundColor: sanitizarColorHex(
                  formAcademico.hero_overlay_color,
                  "#001833"
                ),
                opacity: Math.min(0.95, Math.max(0.2, formAcademico.hero_overlay_opacity / 100)),
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#00132b]/88 via-[#002855]/65 to-[#2b070c]/75 flex flex-col items-center justify-center p-5 text-center text-white">
              <span
                className="inline-block px-3 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider text-white mb-1.5 border border-white/25 max-w-full truncate"
                style={{
                  backgroundColor: sanitizarColorHex(
                    formAcademico.color_acento_principal,
                    "#8B1515"
                  ),
                }}
              >
                {formAcademico.etiqueta_campus}
              </span>
              <span className="text-sm sm:text-base font-extrabold text-white leading-snug line-clamp-2 max-w-lg">
                {formAcademico.titulo_principal}
              </span>
              <span className="text-[10px] text-blue-100 line-clamp-2 mt-1 max-w-md">
                {formAcademico.descripcion_campus}
              </span>
              <span className="mt-2.5 px-3 py-0.5 bg-black/60 text-[9px] font-mono text-amber-300 border border-amber-400/30 rounded">
                MATHUB • Blur: {formAcademico.hero_blur}px • Opacidad:{" "}
                {formAcademico.hero_overlay_opacity}%
              </span>
            </div>
          </div>

          {errorPreviewImg && (
            <div className="flex items-start gap-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 px-3 py-2 text-[11px] text-amber-900 dark:text-amber-200">
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <span>
                El enlace actual no devolvió una imagen directa válida (por ejemplo, una página web normal no sirve como imagen). Sube una imagen desde tu PC con el botón <strong>Subir Imagen</strong> o usa una URL directa (.jpg, .png, .webp).
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                Etiqueta Superior del Campus:
              </label>
              <input
                type="text"
                value={formAcademico.etiqueta_campus}
                onChange={(e) =>
                  setFormAcademico((p) => ({ ...p, etiqueta_campus: e.target.value }))
                }
                className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white px-3 py-2 text-xs focus:outline-none focus:border-[#002855]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                Imagen de Fondo del Hero (Subir PC o URL):
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="url"
                  value={formAcademico.hero_bg_url}
                  onChange={(e) => {
                    setErrorPreviewImg(false);
                    setFormAcademico((p) => ({ ...p, hero_bg_url: e.target.value }));
                  }}
                  placeholder="https://... o sube desde tu PC"
                  className="flex-1 min-w-0 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white px-3 py-2 text-xs focus:outline-none focus:border-[#002855]"
                />
                {onSubirFondoHero && (
                  <>
                    <button
                      type="button"
                      disabled={subiendoFondoHero}
                      onClick={() => fileFondoInputRef.current?.click()}
                      className="px-3 py-2 rounded-xl bg-[#002855] hover:bg-blue-900 disabled:opacity-60 text-white text-xs font-bold flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer shadow-xs"
                      title="Subir imagen desde tu computadora a Supabase Storage"
                    >
                      {subiendoFondoHero ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Subiendo...</span>
                        </>
                      ) : (
                        <>
                          <Upload className="w-3.5 h-3.5" />
                          <span>Subir Imagen</span>
                        </>
                      )}
                    </button>
                    <input
                      ref={fileFondoInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/avif"
                      onChange={handleArchivoFondoSeleccionado}
                      className="hidden"
                    />
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
              Título Principal (Campus Académico Moderno):
            </label>
            <input
              type="text"
              value={formAcademico.titulo_principal}
              onChange={(e) =>
                setFormAcademico((p) => ({ ...p, titulo_principal: e.target.value }))
              }
              className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white px-3 py-2 text-xs focus:outline-none focus:border-[#002855]"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
              Descripción Académica Inferior:
            </label>
            <textarea
              rows={2}
              value={formAcademico.descripcion_campus}
              onChange={(e) =>
                setFormAcademico((p) => ({ ...p, descripcion_campus: e.target.value }))
              }
              className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white px-3 py-2 text-xs focus:outline-none focus:border-[#002855]"
            />
          </div>

          {/* Selector de las 3 Noticias en Portada (1 Principal + 2 Laterales) */}
          {noticias.length > 0 && (
            <div className="space-y-2.5 bg-slate-50 dark:bg-slate-950/60 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-slate-200 dark:border-slate-800 pb-2">
                <span className="text-xs font-extrabold text-[#002855] dark:text-amber-300">
                  📰 Selección de Noticias en Portada (1 Principal + 2 Laterales):
                </span>
                <span className="text-[10px] font-mono text-slate-500">
                  Grilla Editorial Asimétrica
                </span>
              </div>

              <div className="space-y-2">
                <div>
                  <label className="text-[10px] font-bold text-[#8B1515] dark:text-rose-300 block mb-0.5">
                    1. Noticia Principal Heroica (Izquierda Grande - Ocupa 2 espacios):
                  </label>
                  <select
                    value={formAcademico.noticia_principal_id || ""}
                    onChange={(e) =>
                      setFormAcademico((p) => ({ ...p, noticia_principal_id: e.target.value }))
                    }
                    className="w-full rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white px-2.5 py-1.5 text-xs font-semibold"
                  >
                    <option value="">✨ Automático (Noticia Destacada Más Reciente)</option>
                    {noticias.map((n) => (
                      <option key={n.id} value={n.id}>
                        [{n.categoria}] {n.titulo} ({n.fecha_publicacion})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] font-bold text-[#002855] dark:text-blue-300 block mb-0.5">
                      2. Noticia Secundaria 1 (Derecha Superior):
                    </label>
                    <select
                      value={formAcademico.noticia_secundaria_1_id || ""}
                      onChange={(e) =>
                        setFormAcademico((p) => ({
                          ...p,
                          noticia_secundaria_1_id: e.target.value,
                        }))
                      }
                      className="w-full rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white px-2.5 py-1.5 text-xs"
                    >
                      <option value="">✨ Automático (2da Destacada Reciente)</option>
                      {noticias.map((n) => (
                        <option key={n.id} value={n.id}>
                          [{n.categoria}] {n.titulo}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-[#002855] dark:text-blue-300 block mb-0.5">
                      3. Noticia Secundaria 2 (Derecha Inferior):
                    </label>
                    <select
                      value={formAcademico.noticia_secundaria_2_id || ""}
                      onChange={(e) =>
                        setFormAcademico((p) => ({
                          ...p,
                          noticia_secundaria_2_id: e.target.value,
                        }))
                      }
                      className="w-full rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white px-2.5 py-1.5 text-xs"
                    >
                      <option value="">✨ Automático (3ra Destacada Reciente)</option>
                      {noticias.map((n) => (
                        <option key={n.id} value={n.id}>
                          [{n.categoria}] {n.titulo}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5 bg-slate-50 dark:bg-slate-950/60 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#002855] dark:text-blue-300">
                  1. Difuminado (Blur Campus):
                </span>
                <span className="px-2 py-0.5 rounded bg-[#002855] text-white font-mono text-[11px] font-bold">
                  {formAcademico.hero_blur} px
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={8}
                step={0.5}
                value={formAcademico.hero_blur}
                onChange={(e) =>
                  setFormAcademico((p) => ({ ...p, hero_blur: Number(e.target.value) }))
                }
                className="w-full accent-[#002855] cursor-pointer"
              />
            </div>

            <div className="space-y-1.5 bg-slate-50 dark:bg-slate-950/60 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#8B1515] dark:text-rose-300">
                  2. Opacidad Capa Campus:
                </span>
                <span className="px-2 py-0.5 rounded bg-[#8B1515] text-white font-mono text-[11px] font-bold">
                  {formAcademico.hero_overlay_opacity}%
                </span>
              </div>
              <input
                type="range"
                min={30}
                max={94}
                step={2}
                value={formAcademico.hero_overlay_opacity}
                onChange={(e) =>
                  setFormAcademico((p) => ({
                    ...p,
                    hero_overlay_opacity: Number(e.target.value),
                  }))
                }
                className="w-full accent-[#8B1515] cursor-pointer"
              />
            </div>
          </div>

          {/* Color de Capa y Color de Acento Institucional */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-2 bg-slate-50 dark:bg-slate-950/60 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#002855] dark:text-blue-300">
                  3. Color de Capa (Overlay):
                </span>
                <input
                  type="color"
                  value={formAcademico.hero_overlay_color}
                  onChange={(e) =>
                    setFormAcademico((p) => ({ ...p, hero_overlay_color: e.target.value }))
                  }
                  className="w-8 h-6 rounded cursor-pointer border border-slate-300"
                />
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { label: "Ébano Marino (#001833)", hex: "#001833" },
                  { label: "Azul MATHUB (#002855)", hex: "#002855" },
                  { label: "Granate (#8B1515)", hex: "#8B1515" },
                  { label: "Pizarra (#0f172a)", hex: "#0f172a" },
                ].map((preset) => (
                  <button
                    key={preset.hex}
                    type="button"
                    onClick={() =>
                      setFormAcademico((p) => ({ ...p, hero_overlay_color: preset.hex }))
                    }
                    className={`px-2 py-1.5 rounded-lg text-[10px] font-bold flex items-center gap-1.5 border cursor-pointer ${
                      formAcademico.hero_overlay_color.toLowerCase() ===
                      preset.hex.toLowerCase()
                        ? "border-[#002855] bg-blue-50 dark:bg-blue-950 text-[#002855] dark:text-blue-300"
                        : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: preset.hex }}
                    />
                    <span className="truncate">{preset.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 bg-slate-50 dark:bg-slate-950/60 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#8B1515] dark:text-amber-300">
                  4. Color de Acento Principal:
                </span>
                <span
                  className="w-5 h-5 rounded-full border border-white shadow-xs"
                  style={{
                    backgroundColor: formAcademico.color_acento_principal || "#8B1515",
                  }}
                />
              </div>
              <div className="grid grid-cols-1 gap-1.5">
                {[
                  { label: "Granate Crimson Sanmarquino (#8B1515)", hex: "#8B1515" },
                  { label: "Azul Marino Institucional (#002855)", hex: "#002855" },
                  { label: "Dorado / Ámbar Decanal (#D97706)", hex: "#D97706" },
                ].map((acento) => (
                  <button
                    key={acento.hex}
                    type="button"
                    onClick={() =>
                      setFormAcademico((p) => ({
                        ...p,
                        color_acento_principal: acento.hex,
                      }))
                    }
                    className={`px-2.5 py-1.5 rounded-lg text-[10px] font-bold flex items-center gap-2 border cursor-pointer ${
                      (formAcademico.color_acento_principal || "#8B1515").toLowerCase() ===
                      acento.hex.toLowerCase()
                        ? "border-[#8B1515] bg-rose-50 dark:bg-rose-950 text-[#8B1515] dark:text-amber-300"
                        : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: acento.hex }}
                    />
                    <span className="truncate">{acento.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={async () => {
                const payload: HeroAcademicoConfig = {
                  ...formAcademico,
                  hero_bg_url:
                    (formAcademico.hero_bg_url || "").trim() ||
                    HERO_CONFIG_ACADEMICO_INICIAL.hero_bg_url ||
                    HERO_BG_DEFAULT,
                };
                setFormAcademico(payload);
                if (onGuardarHeroAcademico) {
                  await onGuardarHeroAcademico(payload);
                }
                if (onSaveDone) onSaveDone();
              }}
              className="gpu-btn flex-1 py-2.5 rounded-xl bg-gradient-to-r from-[#002855] to-[#8B1515] hover:opacity-95 text-white text-xs font-bold cursor-pointer shadow-xs transition-all"
            >
              🎓 Guardar Hero Campus Académico Moderno
            </button>
            <button
              type="button"
              onClick={async () => {
                setErrorPreviewImg(false);
                setFormAcademico(HERO_CONFIG_ACADEMICO_INICIAL);
                if (onGuardarHeroAcademico) {
                  await onGuardarHeroAcademico(HERO_CONFIG_ACADEMICO_INICIAL);
                }
              }}
              className="gpu-btn px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Restaurar Campus
            </button>
          </div>
        </div>
    </div>
  );

  if (isModal) {
    if (!modalHeroFondoAbierto || !setModalHeroFondoAbierto) return null;
    return (
      <div
        onClick={() => setModalHeroFondoAbierto(false)}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm modal-backdrop-gpu"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="modal-panel-gpu bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full p-6 space-y-4 shadow-2xl border-2 border-[#002855] dark:border-blue-800 max-h-[92vh] overflow-y-auto"
        >
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div>
              <h3 className="font-bold text-base text-[#002855] dark:text-white">
                🖼️ Editor de Portada y Hero — Campus Académico Moderno
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Personaliza imagen de fondo, desenfoque, opacidad, colores y noticias de la portada oficial.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setModalHeroFondoAbierto(false)}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          {renderControls(() => setModalHeroFondoAbierto(false))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-2.5">
        <h3 className="font-bold text-sm text-[#002855] dark:text-white">
          🖼️ Editor de Portada y Hero — Campus Académico Moderno
        </h3>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          Sube o enlaza la imagen de fondo, ajusta los colores, textos y noticias destacadas de la portada oficial.
        </p>
      </div>
      {renderControls()}
    </div>
  );
}
