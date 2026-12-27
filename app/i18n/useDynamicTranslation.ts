"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useI18n } from "@/app/i18n/I18nProvider";
import type { LocaleCode } from "@/app/i18n/config";

// v3: descarta entradas antiguas tras migración a gemini-3.5-flash-lite
const DYN_CACHE_PREFIX = "mathub_i18n_dyn_v3_";
const MAX_LOCAL_ENTRIES = 1200;
const CHUNK_SIZE = 10;
const RETRY_COOLDOWN_MS = 12000;

// Caché en memoria compartida entre vistas: 0 ms al cambiar de sección
const memCache = new Map<string, Map<string, string>>();
const inflightKeys = new Set<string>();
const failedCooldown = new Map<string, number>();
const listeners = new Set<() => void>();
const lsLoadedLocales = new Set<string>();

function getLocaleBucket(locale: LocaleCode): Map<string, string> {
  let bucket = memCache.get(locale);
  if (!bucket) {
    bucket = new Map<string, string>();
    memCache.set(locale, bucket);
  }
  if (!lsLoadedLocales.has(locale) && typeof window !== "undefined") {
    lsLoadedLocales.add(locale);
    try {
      window.localStorage.removeItem(`mathub_i18n_dyn_v1_${locale}`);
      window.localStorage.removeItem(`mathub_i18n_dyn_v2_${locale}`);
      const raw = window.localStorage.getItem(`${DYN_CACHE_PREFIX}${locale}`);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, unknown>;
        if (parsed && typeof parsed === "object") {
          for (const [k, v] of Object.entries(parsed)) {
            if (typeof v === "string" && v.length > 0) {
              bucket.set(k, v);
            }
          }
        }
      }
    } catch {
      // Ignorar caché corrupta o storage restringido
    }
  }
  return bucket;
}

function saveLocaleBucket(locale: LocaleCode, bucket: Map<string, string>) {
  if (typeof window === "undefined") return;
  try {
    const entries = Array.from(bucket.entries());
    const trimmed =
      entries.length > MAX_LOCAL_ENTRIES
        ? entries.slice(entries.length - MAX_LOCAL_ENTRIES)
        : entries;
    const obj: Record<string, string> = {};
    for (const [k, v] of trimmed) obj[k] = v;
    window.localStorage.setItem(`${DYN_CACHE_PREFIX}${locale}`, JSON.stringify(obj));
  } catch {
    // Ignorar cuota llena
  }
}

function hashTextKey(text: string): string {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `${text.length}:${(h >>> 0).toString(36)}`;
}

function normalizeClip(text: string): string {
  const clean = text.trim();
  if (clean.length <= 580) return clean;
  return clean.slice(0, 580);
}

function notifyListeners() {
  listeners.forEach((fn) => fn());
}

export function getCachedTranslation(locale: LocaleCode, text: string): string | undefined {
  if (locale === "es" || !text) return text;
  const normalized = normalizeClip(text);
  if (!normalized) return text;
  return getLocaleBucket(locale).get(hashTextKey(normalized));
}

async function fetchSingleChunk(locale: LocaleCode, chunk: string[]) {
  if (chunk.length === 0) return;
  const bucket = getLocaleBucket(locale);
  const now = Date.now();

  try {
    const res = await fetch("/api/public/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ targetLocale: locale, texts: chunk }),
    });
    if (!res.ok) {
      for (const s of chunk) {
        failedCooldown.set(`${locale}|${hashTextKey(s)}`, now + RETRY_COOLDOWN_MS);
      }
      return;
    }
    const data = (await res.json()) as {
      ok?: boolean;
      translations?: string[];
      okMask?: boolean[];
    };
    if (!data?.ok || !Array.isArray(data.translations)) return;

    let updated = false;
    for (let i = 0; i < chunk.length; i++) {
      const translated = data.translations[i];
      const wasActuallyTranslated = Array.isArray(data.okMask)
        ? Boolean(data.okMask[i])
        : typeof translated === "string" && translated.trim() !== chunk[i].trim();

      const k = hashTextKey(chunk[i]);
      const fullKey = `${locale}|${k}`;

      // Solo cachear en localStorage traducciones reales (nunca fallbacks en español)
      if (wasActuallyTranslated && typeof translated === "string" && translated.trim()) {
        bucket.set(k, translated.trim());
        failedCooldown.delete(fullKey);
        updated = true;
      } else {
        failedCooldown.set(fullKey, now + RETRY_COOLDOWN_MS);
      }
    }
    if (updated) {
      saveLocaleBucket(locale, bucket);
      notifyListeners();
    }
  } catch {
    for (const s of chunk) {
      failedCooldown.set(`${locale}|${hashTextKey(s)}`, Date.now() + RETRY_COOLDOWN_MS);
    }
  } finally {
    for (const clean of chunk) {
      inflightKeys.delete(`${locale}|${hashTextKey(clean)}`);
    }
  }
}

async function fetchTranslationsBatch(locale: LocaleCode, texts: string[]) {
  if (locale === "es" || texts.length === 0) return;
  const bucket = getLocaleBucket(locale);
  const now = Date.now();

  const uniqueMissing: string[] = [];
  const seen = new Set<string>();
  for (const raw of texts) {
    if (!raw) continue;
    const clean = normalizeClip(raw);
    if (!clean || clean.length < 2) continue;
    const k = hashTextKey(clean);
    const fullKey = `${locale}|${k}`;
    const cooldownUntil = failedCooldown.get(fullKey) ?? 0;
    if (
      bucket.has(k) ||
      inflightKeys.has(fullKey) ||
      now < cooldownUntil ||
      seen.has(k)
    ) {
      continue;
    }
    seen.add(k);
    uniqueMissing.push(clean);
    inflightKeys.add(fullKey);
  }

  if (uniqueMissing.length === 0) return;

  // Dividir en lotes de 10 para respuestas rápidas y cero truncamiento JSON
  const chunks: string[][] = [];
  for (let i = 0; i < uniqueMissing.length; i += CHUNK_SIZE) {
    chunks.push(uniqueMissing.slice(i, i + CHUNK_SIZE));
  }

  // Hasta 3 lotes en paralelo para cubrir rápido la pantalla visible
  for (let i = 0; i < chunks.length; i += 3) {
    await Promise.all(chunks.slice(i, i + 3).map((c) => fetchSingleChunk(locale, c)));
  }
}

export function useDynamicTranslations(texts: Array<string | null | undefined>): {
  getText: (raw: string | null | undefined) => string;
  locale: LocaleCode;
} {
  const { locale } = useI18n();
  const [, setTick] = useState(0);

  const cleanList = useMemo(() => {
    const out: string[] = [];
    for (const item of texts) {
      if (typeof item === "string") {
        const trimmed = normalizeClip(item);
        if (trimmed.length >= 2) out.push(trimmed);
      }
    }
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [texts.join("\u0001")]);

  const listRef = useRef(cleanList);
  listRef.current = cleanList;

  useEffect(() => {
    const listener = () => setTick((t) => t + 1);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  useEffect(() => {
    if (locale === "es" || listRef.current.length === 0) return;
    void fetchTranslationsBatch(locale, listRef.current);
  }, [locale, cleanList]);

  const getText = (raw: string | null | undefined): string => {
    if (!raw) return "";
    if (locale === "es") return raw;
    return getCachedTranslation(locale, raw) ?? raw;
  };

  return { getText, locale };
}

export function prewarmDynamicTranslations(locale: LocaleCode, texts: string[]) {
  if (locale === "es" || typeof window === "undefined") return;
  const cleaned = texts
    .map((t) => (typeof t === "string" ? normalizeClip(t) : ""))
    .filter((t) => t.length >= 2);
  if (cleaned.length === 0) return;
  void fetchTranslationsBatch(locale, cleaned);
}
