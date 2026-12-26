"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ChevronDown, Globe } from "lucide-react";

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
const OVERLAY_MIN_MS = 350;
const OVERLAY_QUIET_MS = 450;
const OVERLAY_MAX_MS = 5500;
const OVERLAY_SKIP_DELAY_MS = 2200;
const OVERLAY_ROUTE_MIN_MS = 260;
const OVERLAY_ROUTE_QUIET_MS = 420;
const OVERLAY_ROUTE_MAX_MS = 4200;
const OVERLAY_ROUTE_SKIP_DELAY_MS = 1800;

type OverlayPhase = "preparing" | "translating" | "finishing" | "restoring";
type OverlayTimingMode = "full" | "route";

interface OverlayState {
  visible: boolean;
  closing: boolean;
  targetLang: string;
  fromLang: string;
  phase: OverlayPhase;
  showSkip: boolean;
  errorMsg: string | null;
  mode: OverlayTimingMode;
}

const INITIAL_OVERLAY_STATE: OverlayState = {
  visible: false,
  closing: false,
  targetLang: "es",
  fromLang: "es",
  phase: "preparing",
  showSkip: false,
  errorMsg: null,
  mode: "full",
};

let overlayState: OverlayState = { ...INITIAL_OVERLAY_STATE };
const overlayListeners = new Set<(state: OverlayState) => void>();
let activeRunId = 0;
let activeObserver: MutationObserver | null = null;
let activeTimers: number[] = [];
let preconnectAdded = false;
let gtScriptState: "idle" | "loading" | "ready" | "error" = "idle";
let lastRouteTriggerAt = 0;
const gtReadyQueue: Array<() => void> = [];
const gtErrorQueue: Array<() => void> = [];

function emitOverlay(partial: Partial<OverlayState>) {
  overlayState = { ...overlayState, ...partial };
  overlayListeners.forEach((fn) => fn(overlayState));
}

function clearActiveTranslationWatches() {
  if (activeObserver) {
    activeObserver.disconnect();
    activeObserver = null;
  }
  for (const id of activeTimers) {
    window.clearTimeout(id);
  }
  activeTimers = [];
}

function clearPreHydrationFlag() {
  if (typeof document === "undefined") return;
  document.documentElement.removeAttribute("data-mathub-translating");
  document.documentElement.removeAttribute("data-mathub-target-lang");
}

function dismissOverlay(runId?: number) {
  if (runId !== undefined && runId !== activeRunId) return;
  clearActiveTranslationWatches();
  clearPreHydrationFlag();
  if (!overlayState.visible) return;
  emitOverlay({ closing: true, showSkip: false });
  const closeTimer = window.setTimeout(() => {
    if (runId !== undefined && runId !== activeRunId) return;
    emitOverlay({ ...INITIAL_OVERLAY_STATE });
  }, 240);
  activeTimers.push(closeTimer);
}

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
      // Reintentar si falló previamente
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

/**
 * Calienta la conexión y descarga el script de traducción cuando el usuario
 * muestra intención (hover/focus o apertura del selector), sin enviar texto
 * del sitio ni traducir nada hasta que elija un idioma.
 */
function warmUpGoogleTranslate() {
  if (typeof window === "undefined") return;
  if (isSensitiveLocationNow()) return;
  if (gtScriptState === "ready" || gtScriptState === "loading") return;
  ensurePreconnect();
  loadGoogleTranslateScript(() => {
    // Listo en caché en segundo plano para respuesta inmediata al hacer clic
  });
}

function applyComboLanguage(
  langCode: string,
  runId: number,
  onDispatched?: () => void,
  attemptsLeft = 100
) {
  if (typeof document === "undefined" || runId !== activeRunId) return;
  const combo = document.querySelector<HTMLSelectElement>(".goog-te-combo");
  if (combo) {
    if (combo.value !== langCode) {
      combo.value = langCode;
    }
    combo.dispatchEvent(new Event("change", { bubbles: true }));
    onDispatched?.();
    return;
  }
  if (attemptsLeft > 0) {
    const t = window.setTimeout(
      () => applyComboLanguage(langCode, runId, onDispatched, attemptsLeft - 1),
      50
    );
    activeTimers.push(t);
  }
}

function applyDocumentDirection(langCode: string) {
  if (typeof document === "undefined") return;
  const found = IDIOMAS_PORTAL.find((i) => i.code === langCode);
  document.documentElement.lang = langCode;
  document.documentElement.dir = found?.rtl ? "rtl" : "ltr";
}

function snapshotVisibleText(): string[] {
  if (typeof document === "undefined") return [];
  const root = document.querySelector("main") || document.body;
  const nodes = root.querySelectorAll("h1, h2, h3, nav button, header a, p");
  const out: string[] = [];
  for (let i = 0; i < nodes.length && out.length < 10; i++) {
    const el = nodes[i];
    if (el.closest(".notranslate") || el.closest("[data-mathub-overlay]")) continue;
    const text = (el.textContent || "").trim();
    if (text.length >= 3) out.push(text.slice(0, 80));
  }
  return out;
}

function isInsideIgnoredElement(node: Node | null): boolean {
  if (!node) return true;
  const el = node.nodeType === Node.ELEMENT_NODE ? (node as Element) : node.parentElement;
  if (!el) return true;
  return Boolean(
    el.closest("[data-mathub-overlay]") ||
      el.closest(`#${GT_CONTAINER_ID}`) ||
      el.closest(".notranslate")
  );
}

/**
 * Observa las mutaciones reales de Google Translate (`translated-ltr`/`rtl`,
 * etiquetas `<font>` y reemplazos de texto) y cierra la pantalla de carga
 * cuando el DOM se estabiliza.
 */
function watchUntilTranslated(
  runId: number,
  baselineTexts: string[],
  mode: OverlayTimingMode = "full",
  langCode?: string
) {
  if (typeof document === "undefined" || runId !== activeRunId) return;
  const startedAt = Date.now();
  const minMs = mode === "route" ? OVERLAY_ROUTE_MIN_MS : OVERLAY_MIN_MS;
  const quietMs = mode === "route" ? OVERLAY_ROUTE_QUIET_MS : OVERLAY_QUIET_MS;
  const maxMs = mode === "route" ? OVERLAY_ROUTE_MAX_MS : OVERLAY_MAX_MS;
  const skipDelayMs =
    mode === "route" ? OVERLAY_ROUTE_SKIP_DELAY_MS : OVERLAY_SKIP_DELAY_MS;
  // Ignorar el primer instante de render de React al cambiar de sección
  const ignoreReactMountUntil = mode === "route" ? startedAt + 140 : startedAt;

  let sawTranslationSignal = false;
  let finishingScheduled = false;
  let quietTimer: number | null = null;
  let activeBaseline = baselineTexts;

  const finishWhenMinElapsed = () => {
    if (runId !== activeRunId || finishingScheduled) return;
    finishingScheduled = true;
    emitOverlay({ phase: "finishing" });
    const elapsed = Date.now() - startedAt;
    const remaining = Math.max(0, minMs - elapsed);
    const t = window.setTimeout(() => {
      dismissOverlay(runId);
    }, Math.max(120, remaining));
    activeTimers.push(t);
  };

  const scheduleQuietCheck = () => {
    if (runId !== activeRunId || finishingScheduled) return;
    if (quietTimer !== null) window.clearTimeout(quietTimer);
    quietTimer = window.setTimeout(() => {
      if (runId !== activeRunId || finishingScheduled) return;
      finishWhenMinElapsed();
    }, quietMs);
    activeTimers.push(quietTimer);
  };

  const markSignal = () => {
    if (!sawTranslationSignal) {
      sawTranslationSignal = true;
      emitOverlay({ phase: "translating" });
    }
    scheduleQuietCheck();
  };

  const html = document.documentElement;
  const alreadyMarkedTranslated =
    html.classList.contains("translated-ltr") ||
    html.classList.contains("translated-rtl");

  const observer = new MutationObserver((mutations) => {
    if (runId !== activeRunId) return;
    const now = Date.now();
    for (const m of mutations) {
      if (m.target === html && m.type === "attributes" && m.attributeName === "class") {
        if (
          html.classList.contains("translated-ltr") ||
          html.classList.contains("translated-rtl")
        ) {
          markSignal();
          return;
        }
        continue;
      }

      if (isInsideIgnoredElement(m.target)) continue;

      if (m.type === "characterData") {
        if (now < ignoreReactMountUntil) continue;
        markSignal();
        return;
      }

      if (m.type === "childList") {
        for (let i = 0; i < m.addedNodes.length; i++) {
          const added = m.addedNodes[i];
          if (
            added.nodeType === Node.ELEMENT_NODE &&
            (added as Element).tagName === "FONT"
          ) {
            markSignal();
            return;
          }
        }
      }
    }
  });

  observer.observe(html, { attributes: true, attributeFilter: ["class"] });
  observer.observe(document.body, {
    childList: true,
    characterData: true,
    subtree: true,
  });
  activeObserver = observer;

  // En navegación SPA, tomar el baseline de texto cuando React ya montó la nueva sección
  if (mode === "route") {
    const captureTimer = window.setTimeout(() => {
      if (runId !== activeRunId || finishingScheduled) return;
      activeBaseline = snapshotVisibleText();
    }, 90);
    activeTimers.push(captureTimer);

    // Si Google Translate aún no empieza a traducir la nueva sección tras 650ms,
    // hacer un recordatorio suave en `.goog-te-combo` (solo si ya coincide con el idioma).
    if (langCode) {
      const nudgeTimer = window.setTimeout(() => {
        if (runId !== activeRunId || finishingScheduled || sawTranslationSignal) return;
        const combo = document.querySelector<HTMLSelectElement>(".goog-te-combo");
        if (combo && combo.value === langCode) {
          combo.dispatchEvent(new Event("change", { bubbles: true }));
        }
      }, 650);
      activeTimers.push(nudgeTimer);
    }
  }

  // Chequeo rápido de texto por si Google Translate mutó en lote antes del primer tick
  const pollText = window.setInterval(() => {
    if (runId !== activeRunId || finishingScheduled) {
      window.clearInterval(pollText);
      return;
    }
    if (
      mode === "full" &&
      (html.classList.contains("translated-ltr") ||
        html.classList.contains("translated-rtl"))
    ) {
      if (!sawTranslationSignal) markSignal();
    }
    if (Date.now() < ignoreReactMountUntil) return;
    const current = snapshotVisibleText();
    if (
      activeBaseline.length > 0 &&
      current.length > 0 &&
      activeBaseline.some((txt, idx) => current[idx] && current[idx] !== txt)
    ) {
      markSignal();
    }
  }, 180);

  const origDisconnect = observer.disconnect.bind(observer);
  observer.disconnect = () => {
    window.clearInterval(pollText);
    origDisconnect();
  };

  if (alreadyMarkedTranslated && mode === "full") {
    // Si ya estaba traducida, dar una ventana corta para captar el nuevo idioma
    const t = window.setTimeout(() => {
      if (!sawTranslationSignal && runId === activeRunId) {
        scheduleQuietCheck();
      }
    }, 1100);
    activeTimers.push(t);
  } else if (mode === "route") {
    // Si la sección nueva tenía muy poco texto o ya estaba en caché, no retener de más
    const routeFallback = window.setTimeout(() => {
      if (!sawTranslationSignal && runId === activeRunId) {
        scheduleQuietCheck();
      }
    }, 1600);
    activeTimers.push(routeFallback);
  }

  // Botón discreto "Continuar ahora" si la red demora
  const skipTimer = window.setTimeout(() => {
    if (runId === activeRunId && !finishingScheduled) {
      emitOverlay({ showSkip: true });
    }
  }, skipDelayMs);
  activeTimers.push(skipTimer);

  // Tope de seguridad para nunca bloquear al usuario
  const maxTimer = window.setTimeout(() => {
    if (runId === activeRunId) {
      dismissOverlay(runId);
    }
  }, maxMs);
  activeTimers.push(maxTimer);
}

function startTranslationFlow(langCode: string, fromLang: string) {
  activeRunId += 1;
  const runId = activeRunId;
  clearActiveTranslationWatches();

  const baselineTexts = snapshotVisibleText();

  emitOverlay({
    visible: true,
    closing: false,
    targetLang: langCode,
    fromLang,
    phase: gtScriptState === "ready" ? "translating" : "preparing",
    showSkip: false,
    errorMsg: null,
    mode: "full",
  });

  // Una vez que React pintó la pantalla oficial, retirar el splash CSS inicial
  window.requestAnimationFrame(() => {
    if (runId === activeRunId) {
      clearPreHydrationFlag();
    }
  });

  loadGoogleTranslateScript(
    () => {
      if (runId !== activeRunId) return;
      emitOverlay({ phase: "translating" });
      watchUntilTranslated(runId, baselineTexts, "full", langCode);
      applyComboLanguage(langCode, runId);
    },
    () => {
      if (runId !== activeRunId) return;
      emitOverlay({
        errorMsg: "No se pudo conectar con el servicio de traducción.",
      });
      const t = window.setTimeout(() => dismissOverlay(runId), 1400);
      activeTimers.push(t);
    }
  );

  // Tope global por si el script no responde ni dispara onerror (ej. firewall)
  const hardTimeout = window.setTimeout(() => {
    if (runId === activeRunId && overlayState.visible) {
      dismissOverlay(runId);
    }
  }, OVERLAY_MAX_MS + 1200);
  activeTimers.push(hardTimeout);
}

/**
 * Cubre instantáneamente el cambio de sección en SPA cuando el portal está
 * traducido a otro idioma, evitando que el usuario vea español por segundos
 * mientras Google Translate traduce el nuevo contenido montado por React.
 */
export function triggerRouteTranslationCover(targetPath?: string) {
  if (typeof window === "undefined") return;

  const lower = (targetPath || "").toLowerCase();
  if (
    lower.startsWith("/admin") ||
    lower.startsWith("/tutorias") ||
    lower.startsWith("#/admin") ||
    lower.startsWith("#/tutorias") ||
    (!targetPath && isSensitiveLocationNow())
  ) {
    activeRunId += 1;
    clearActiveTranslationWatches();
    clearPreHydrationFlag();
    if (overlayState.visible) {
      emitOverlay({ ...INITIAL_OVERLAY_STATE });
    }
    return;
  }

  const cookieLang = readGoogTransLang();
  if (cookieLang === "es") return;

  // Evitar reiniciar dos veces seguidas (p. ej. llamada en `navegar` + cambio de `routeKey`)
  const now = Date.now();
  if (now - lastRouteTriggerAt < 180 && overlayState.visible && !overlayState.closing) {
    return;
  }
  lastRouteTriggerAt = now;

  // Si el motor todavía no cargó, usar el flujo completo (sin reiniciar uno ya activo)
  if (gtScriptState !== "ready") {
    if (
      overlayState.visible &&
      !overlayState.closing &&
      overlayState.mode === "full" &&
      overlayState.targetLang === cookieLang
    ) {
      return;
    }
    startTranslationFlow(cookieLang, "es");
    return;
  }

  activeRunId += 1;
  const runId = activeRunId;
  clearActiveTranslationWatches();

  emitOverlay({
    visible: true,
    closing: false,
    targetLang: cookieLang,
    fromLang: "es",
    phase: "translating",
    showSkip: false,
    errorMsg: null,
    mode: "route",
  });

  // Esperar a que React monte la nueva sección detrás de la pantalla oficial
  watchUntilTranslated(runId, [], "route", cookieLang);

  const hardTimeout = window.setTimeout(() => {
    if (runId === activeRunId && overlayState.visible) {
      dismissOverlay(runId);
    }
  }, OVERLAY_ROUTE_MAX_MS + 900);
  activeTimers.push(hardTimeout);
}

/**
 * Pantalla oficial de carga de traducción MATHUB.
 * Montar una única vez en la raíz del portal (`app/page.tsx`).
 */
export function TranslationOverlay({ routeKey }: { routeKey?: string }) {
  const [state, setState] = useState<OverlayState>(overlayState);
  const prevRouteKeyRef = useRef<string | undefined>(routeKey);

  useEffect(() => {
    setState(overlayState);
    const listener = (next: OverlayState) => setState(next);
    overlayListeners.add(listener);
    return () => {
      overlayListeners.delete(listener);
    };
  }, []);

  // Red de seguridad: también cubrir navegaciones por botón atrás/adelante, hash o estado directo
  useEffect(() => {
    if (routeKey === undefined) return;
    if (prevRouteKeyRef.current === undefined) {
      prevRouteKeyRef.current = routeKey;
      return;
    }
    if (prevRouteKeyRef.current === routeKey) return;
    prevRouteKeyRef.current = routeKey;

    const basePath = routeKey.split("|")[0] || "/";
    triggerRouteTranslationCover(basePath);
  }, [routeKey]);

  if (!state.visible) return null;

  const target =
    IDIOMAS_PORTAL.find((i) => i.code === state.targetLang) || IDIOMAS_PORTAL[0];
  const origin =
    IDIOMAS_PORTAL.find((i) => i.code === state.fromLang) || IDIOMAS_PORTAL[0];

  const isRestoring = state.phase === "restoring";
  const isRouteMode = state.mode === "route" && !isRestoring;

  const statusText = state.errorMsg
    ? state.errorMsg
    : isRestoring
      ? "Restaurando la edición original en español…"
      : isRouteMode
        ? state.phase === "finishing"
          ? "Preparando vista traducida…"
          : `Traduciendo esta sección a ${target.native}…`
        : state.phase === "preparing"
          ? `Preparando traducción a ${target.native}…`
          : state.phase === "finishing"
            ? "Ajustando diseño, menús y tipografía…"
            : `Traduciendo el portal a ${target.native}…`;

  return (
    <div
      data-mathub-overlay="true"
      translate="no"
      role="status"
      aria-live="polite"
      aria-busy={!state.closing}
      className={`notranslate fixed inset-0 z-[9999] flex items-center justify-center p-6 transition-opacity duration-200 ${
        state.closing ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{
        background:
          "radial-gradient(circle at 20% 20%, rgba(176,21,26,0.22), transparent 46%), radial-gradient(circle at 82% 78%, rgba(217,119,6,0.16), transparent 42%), linear-gradient(145deg, #001126 0%, #00234d 52%, #021836 100%)",
        transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
      }}
    >
      <div
        className={`relative w-full max-w-md rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-xl shadow-2xl px-8 py-9 text-center text-white transition-transform duration-200 ${
          state.closing ? "scale-[0.98]" : "scale-100"
        }`}
        style={{
          transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
        }}
      >
        {/* Acento superior institucional */}
        <div
          className="absolute inset-x-10 top-0 h-[2px] rounded-full"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, #fbbf24 35%, #d11d22 65%, transparent 100%)",
          }}
        />

        {/* Emblema oficial MATHUB con anillo de carga */}
        <div className="relative mx-auto w-24 h-24 flex items-center justify-center mb-5">
          <div
            aria-hidden="true"
            className="mathub-tr-spinner absolute inset-0 rounded-full border-2 border-white/15 border-t-amber-300 border-r-red-400"
          />
          <div className="w-[74px] h-[74px] rounded-2xl bg-[#001a3a]/85 border border-white/15 shadow-lg flex items-center justify-center p-2.5">
            <img
              src="/mathub-logo.svg"
              alt="Logo Oficial MATHUB"
              width={54}
              height={54}
              className="w-full h-full object-contain select-none"
            />
          </div>
        </div>

        {/* Marca oficial */}
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="text-xl font-extrabold tracking-[0.2em] text-white leading-none">
            MATHUB
          </span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#9e1419] border border-red-300/30 text-white">
            Campus 2026
          </span>
        </div>

        {/* Chip de transición de idioma */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-blue-100 mb-4">
          <Globe className="w-3.5 h-3.5 text-amber-300 shrink-0" />
          {isRestoring ? (
            <span className="text-amber-200 font-bold">ES · Español</span>
          ) : isRouteMode ? (
            <>
              <span className="font-mono text-[11px] text-amber-300 font-bold">
                {target.short}
              </span>
              <span className="text-white font-bold">{target.native}</span>
            </>
          ) : (
            <>
              <span className="font-mono text-[11px] opacity-80">{origin.short}</span>
              <ArrowRight className="w-3 h-3 text-amber-300 shrink-0" />
              <span className="font-mono text-[11px] text-amber-300 font-bold">
                {target.short}
              </span>
              <span className="text-white font-bold">{target.native}</span>
            </>
          )}
        </div>

        {/* Estado actual */}
        <p className="text-sm text-blue-100/90 font-medium leading-relaxed mb-5 min-h-[1.5rem]">
          {statusText}
        </p>

        {/* Barra de progreso acelerada por GPU */}
        <div
          aria-hidden="true"
          className="relative h-1.5 w-full rounded-full bg-white/10 overflow-hidden"
        >
          <div
            className={`h-full w-full rounded-full ${
              state.phase === "finishing" ? "" : "mathub-tr-bar-fill"
            }`}
            style={{
              background:
                "linear-gradient(90deg, #b0151a 0%, #fbbf24 55%, #ffffff 100%)",
              transform: state.phase === "finishing" ? "scaleX(1)" : undefined,
              transformOrigin: "left center",
              transition: "transform 220ms cubic-bezier(0.23, 1, 0.32, 1)",
            }}
          />
        </div>

        <p className="mt-4 text-[11px] text-blue-200/70">
          Comunidad Académica Universitaria
        </p>

        {state.showSkip && !state.errorMsg && (
          <button
            type="button"
            onClick={() => dismissOverlay()}
            className="mt-4 inline-flex items-center justify-center px-4 py-1.5 rounded-full text-xs font-semibold text-amber-200 bg-white/10 hover:bg-white/20 border border-white/15 transition-colors cursor-pointer"
          >
            Continuar ahora
          </button>
        )}
      </div>
    </div>
  );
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
    const unsub = (next: OverlayState) => {
      setCargando(next.visible && !next.closing);
    };
    overlayListeners.add(unsub);
    return () => {
      overlayListeners.delete(unsub);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (disabledOnSensitiveRoute || isSensitiveLocationNow()) {
      clearActiveTranslationWatches();
      clearPreHydrationFlag();
      if (overlayState.visible) {
        emitOverlay({ ...INITIAL_OVERLAY_STATE });
      }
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
      // Solo la instancia principal (navbar) inicia la carga automática para evitar duplicados
      if (variant === "navbar") {
        startTranslationFlow(cookieLang, "es");
      }
    } else {
      clearPreHydrationFlag();
    }
  }, [disabledOnSensitiveRoute, variant]);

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

    const prevLang = idiomaActual;
    setIdiomaActual(lang.code);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang.code);
    } catch {
      // Ignorar si almacenamiento está bloqueado
    }
    setGoogTransCookie(lang.code);
    applyDocumentDirection(lang.code);

    if (lang.code === "es") {
      // Mostrar pantalla oficial de restauración antes de recargar limpiamente
      activeRunId += 1;
      clearActiveTranslationWatches();
      emitOverlay({
        visible: true,
        closing: false,
        targetLang: "es",
        fromLang: prevLang,
        phase: "restoring",
        showSkip: false,
        errorMsg: null,
      });
      window.setTimeout(() => {
        window.location.reload();
      }, 180);
      return;
    }

    startTranslationFlow(lang.code, prevLang);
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
