"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Calendar, ChevronLeft, ChevronRight, Sparkles, Star } from "lucide-react";
import type { HeroAcademicoConfig, Noticia } from "@/app/types/portal";
import { formatearFechaEspanol } from "@/app/utils/portalFormatters";
import { OptimizedImage } from "@/app/components/ui/OptimizedImage";
import { useI18n } from "@/app/i18n/I18nProvider";
import { useDynamicTranslations } from "@/app/i18n/useDynamicTranslation";

interface NoticiasCarruselDisneyProps {
  noticias: Noticia[];
  heroConfigAcademico?: HeroAcademicoConfig;
  abrirNoticiaDetalle: (noticiaId: string) => void;
}

const AUTO_INTERVAL_MS = 6500;
const TRANSITION_MS = 650;

function limpiarTextoNoticia(not: Noticia): string {
  const texto =
    (not.resumen && not.resumen.trim()) ||
    not.contenido
      .replace(/^[#>*-\d.]+\s*/gm, "")
      .replace(/\*\*/g, "")
      .replace(/\n+/g, " ")
      .trim();
  return texto.length > 560 ? `${texto.slice(0, 560).trimEnd()}…` : texto;
}

export function NoticiasCarruselDisney({
  noticias,
  heroConfigAcademico,
  abrirNoticiaDetalle,
}: NoticiasCarruselDisneyProps) {
  const { t, intlLocale } = useI18n();
  const { getText: getDynText } = useDynamicTranslations(
    noticias.flatMap((n) => [n.titulo, limpiarTextoNoticia(n), n.categoria, n.modalidad])
  );
  // Agrupar todas las noticias en bloques de 3 preservando el trío elegido por el admin en el Slide 0
  const grupos = useMemo<Noticia[][]>(() => {
    if (noticias.length === 0) return [];

    const poolPrioridad = [
      ...noticias.filter((n) => n.destacado),
      ...noticias.filter((n) => !n.destacado),
    ];

    const usados = new Set<string>();
    const principal0 =
      (heroConfigAcademico?.noticia_principal_id
        ? noticias.find((n) => n.id === heroConfigAcademico.noticia_principal_id)
        : undefined) || poolPrioridad[0];
    if (principal0) usados.add(principal0.id);

    const sec1 =
      (heroConfigAcademico?.noticia_secundaria_1_id
        ? noticias.find(
            (n) =>
              n.id === heroConfigAcademico.noticia_secundaria_1_id &&
              !usados.has(n.id)
          )
        : undefined) || poolPrioridad.find((n) => !usados.has(n.id));
    if (sec1) usados.add(sec1.id);

    const sec2 =
      (heroConfigAcademico?.noticia_secundaria_2_id
        ? noticias.find(
            (n) =>
              n.id === heroConfigAcademico.noticia_secundaria_2_id &&
              !usados.has(n.id)
          )
        : undefined) || poolPrioridad.find((n) => !usados.has(n.id));
    if (sec2) usados.add(sec2.id);

    const slide0 = [principal0, sec1, sec2].filter((x): x is Noticia => Boolean(x));
    const restantes = poolPrioridad.filter((n) => !usados.has(n.id));

    const result: Noticia[][] = [slide0];
    for (let i = 0; i < restantes.length; i += 3) {
      result.push(restantes.slice(i, i + 3));
    }
    return result;
  }, [
    noticias,
    heroConfigAcademico?.noticia_principal_id,
    heroConfigAcademico?.noticia_secundaria_1_id,
    heroConfigAcademico?.noticia_secundaria_2_id,
  ]);

  const totalSlides = grupos.length;
  const esCarrusel = totalSlides > 1;

  // Clones en los extremos [último, ...reales, primero] para loop infinito estilo Disney+
  const extendedSlides = useMemo(() => {
    if (!esCarrusel) return grupos.map((items, idx) => ({ key: `real-${idx}`, realIdx: idx, items, isClone: false }));
    return [
      { key: "clone-last", realIdx: totalSlides - 1, items: grupos[totalSlides - 1], isClone: true },
      ...grupos.map((items, idx) => ({ key: `real-${idx}`, realIdx: idx, items, isClone: false })),
      { key: "clone-first", realIdx: 0, items: grupos[0], isClone: true },
    ];
  }, [grupos, esCarrusel, totalSlides]);

  const [trackPos, setTrackPos] = useState(esCarrusel ? 1 : 0);
  const [useTransition, setUseTransition] = useState(true);
  const [pausadoHover, setPausadoHover] = useState(false);
  const [pausadoFocus, setPausadoFocus] = useState(false);
  const [tabOculta, setTabOculta] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const snapTimerRef = useRef<number | null>(null);
  const pointerStartRef = useRef<{ x: number; t: number; id: number } | null>(null);
  const didDragRef = useRef(false);

  const activeIdx = esCarrusel
    ? (trackPos - 1 + totalSlides) % totalSlides
    : 0;

  const pausado = pausadoHover || pausadoFocus || tabOculta || isDragging || reducedMotion;

  // Respetar prefers-reduced-motion y clase WCAG .reduce-motion-wcag
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReducedMotion(
        mq.matches || document.documentElement.classList.contains("reduce-motion-wcag")
      );
    };
    update();
    mq.addEventListener?.("change", update);
    const mo = new MutationObserver(update);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => {
      mq.removeEventListener?.("change", update);
      mo.disconnect();
    };
  }, []);

  // Pausar auto-avance cuando la pestaña no está visible
  useEffect(() => {
    const onVis = () => setTabOculta(document.hidden);
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // Ajustar posición si cambia el número de grupos (ej. admin borra/agrega noticias)
  useEffect(() => {
    setUseTransition(false);
    setTrackPos(esCarrusel ? 1 : 0);
    const r = requestAnimationFrame(() => {
      requestAnimationFrame(() => setUseTransition(true));
    });
    return () => cancelAnimationFrame(r);
  }, [esCarrusel, totalSlides]);

  const snapSiClon = useCallback(() => {
    if (!esCarrusel) return;
    setTrackPos((current) => {
      if (current === totalSlides + 1) {
        setUseTransition(false);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => setUseTransition(true));
        });
        return 1;
      }
      if (current === 0) {
        setUseTransition(false);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => setUseTransition(true));
        });
        return totalSlides;
      }
      return current;
    });
  }, [esCarrusel, totalSlides]);

  const irAPosicion = useCallback(
    (nextPos: number) => {
      if (!esCarrusel) return;
      if (snapTimerRef.current) {
        window.clearTimeout(snapTimerRef.current);
        snapTimerRef.current = null;
      }
      setUseTransition(!reducedMotion);
      const clamped = Math.max(0, Math.min(totalSlides + 1, nextPos));
      setTrackPos(clamped);
      if (clamped === 0 || clamped === totalSlides + 1) {
        // Fallback por si transitionend no dispara (pestaña minimizada / reduced motion)
        snapTimerRef.current = window.setTimeout(
          () => snapSiClon(),
          reducedMotion ? 50 : TRANSITION_MS + 70
        );
      }
    },
    [esCarrusel, reducedMotion, totalSlides, snapSiClon]
  );

  const siguiente = useCallback(() => {
    irAPosicion(trackPos >= totalSlides + 1 ? 1 : trackPos + 1);
  }, [irAPosicion, trackPos, totalSlides]);

  const anterior = useCallback(() => {
    irAPosicion(trackPos <= 0 ? totalSlides : trackPos - 1);
  }, [irAPosicion, trackPos, totalSlides]);

  const irASlide = useCallback(
    (idx: number) => {
      if (!esCarrusel) return;
      irAPosicion(idx + 1);
    },
    [esCarrusel, irAPosicion]
  );

  useEffect(() => {
    return () => {
      if (snapTimerRef.current) window.clearTimeout(snapTimerRef.current);
    };
  }, []);

  // Auto-avance estilo Disney+ cada 6.5 segundos
  useEffect(() => {
    if (!esCarrusel || pausado) return;
    const timer = window.setTimeout(() => {
      siguiente();
    }, AUTO_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [esCarrusel, pausado, trackPos, siguiente]);

  const abrirSiNoArrastro = (noticiaId: string) => {
    if (didDragRef.current) return;
    abrirNoticiaDetalle(noticiaId);
  };

  // Gestos swipe con pointer events y protección multi-touch
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!esCarrusel) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (pointerStartRef.current) return; // ignorar segundo dedo
    pointerStartRef.current = { x: e.clientX, t: Date.now(), id: e.pointerId };
    didDragRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = pointerStartRef.current;
    if (!start || start.id !== e.pointerId) return;
    const dx = e.clientX - start.x;
    if (!isDragging && Math.abs(dx) > 8) {
      setIsDragging(true);
      didDragRef.current = true;
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }
    if (isDragging || Math.abs(dx) > 8) {
      // Damping suave si intenta sobre-arrastrar
      setDragOffsetPx(Math.max(-220, Math.min(220, dx * 0.85)));
    }
  };

  const finalizarDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = pointerStartRef.current;
    if (!start || start.id !== e.pointerId) return;
    const dx = e.clientX - start.x;
    const dt = Math.max(1, Date.now() - start.t);
    const velocity = Math.abs(dx) / dt;
    pointerStartRef.current = null;
    if (isDragging) {
      setIsDragging(false);
      setDragOffsetPx(0);
      if (Math.abs(dx) >= 56 || velocity > 0.25) {
        if (dx < 0) siguiente();
        else anterior();
      }
      // Permitir clicks normales en el siguiente frame
      window.setTimeout(() => {
        didDragRef.current = false;
      }, 60);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!esCarrusel) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      siguiente();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      anterior();
    }
  };

  if (grupos.length === 0) return null;

  const renderTrio = (items: Noticia[], realIdx: number, isActive: boolean, slideKey: string) => {
    const esSlidePrincipal = realIdx === 0;
    const badgeHero = esSlidePrincipal ? t("home.mainNewsBadge") : t("home.successNewsBadge");

    // Caso especial: último grupo con solo 1 noticia (banner horizontal completo)
    if (items.length === 1) {
      const not = items[0];
      const resumen = limpiarTextoNoticia(not);
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch h-full">
          <article
            onClick={() => isActive && abrirSiNoArrastro(not.id)}
            className="lg:col-span-12 group rounded-2xl border-2 border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 hover:!border-[#002855] dark:hover:!border-blue-400 hover:!shadow-[0_18px_36px_-10px_rgba(37,99,235,0.28)] shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 cursor-pointer transition-all gpu-card"
          >
            <div className="lg:col-span-7 relative h-64 sm:h-80 lg:h-[440px] bg-slate-950 overflow-hidden">
              <OptimizedImage
                src={not.imagen_url}
                alt={not.titulo}
                priority={isActive}
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-black/25 pointer-events-none" />
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-lg text-[11px] font-extrabold uppercase tracking-wider bg-gradient-to-r from-[#8B1515] to-red-700 text-white shadow-md border border-amber-400/40 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-amber-300" />
                  {badgeHero}
                </span>
                <span className="px-3 py-1 rounded-lg text-[11px] font-bold bg-[#002855]/90 backdrop-blur-md text-white shadow-md border border-white/20">
                  {getDynText(not.categoria)}
                </span>
              </div>
            </div>
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-amber-600 dark:text-amber-300 font-bold">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{formatearFechaEspanol(not.fecha_publicacion, intlLocale)}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#002855] dark:text-white group-hover:text-red-700 dark:group-hover:text-amber-300 transition-colors leading-snug">
                  {getDynText(not.titulo)}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-5 leading-relaxed">
                  {getDynText(resumen)}
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-extrabold text-[#002855] dark:text-blue-300">
                <span>{t("home.readFullNote")}</span>
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#002855] group-hover:bg-red-700 text-white text-[11px] transition-colors">
                  <span>{t("home.openNotice")}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </article>
        </div>
      );
    }

    // Caso especial: último grupo con exactamente 2 noticias (doble columna equilibrada)
    if (items.length === 2) {
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch h-full">
          {items.map((not, idx) => {
            const resumen = limpiarTextoNoticia(not);
            return (
              <article
                key={`${slideKey}-${not.id}`}
                onClick={() => isActive && abrirSiNoArrastro(not.id)}
                className="lg:col-span-6 group rounded-2xl border-2 border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 hover:!border-[#002855] dark:hover:!border-blue-400 hover:!shadow-[0_18px_36px_-10px_rgba(37,99,235,0.28)] shadow-sm overflow-hidden flex flex-col justify-between cursor-pointer transition-all gpu-card"
              >
                <div>
                  <div className="relative h-60 sm:h-72 lg:h-[290px] bg-slate-950 overflow-hidden">
                    <OptimizedImage
                      src={not.imagen_url}
                      alt={not.titulo}
                      priority={isActive && idx === 0}
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-black/20 pointer-events-none" />
                    <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
                      <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-[#002855]/90 backdrop-blur-md text-white shadow border border-white/20">
                        {getDynText(not.categoria)}
                      </span>
                      {not.destacado && (
                        <span className="px-2 py-1 rounded-lg text-[10px] font-bold bg-amber-500 text-slate-950 shadow flex items-center gap-1">
                          <Star className="w-3 h-3 fill-slate-950" /> {t("common.featured")}
                        </span>
                      )}
                    </div>
                    <div className="absolute bottom-3.5 left-4 right-4 z-10">
                      <div className="flex items-center gap-1.5 text-[11px] text-amber-300 font-bold mb-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{formatearFechaEspanol(not.fecha_publicacion, intlLocale)}</span>
                      </div>
                      <h3 className="text-base sm:text-lg font-extrabold text-white group-hover:text-amber-200 transition-colors leading-snug line-clamp-2 drop-shadow">
                        {getDynText(not.titulo)}
                      </h3>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                      {getDynText(resumen)}
                    </p>
                  </div>
                </div>
                <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-950/70 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-extrabold text-[#002855] dark:text-blue-300 group-hover:text-red-700 dark:group-hover:text-amber-400">
                  <span>{t("home.readNote")}</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </article>
            );
          })}
        </div>
      );
    }

    // Caso estándar (3 noticias): Bento asimétrico exacto (1 hero izquierda + 2 apiladas derecha)
    const [noticiaPrincipal, ...noticiasSecundarias] = items;
    const resumenPrincipal = limpiarTextoNoticia(noticiaPrincipal);

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch h-full">
        {/* COLUMNA IZQUIERDA: NOTICIA PRINCIPAL / DESTACADA */}
        <article
          onClick={() => isActive && abrirSiNoArrastro(noticiaPrincipal.id)}
          className="lg:col-span-7 group rounded-2xl border-2 border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 hover:!border-[#002855] dark:hover:!border-blue-400 hover:!shadow-[0_18px_36px_-10px_rgba(37,99,235,0.28)] shadow-sm overflow-hidden flex flex-col justify-between cursor-pointer transition-all gpu-card"
        >
          <div>
            <div className="relative h-60 sm:h-72 lg:h-[312px] bg-slate-950 overflow-hidden">
              <OptimizedImage
                src={noticiaPrincipal.imagen_url}
                alt={noticiaPrincipal.titulo}
                priority={isActive && esSlidePrincipal}
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-black/25 pointer-events-none" />

              <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 z-10">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-lg text-[11px] font-extrabold uppercase tracking-wider bg-gradient-to-r from-[#8B1515] to-red-700 text-white shadow-md border border-amber-400/40 flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-amber-300" />
                    {badgeHero}
                  </span>
                  <span className="px-3 py-1 rounded-lg text-[11px] font-bold bg-[#002855]/90 backdrop-blur-md text-white shadow-md border border-white/20">
                    {getDynText(noticiaPrincipal.categoria)}
                  </span>
                </div>
                {noticiaPrincipal.destacado && (
                  <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-amber-500 text-slate-950 shadow flex items-center gap-1">
                    <Star className="w-3 h-3 fill-slate-950" /> {t("common.featured")}
                  </span>
                )}
              </div>

              <div className="absolute bottom-4 left-5 right-5 z-10">
                <div className="flex flex-wrap items-center gap-3 text-xs text-amber-300 font-bold mb-1">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {formatearFechaEspanol(noticiaPrincipal.fecha_publicacion, intlLocale)}
                  </span>
                  {noticiaPrincipal.modalidad && (
                    <span className="px-2 py-0.5 rounded bg-white/15 backdrop-blur-md text-white text-[10px] border border-white/20">
                      {getDynText(noticiaPrincipal.modalidad)}
                    </span>
                  )}
                </div>
                <h3 className="text-lg sm:text-2xl font-extrabold text-white group-hover:text-amber-200 transition-colors leading-snug drop-shadow-md line-clamp-2">
                  {getDynText(noticiaPrincipal.titulo)}
                </h3>
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-2.5">
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                {getDynText(resumenPrincipal)}
              </p>
            </div>
          </div>

          <div className="px-5 sm:px-6 py-3.5 sm:py-4 bg-slate-50 dark:bg-slate-950/70 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-extrabold text-[#002855] dark:text-blue-300 group-hover:text-red-700 dark:group-hover:text-amber-400">
            <span>{t("home.readFullNote")}</span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#002855] group-hover:bg-red-700 text-white text-[11px] transition-colors">
              <span>{t("home.openNotice")}</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>
        </article>

        {/* COLUMNA DERECHA: 2 NOTICIAS SECUNDARIAS */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4 lg:gap-5">
          {noticiasSecundarias.map((not, idx) => {
            const resumenSec = limpiarTextoNoticia(not);
            return (
              <article
                key={`${slideKey}-${not.id}`}
                onClick={() => isActive && abrirSiNoArrastro(not.id)}
                className="group flex-1 rounded-2xl border-2 border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 hover:!border-[#002855] dark:hover:!border-blue-400 hover:!shadow-[0_16px_32px_-10px_rgba(37,99,235,0.25)] shadow-xs overflow-hidden flex flex-col sm:flex-row cursor-pointer transition-all gpu-card"
              >
                <div className="relative w-full sm:w-44 md:w-48 h-40 sm:h-auto shrink-0 bg-slate-950 overflow-hidden">
                  <OptimizedImage
                    src={not.imagen_url}
                    alt={not.titulo}
                    priority={isActive && esSlidePrincipal && idx === 0}
                    sizes="(max-width: 640px) 100vw, 220px"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#002855]/95 text-white shadow">
                      {getDynText(not.categoria)}
                    </span>
                    {not.destacado && (
                      <span className="px-1.5 py-0.5 rounded-md text-[9px] font-bold bg-red-700 text-white shadow flex items-center gap-0.5">
                        <Star className="w-2.5 h-2.5 fill-white" />
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between min-w-0">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-red-700 dark:text-red-400 shrink-0" />
                      <span className="truncate">
                        {formatearFechaEspanol(not.fecha_publicacion, intlLocale)}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-extrabold text-[#002855] dark:text-white group-hover:text-red-700 dark:group-hover:text-amber-400 transition-colors line-clamp-2 leading-snug">
                      {getDynText(not.titulo)}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {getDynText(resumenSec)}
                    </p>
                  </div>

                  <div className="pt-3 mt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-[#002855] dark:text-blue-300 group-hover:text-red-700 dark:group-hover:text-amber-400">
                    <span>{t("home.readNote")}</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    );
  };

  if (!esCarrusel) {
    return renderTrio(grupos[0], 0, true, "single-0");
  }

  return (
    <div
      className="disney-news-stage group/carousel relative w-screen left-1/2 -translate-x-1/2 overflow-x-clip py-1 outline-none select-none"
      role="region"
      aria-roledescription="carrusel"
      aria-label="Actualidad, convocatorias y resoluciones"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPausadoHover(true)}
      onMouseLeave={() => setPausadoHover(false)}
      onFocus={() => setPausadoFocus(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setPausadoFocus(false);
        }
      }}
    >
      {/* Flecha Anterior (sutil, estilo Disney+ sobre el margen izquierdo) */}
      <button
        type="button"
        onClick={anterior}
        aria-label="Ver grupo anterior de noticias"
        className="disney-nav-btn left-2 sm:left-4 lg:left-6"
      >
        <ChevronLeft className="w-7 h-7 sm:w-9 sm:h-9" strokeWidth={1.35} />
      </button>

      {/* Flecha Siguiente (sutil, estilo Disney+ sobre el margen derecho) */}
      <button
        type="button"
        onClick={siguiente}
        aria-label="Ver siguiente grupo de noticias"
        className="disney-nav-btn right-2 sm:right-4 lg:right-6"
      >
        <ChevronRight className="w-7 h-7 sm:w-9 sm:h-9" strokeWidth={1.35} />
      </button>

      {/* Pista deslizante GPU con grupos adyacentes asomándose a ambos lados */}
      <div
        className="overflow-visible touch-pan-y"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finalizarDrag}
        onPointerCancel={finalizarDrag}
      >
        <div
          ref={trackRef}
          onTransitionEnd={(e) => {
            if (e.target !== trackRef.current || e.propertyName !== "transform") return;
            snapSiClon();
          }}
          className="disney-carousel-track flex items-stretch"
          style={{
            gap: "var(--news-slide-gap)",
            transform: `translate3d(calc(50% - var(--news-slide-w) / 2 - ${trackPos} * (var(--news-slide-w) + var(--news-slide-gap)) + ${dragOffsetPx}px), 0, 0)`,
            transition:
              isDragging || !useTransition
                ? "none"
                : reducedMotion
                ? "opacity 200ms ease"
                : `transform ${TRANSITION_MS}ms cubic-bezier(0.32, 0.72, 0, 1)`,
          }}
        >
          {extendedSlides.map((slide, idx) => {
            const isCurrent = idx === trackPos;
            const isPrevPeek = idx === trackPos - 1;
            const isNextPeek = idx === trackPos + 1;

            return (
              <div
                key={slide.key}
                aria-hidden={!isCurrent}
                onClick={() => {
                  if (isCurrent) return;
                  if (isPrevPeek) anterior();
                  else if (isNextPeek) siguiente();
                }}
                className={`disney-slide shrink-0 relative ${
                  isCurrent
                    ? "opacity-100 scale-100 z-10"
                    : "opacity-35 scale-[0.975] z-0 cursor-pointer"
                }`}
                style={{
                  width: "var(--news-slide-w)",
                  transition: reducedMotion
                    ? "opacity 200ms ease"
                    : `transform ${TRANSITION_MS}ms cubic-bezier(0.32, 0.72, 0, 1), opacity ${TRANSITION_MS}ms cubic-bezier(0.32, 0.72, 0, 1)`,
                }}
              >
                <div className={isCurrent ? "" : "pointer-events-none"}>
                  {renderTrio(slide.items, slide.realIdx, isCurrent, slide.key)}
                </div>

                {/* Velo suave en los slides laterales asomándose (look Disney+) */}
                {!isCurrent && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-2xl bg-slate-950/20 dark:bg-[#070b14]/45 transition-opacity duration-300"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Fila inferior centrada de puntos estilo Disney+ */}
      <div className="mt-5 sm:mt-6 flex items-center justify-center gap-2 sm:gap-2.5 px-4">
        <span className="sr-only">
          Grupo {activeIdx + 1} de {totalSlides}
        </span>
        {grupos.map((_, idx) => {
          const activo = idx === activeIdx;
          return (
            <button
              key={`dot-${idx}`}
              type="button"
              onClick={() => irASlide(idx)}
              aria-label={`Ir al grupo de noticias ${idx + 1} de ${totalSlides}`}
              aria-current={activo ? "true" : undefined}
              className={`disney-dot relative h-2 rounded-full cursor-pointer overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70 ${
                activo
                  ? "w-7 sm:w-8 bg-[#002855]/20 dark:bg-white/25"
                  : "w-2 bg-[#002855]/25 hover:bg-[#002855]/55 dark:bg-white/30 dark:hover:bg-white/60"
              }`}
            >
              {activo && (
                <span
                  key={`prog-${trackPos}-${totalSlides}`}
                  className="disney-dot-fill block h-full w-full rounded-full bg-[#002855] dark:bg-white origin-left"
                  style={{
                    animationDuration: `${AUTO_INTERVAL_MS}ms`,
                    animationPlayState: pausado ? "paused" : "running",
                  }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
