"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";

export interface IdiomaPortal {
  code: string;
  short: string;
  label: string;
  native: string;
  rtl?: boolean;
}

export const IDIOMAS_PORTAL: IdiomaPortal[] = [
  { code: "es", short: "ES", label: "Español", native: "Español" },
  { code: "en", short: "EN", label: "Inglés", native: "English" },
  { code: "de", short: "DE", label: "Alemán", native: "Deutsch" },
  { code: "qu", short: "QU", label: "Quechua", native: "Runasimi" },
  { code: "pt", short: "PT", label: "Portugués", native: "Português" },
  { code: "fr", short: "FR", label: "Francés", native: "Français" },
  { code: "ar", short: "AR", label: "Árabe", native: "العربية", rtl: true },
  { code: "it", short: "IT", label: "Italiano", native: "Italiano" },
  { code: "zh-CN", short: "ZH", label: "Chino", native: "中文 (简体)" },
  { code: "ja", short: "JA", label: "Japonés", native: "日本語" },
  { code: "ko", short: "KO", label: "Coreano", native: "한국어" },
  { code: "ru", short: "RU", label: "Ruso", native: "Русский" },
  { code: "ay", short: "AY", label: "Aimara", native: "Aymar aru" },
  { code: "hi", short: "HI", label: "Hindi", native: "हिन्दी" },
  { code: "nl", short: "NL", label: "Neerlandés", native: "Nederlands" },
  { code: "ca", short: "CA", label: "Catalán", native: "Català" },
];

const INCLUDED_LANGS = IDIOMAS_PORTAL.map((i) => i.code).join(",");
const STORAGE_KEY = "mathub_portal_lang";
const GT_CONTAINER_ID = "mathub-gt-element";
const GT_SCRIPT_ID = "mathub-gt-script";

let preconnectAdded = false;
let gtScriptState: "idle" | "loading" | "ready" | "error" = "idle";
let routeNudgeTimer: number | null = null;
const gtReadyQueue: Array<() => void> = [];
const gtErrorQueue: Array<() => void> = [];

declare global {
  interface Window {
    __mathubGtDomPatched?: boolean;
    __mathubGtReady?: boolean;
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement?: new (
          opts: {
            pageLanguage: string;
            includedLanguages: string;
            autoDisplay: boolean;
          },
          containerId: string
        ) => unknown;
      };
    };
  }
}

/**
 * Evita errores de React 19 (`removeChild`/`insertBefore`) cuando Google Translate
 * envuelve nodos de texto en etiquetas <font> durante transiciones SPA.
 */
function patchDomForReactWithTranslator() {
  if (typeof Node === "undefined" || typeof window === "undefined") return;
  if (window.__mathubGtDomPatched) return;
  window.__mathubGtDomPatched = true;

  const originalRemoveChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(child: T): T {
    if (child && child.parentNode !== this) {
      return child;
    }
    return originalRemoveChild.call(this, child) as T;
  };

  const originalInsertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(
    newNode: T,
    referenceNode: Node | null
  ): T {
    if (referenceNode && referenceNode.parentNode !== this) {
      return newNode;
    }
    return originalInsertBefore.call(this, newNode, referenceNode) as T;
  };
}

function isSensitiveLocationNow(): boolean {
  if (typeof window === "undefined") return false;
  const path = (window.location.pathname || "").toLowerCase();
  const hash = (window.location.hash || "").toLowerCase();
  return (
    path.startsWith("/admin") ||
    path.startsWith("/tutorias") ||
    hash.startsWith("#/admin") ||
    hash.startsWith("#/tutorias")
  );
}

function readGoogTransLang(): string {
  if (typeof document === "undefined") return "es";
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/;]+\/([^;\s]+)/);
  if (m && m[1]) {
    try {
      const code = decodeURIComponent(m[1]);
      if (IDIOMAS_PORTAL.some((l) => l.code === code)) return code;
    } catch {
      return "es";
    }
  }
  return "es";
}

function setGoogTransCookie(langCode: string) {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  const secureAttr = window.location.protocol === "https:" ? "; Secure" : "";

  if (langCode === "es") {
    // Limpiar cookie host-only y posibles cookies heredadas con domain=
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax${secureAttr}`;
    const host = window.location.hostname;
    if (host) {
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${host}; SameSite=Lax${secureAttr}`;
    }
    return;
  }

  // Cookie estrictamente host-only (no comparte estado con otros subdominios de vercel.app)
  document.cookie = `googtrans=/es/${encodeURIComponent(langCode)}; path=/; SameSite=Lax${secureAttr}`;
}

function ensurePreconnect() {
  if (typeof document === "undefined" || preconnectAdded) return;
  preconnectAdded = true;
  const origins = [
    { href: "https://translate.google.com", crossOrigin: false },
    { href: "https://translate.googleapis.com", crossOrigin: true },
  ];
  for (const origin of origins) {
    const link = document.createElement("link");
    link.rel = "preconnect";
    link.href = origin.href;
    if (origin.crossOrigin) link.crossOrigin = "anonymous";
    document.head.appendChild(link);
  }
}

function ensureGtContainer() {
  if (typeof document === "undefined") return;
  if (document.getElementById(GT_CONTAINER_ID)) return;
  const div = document.createElement("div");
  div.id = GT_CONTAINER_ID;
  div.setAttribute("aria-hidden", "true");
  div.className = "notranslate";
  div.style.cssText =
    "position:fixed;width:0;height:0;overflow:hidden;opacity:0;pointer-events:none;left:-9999px;top:-9999px;";
  document.body.appendChild(div);
}

function flushGtReady() {
  gtScriptState = "ready";
  while (gtReadyQueue.length > 0) {
    const cb = gtReadyQueue.shift();
    cb?.();
  }
  gtErrorQueue.length = 0;
}

function flushGtError() {
  gtScriptState = "error";
  while (gtErrorQueue.length > 0) {
    const cb = gtErrorQueue.shift();
    cb?.();
  }
  gtReadyQueue.length = 0;
}

function loadGoogleTranslateScript(onReady: () => void, onError?: () => void) {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  ensurePreconnect();
  patchDomForReactWithTranslator();
  ensureGtContainer();

  const tryInit = () => {
    if (window.__mathubGtReady) {
      flushGtReady();
      return true;
    }
    const TE = window.google?.translate?.TranslateElement;
    if (TE) {
      try {
        new TE(
          {
            pageLanguage: "es",
            includedLanguages: INCLUDED_LANGS,
            autoDisplay: false,
          },
          GT_CONTAINER_ID
        );
        window.__mathubGtReady = true;
      } catch {
        // Ignorar si ya fue montado
      }
      flushGtReady();
      return true;
    }
    return false;
  };

  if (gtScriptState === "ready" || window.__mathubGtReady) {
    onReady();
    return;
  }

  gtReadyQueue.push(onReady);
  if (onError) gtErrorQueue.push(onError);

  if (document.getElementById(GT_SCRIPT_ID)) {
    if (gtScriptState === "error") {
      document.getElementById(GT_SCRIPT_ID)?.remove();
      gtScriptState = "idle";
    } else {
      tryInit();
      return;
    }
  }

  gtScriptState = "loading";
  window.googleTranslateElementInit = () => {
    tryInit();
  };

  const script = document.createElement("script");
  script.id = GT_SCRIPT_ID;
  script.src =
    "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  script.async = true;
  script.onerror = () => {
    flushGtError();
  };
  document.head.appendChild(script);
}

/**
 * Calienta la conexión y descarga el script cuando el usuario muestra intención
 * (hover/focus o apertura del selector), sin traducir hasta que elija idioma.
 */
function warmUpGoogleTranslate() {
  if (typeof window === "undefined") return;
  if (isSensitiveLocationNow()) return;
  if (gtScriptState === "ready" || gtScriptState === "loading") return;
  ensurePreconnect();
  loadGoogleTranslateScript(() => {
    // Listo en caché en segundo plano para respuesta inmediata
  });
}

function applyComboLanguage(langCode: string, attemptsLeft = 100) {
  if (typeof document === "undefined") return;
  const combo = document.querySelector<HTMLSelectElement>(".goog-te-combo");
  if (combo) {
    if (combo.value !== langCode) {
      combo.value = langCode;
    }
    combo.dispatchEvent(new Event("change", { bubbles: true }));
    return;
  }
  if (attemptsLeft > 0) {
    window.setTimeout(() => applyComboLanguage(langCode, attemptsLeft - 1), 50);
  }
}

function applyDocumentDirection(langCode: string) {
  if (typeof document === "undefined") return;
  const found = IDIOMAS_PORTAL.find((i) => i.code === langCode);
  document.documentElement.lang = langCode;
  document.documentElement.dir = found?.rtl ? "rtl" : "ltr";
}

/**
 * Empuja al motor de Google Translate en segundo plano (sin pantalla de carga)
 * cuando el usuario cambia de sección en SPA, para que traduzca enseguida los
 * nodos nuevos montados por React.
 */
export function nudgeRouteTranslation(targetPath?: string) {
  if (typeof window === "undefined") return;

  const lower = (targetPath || "").toLowerCase();
  if (
    lower.startsWith("/admin") ||
    lower.startsWith("/tutorias") ||
    lower.startsWith("#/admin") ||
    lower.startsWith("#/tutorias") ||
    (!targetPath && isSensitiveLocationNow())
  ) {
    return;
  }

  const cookieLang = readGoogTransLang();
  if (cookieLang === "es") return;

  if (routeNudgeTimer !== null) {
    window.clearTimeout(routeNudgeTimer);
    routeNudgeTimer = null;
  }

  if (gtScriptState !== "ready") {
    loadGoogleTranslateScript(() => {
      applyComboLanguage(cookieLang);
    });
    return;
  }

  routeNudgeTimer = window.setTimeout(() => {
    routeNudgeTimer = null;
    if (isSensitiveLocationNow()) return;
    const combo = document.querySelector<HTMLSelectElement>(".goog-te-combo");
    if (combo && combo.value === cookieLang) {
      combo.dispatchEvent(new Event("change", { bubbles: true }));
    } else {
      applyComboLanguage(cookieLang);
    }
  }, 120);
}

interface LanguageSelectorProps {
  variant?: "navbar" | "mobile";
  onSelected?: () => void;
  disabledOnSensitiveRoute?: boolean;
}

export function LanguageSelector({
  variant = "navbar",
  onSelected,
  disabledOnSensitiveRoute = false,
}: LanguageSelectorProps) {
  const [abierto, setAbierto] = useState(false);
  const [idiomaActual, setIdiomaActual] = useState<string>("es");
  const [cargando, setCargando] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (disabledOnSensitiveRoute || isSensitiveLocationNow()) {
      applyDocumentDirection("es");
      return;
    }

    const cookieLang = readGoogTransLang();
    setIdiomaActual(cookieLang);
    try {
      window.localStorage.setItem(STORAGE_KEY, cookieLang);
    } catch {
      // Ignorar si almacenamiento está bloqueado
    }
    applyDocumentDirection(cookieLang);

    if (cookieLang !== "es") {
      loadGoogleTranslateScript(() => {
        applyComboLanguage(cookieLang);
      });
    }
  }, [disabledOnSensitiveRoute]);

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

  const handleIntentWarmUp = () => {
    if (disabledOnSensitiveRoute) return;
    warmUpGoogleTranslate();
  };

  const seleccionarIdioma = (lang: IdiomaPortal) => {
    setAbierto(false);
    onSelected?.();

    if (disabledOnSensitiveRoute) return;
    if (lang.code === idiomaActual) return;

    setIdiomaActual(lang.code);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang.code);
    } catch {
      // Ignorar si almacenamiento está bloqueado
    }
    setGoogTransCookie(lang.code);
    applyDocumentDirection(lang.code);

    if (lang.code === "es") {
      // Recarga limpia para eliminar nodos <font> de Google Translate y volver al español original
      window.location.reload();
      return;
    }

    setCargando(true);
    loadGoogleTranslateScript(
      () => {
        applyComboLanguage(lang.code);
        window.setTimeout(() => setCargando(false), 700);
      },
      () => {
        setCargando(false);
      }
    );
  };

  const actualObj =
    IDIOMAS_PORTAL.find((i) => i.code === idiomaActual) || IDIOMAS_PORTAL[0];

  if (variant === "mobile") {
    return (
      <div
        className="space-y-2.5 notranslate"
        translate="no"
        onTouchStart={handleIntentWarmUp}
      >
        <div className="flex items-center justify-between text-xs font-bold text-blue-200 px-1">
          <span className="inline-flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-amber-300" />
            Idioma del portal
          </span>
          <span className="text-[11px] font-mono text-amber-300">
            {actualObj.native}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-1.5 max-h-56 overflow-y-auto pr-0.5">
          {IDIOMAS_PORTAL.map((lang) => {
            const activo = lang.code === idiomaActual;
            return (
              <button
                key={lang.code}
                type="button"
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

  if (disabledOnSensitiveRoute) {
    return null;
  }

  return (
    <div ref={containerRef} className="relative notranslate" translate="no">
      <button
        type="button"
        onMouseEnter={handleIntentWarmUp}
        onFocus={handleIntentWarmUp}
        onClick={() => {
          handleIntentWarmUp();
          setAbierto((v) => !v);
        }}
        aria-haspopup="listbox"
        aria-expanded={abierto}
        aria-label={`Idioma actual: ${actualObj.label}. Cambiar idioma`}
        title={`Idioma: ${actualObj.label}`}
        className={`h-9 px-2.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer border active:scale-[0.97] ${
          idiomaActual !== "es"
            ? "bg-amber-400/20 border-amber-300/60 text-amber-200 hover:bg-amber-400/30"
            : "bg-transparent border-white/15 text-blue-100 hover:text-white hover:bg-white/10"
        }`}
      >
        <Globe className={`w-3.5 h-3.5 ${cargando ? "animate-spin" : ""}`} />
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
          aria-label="Seleccionar idioma del portal"
          className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl p-3 z-50 text-slate-800 dark:text-slate-100 origin-top-right"
        >
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2 mb-2 px-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#002855] dark:text-blue-300 inline-flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-[#8B1515] dark:text-amber-400" />
              Traducir todo el portal
            </span>
            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
              {IDIOMAS_PORTAL.length} idiomas
            </span>
          </div>

          <div className="grid grid-cols-2 gap-1 max-h-80 overflow-y-auto">
            {IDIOMAS_PORTAL.map((lang) => {
              const activo = lang.code === idiomaActual;
              return (
                <button
                  key={lang.code}
                  type="button"
                  role="option"
                  aria-selected={activo}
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
                      {lang.rtl ? " • RTL" : ""}
                    </span>
                  </div>
                  {activo && <Check className="w-3.5 h-3.5 text-amber-300 shrink-0" />}
                </button>
              );
            })}
          </div>

          <p className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-500 dark:text-slate-400 px-1 leading-snug">
            Traducción automática en tiempo real de menús, carreras, mallas, docentes y noticias.
          </p>
        </div>
      )}
    </div>
  );
}
