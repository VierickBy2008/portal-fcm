"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import {
  DEFAULT_LOCALE,
  getLocaleMeta,
  isValidLocale,
  LOCALE_COOKIE_KEY,
  LOCALE_STORAGE_KEY,
  type LocaleCode,
} from "@/app/i18n/config";
import esMessages from "@/app/i18n/messages/es.json";

export type MessagesDict = typeof esMessages;

const localeCache = new Map<LocaleCode, MessagesDict>([["es", esMessages]]);
const loadingPromises = new Map<LocaleCode, Promise<MessagesDict>>();

/**
 * Carga perezosa de diccionarios (es.json va incluido en el bundle inicial
 * para 0 ms; el resto se descarga una sola vez y queda en memoria).
 */
export async function loadLocaleMessages(code: LocaleCode): Promise<MessagesDict> {
  const cached = localeCache.get(code);
  if (cached) return cached;

  const inflight = loadingPromises.get(code);
  if (inflight) return inflight;

  const promise = (async () => {
    try {
      let mod: { default: MessagesDict };
      switch (code) {
        case "en":
          mod = await import("@/app/i18n/messages/en.json");
          break;
        case "pt":
          mod = await import("@/app/i18n/messages/pt.json");
          break;
        case "fr":
          mod = await import("@/app/i18n/messages/fr.json");
          break;
        case "de":
          mod = await import("@/app/i18n/messages/de.json");
          break;
        case "it":
          mod = await import("@/app/i18n/messages/it.json");
          break;
        case "qu":
          mod = await import("@/app/i18n/messages/qu.json");
          break;
        case "ay":
          mod = await import("@/app/i18n/messages/ay.json");
          break;
        case "ar":
          mod = await import("@/app/i18n/messages/ar.json");
          break;
        case "zh-CN":
          mod = await import("@/app/i18n/messages/zh-CN.json");
          break;
        case "ja":
          mod = await import("@/app/i18n/messages/ja.json");
          break;
        case "ko":
          mod = await import("@/app/i18n/messages/ko.json");
          break;
        case "ru":
          mod = await import("@/app/i18n/messages/ru.json");
          break;
        case "hi":
          mod = await import("@/app/i18n/messages/hi.json");
          break;
        case "nl":
          mod = await import("@/app/i18n/messages/nl.json");
          break;
        case "ca":
          mod = await import("@/app/i18n/messages/ca.json");
          break;
        default:
          return esMessages;
      }
      const dict = mod.default || esMessages;
      localeCache.set(code, dict);
      return dict;
    } catch {
      return esMessages;
    } finally {
      loadingPromises.delete(code);
    }
  })();

  loadingPromises.set(code, promise);
  return promise;
}

export function preloadLocale(code: LocaleCode): void {
  if (code === "es" || localeCache.has(code)) return;
  void loadLocaleMessages(code);
}

function getNestedValue(obj: unknown, path: string): string | undefined {
  if (!obj || typeof obj !== "object") return undefined;
  const parts = path.split(".");
  let curr: unknown = obj;
  for (const part of parts) {
    if (curr && typeof curr === "object" && part in curr) {
      curr = (curr as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return typeof curr === "string" ? curr : undefined;
}

function interpolate(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    if (Object.prototype.hasOwnProperty.call(vars, key)) {
      return String(vars[key]);
    }
    return match;
  });
}

function readStoredLocale(): LocaleCode {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  try {
    const ls = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isValidLocale(ls)) return ls;
  } catch {
    // Ignorar si almacenamiento está bloqueado
  }
  const m = document.cookie.match(new RegExp(`(?:^|;\\s*)${LOCALE_COOKIE_KEY}=([^;\\s]+)`));
  if (m && m[1]) {
    try {
      const code = decodeURIComponent(m[1]);
      if (isValidLocale(code)) return code;
    } catch {
      return DEFAULT_LOCALE;
    }
  }
  return DEFAULT_LOCALE;
}

function persistLocale(code: LocaleCode) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, code);
  } catch {
    // Ignorar si almacenamiento está bloqueado
  }
  const secureAttr = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${LOCALE_COOKIE_KEY}=${encodeURIComponent(code)}; path=/; max-age=31536000; SameSite=Lax${secureAttr}`;

  // Limpiar cualquier cookie antigua de Google Translate
  document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax${secureAttr}`;
}

export interface I18nContextValue {
  locale: LocaleCode;
  dir: "ltr" | "rtl";
  intlLocale: string;
  setLocale: (code: LocaleCode) => Promise<void>;
  t: (key: string, vars?: Record<string, string | number>) => string;
  preload: (code: LocaleCode) => void;
}

const fallbackContext: I18nContextValue = {
  locale: DEFAULT_LOCALE,
  dir: "ltr",
  intlLocale: "es-PE",
  setLocale: async () => {},
  t: (key, vars) => interpolate(getNestedValue(esMessages, key) ?? key, vars),
  preload: () => {},
};

const I18nContext = createContext<I18nContextValue>(fallbackContext);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<LocaleCode>(DEFAULT_LOCALE);
  const [messages, setMessages] = useState<MessagesDict>(esMessages);
  const activeReqRef = useRef(0);

  const applyHtmlAttrs = useCallback((code: LocaleCode) => {
    if (typeof document === "undefined") return;
    const meta = getLocaleMeta(code);
    document.documentElement.lang = code;
    document.documentElement.dir = meta.rtl ? "rtl" : "ltr";
  }, []);

  const setLocale = useCallback(
    async (code: LocaleCode) => {
      if (!isValidLocale(code)) return;
      const reqId = ++activeReqRef.current;
      persistLocale(code);
      applyHtmlAttrs(code);

      if (code === "es") {
        setLocaleState("es");
        setMessages(esMessages);
        return;
      }

      const cached = localeCache.get(code);
      if (cached) {
        setLocaleState(code);
        setMessages(cached);
        return;
      }

      const loaded = await loadLocaleMessages(code);
      if (reqId !== activeReqRef.current) return;
      setLocaleState(code);
      setMessages(loaded);
    },
    [applyHtmlAttrs]
  );

  // Restaurar idioma guardado al montar
  useEffect(() => {
    const saved = readStoredLocale();
    if (saved !== DEFAULT_LOCALE) {
      void setLocale(saved);
    } else {
      applyHtmlAttrs(DEFAULT_LOCALE);
    }
  }, [setLocale, applyHtmlAttrs]);

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>): string => {
      const value =
        getNestedValue(messages, key) ?? getNestedValue(esMessages, key) ?? key;
      return interpolate(value, vars);
    },
    [messages]
  );

  const meta = getLocaleMeta(locale);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      dir: meta.rtl ? "rtl" : "ltr",
      intlLocale: meta.intlLocale,
      setLocale,
      t,
      preload: preloadLocale,
    }),
    [locale, meta.rtl, meta.intlLocale, setLocale, t]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  return useContext(I18nContext);
}
