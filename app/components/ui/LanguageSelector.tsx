"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { IDIOMAS_PORTAL, type IdiomaPortal, type LocaleCode } from "@/app/i18n/config";
import { useI18n } from "@/app/i18n/I18nProvider";

export { IDIOMAS_PORTAL };
export type { IdiomaPortal };

interface LanguageSelectorProps {
  variant?: "navbar" | "mobile";
  onSelected?: () => void;
  onLocaleChanged?: (code: LocaleCode) => void;
  disabledOnSensitiveRoute?: boolean;
}

/**
 * Selector de idioma nativo MATHUB (0 ms, sin Google Translate ni pantallas de carga).
 * Precarga el diccionario JSON al pasar el mouse o enfocar el botón.
 */
export function LanguageSelector({
  variant = "navbar",
  onSelected,
  onLocaleChanged,
  disabledOnSensitiveRoute = false,
}: LanguageSelectorProps) {
  const { locale, setLocale, t, preload } = useI18n();
  const [abierto, setAbierto] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!abierto || variant !== "navbar") return;
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setAbierto(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAbierto(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [abierto, variant]);

  const seleccionarIdioma = (lang: IdiomaPortal) => {
    setAbierto(false);
    onSelected?.();
    if (disabledOnSensitiveRoute || lang.code === locale) return;
    void setLocale(lang.code);
    onLocaleChanged?.(lang.code);
  };

  const actualObj =
    IDIOMAS_PORTAL.find((i) => i.code === locale) || IDIOMAS_PORTAL[0];

  if (disabledOnSensitiveRoute) {
    return null;
  }

  if (variant === "mobile") {
    return (
      <div className="space-y-2.5 notranslate" translate="no">
        <div className="flex items-center justify-between text-xs font-bold text-blue-200 px-1">
          <span className="inline-flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-amber-300" />
            {t("lang.mobileTitle")}
          </span>
          <span className="text-[11px] font-mono text-amber-300">
            {actualObj.native}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-1.5 max-h-56 overflow-y-auto pr-0.5">
          {IDIOMAS_PORTAL.map((lang) => {
            const activo = lang.code === locale;
            return (
              <button
                key={lang.code}
                type="button"
                onTouchStart={() => preload(lang.code)}
                onClick={() => seleccionarIdioma(lang)}
                className={`px-2.5 py-2 rounded-lg text-left text-xs flex items-center justify-between gap-1.5 cursor-pointer transition-colors active:scale-[0.97] ${
                  activo
                    ? "bg-amber-400 text-[#002855] font-bold"
                    : "bg-white/10 text-white/90 hover:bg-white/20 font-medium"
                }`}
              >
                <span className="truncate">
                  <span className="font-mono text-[10px] opacity-80 mr-1.5">
                    {lang.short}
                  </span>
                  {lang.native}
                </span>
                {activo && <Check className="w-3.5 h-3.5 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative notranslate" translate="no">
      <button
        type="button"
        onClick={() => setAbierto((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={abierto}
        aria-label={t("lang.ariaCurrent", { label: actualObj.label })}
        title={t("lang.title", { label: actualObj.label })}
        className={`h-9 px-2.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer border active:scale-[0.97] ${
          locale !== "es"
            ? "bg-amber-400/20 border-amber-300/60 text-amber-200 hover:bg-amber-400/30"
            : "bg-transparent border-white/15 text-blue-100 hover:text-white hover:bg-white/10"
        }`}
      >
        <Globe className="w-3.5 h-3.5" />
        <span className="font-mono tracking-wide">{actualObj.short}</span>
        <ChevronDown
          className={`w-3 h-3 transition-transform duration-150 ${
            abierto ? "rotate-180" : ""
          }`}
        />
      </button>

      {abierto && (
        <div
          role="listbox"
          aria-label={t("lang.menuHeader")}
          className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl p-3 z-50 text-slate-800 dark:text-slate-100 origin-top-right"
        >
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2 mb-2 px-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#002855] dark:text-blue-300 inline-flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-[#8B1515] dark:text-amber-400" />
              {t("lang.menuHeader")}
            </span>
            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
              {t("lang.count", { count: IDIOMAS_PORTAL.length })}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-1 max-h-80 overflow-y-auto">
            {IDIOMAS_PORTAL.map((lang) => {
              const activo = lang.code === locale;
              return (
                <button
                  key={lang.code}
                  type="button"
                  role="option"
                  aria-selected={activo}
                  onMouseEnter={() => preload(lang.code)}
                  onFocus={() => preload(lang.code)}
                  onClick={() => seleccionarIdioma(lang)}
                  className={`px-2.5 py-2 rounded-xl text-left transition-colors cursor-pointer flex items-center justify-between gap-1.5 active:scale-[0.98] ${
                    activo
                      ? "bg-[#002855] text-white"
                      : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`text-[9px] font-mono font-bold px-1 py-0.5 rounded ${
                          activo
                            ? "bg-white/20 text-amber-300"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        {lang.short}
                      </span>
                      <span className="text-xs font-bold truncate">
                        {lang.native}
                      </span>
                    </div>
                    <span
                      className={`block text-[10px] truncate mt-0.5 ${
                        activo
                          ? "text-blue-200"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {lang.label}
                      {lang.rtl ? ` • ${t("lang.rtlBadge")}` : ""}
                    </span>
                  </div>
                  {activo && <Check className="w-3.5 h-3.5 text-amber-300 shrink-0" />}
                </button>
              );
            })}
          </div>

          <p className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-500 dark:text-slate-400 px-1 leading-snug">
            {t("lang.note")}
          </p>
        </div>
      )}
    </div>
  );
}
