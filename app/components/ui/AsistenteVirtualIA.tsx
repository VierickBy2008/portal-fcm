"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Bot,
  X,
  Send,
  Sparkles,
  ExternalLink,
  RotateCcw,
  BookOpen,
} from "lucide-react";
import type {
  AsistenteIAConfig,
  CalendarioSemestralConfig,
  Carrera,
  CarreraId,
  CursoMalla,
  Docente,
} from "@/app/types/portal";
import {
  UNIVERSIDADES_PERU,
  obtenerOfertasPorCarrera,
} from "@/app/data/universidadesPeruData";
import {
  MALLAS_EXTERNAS_INDEX,
  obtenerMetaMallaExterna,
} from "@/app/data/mallasDisponiblesIndex";
import { sanitizarUrlSegura } from "@/app/utils/securitySanitizer";
import { useI18n } from "@/app/i18n/I18nProvider";
import { useDynamicTranslations } from "@/app/i18n/useDynamicTranslation";

interface AsistenteVirtualIAProps {
  config: AsistenteIAConfig;
  calendario: CalendarioSemestralConfig;
  carreras: Carrera[];
  malla: CursoMalla[];
  docentes: Docente[];
  onExplorarCarrera?: (id: CarreraId) => void;
}

interface MensajeChat {
  id: string;
  emisor: "bot" | "usuario";
  texto: string;
  enlaceUrl?: string;
  enlaceTexto?: string;
  carreraAccion?: CarreraId;
}

function normalizarTexto(str: string): string {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export function AsistenteVirtualIA({
  config,
  calendario,
  carreras,
  malla,
  docentes,
  onExplorarCarrera,
}: AsistenteVirtualIAProps) {
  const { t, locale } = useI18n();
  const { getText: getDynChat } = useDynamicTranslations(config.preguntas_rapidas);
  const [abierto, setAbierto] = useState(false);
  const [inputPregunta, setInputPregunta] = useState("");
  const [pensando, setPensando] = useState(false);
  const [mensajes, setMensajes] = useState<MensajeChat[]>([
    {
      id: "msg-welcome",
      emisor: "bot",
      texto: locale === "es" ? config.mensaje_bienvenida : t("chat.welcome"),
    },
  ]);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMensajes((prev) => {
      if (prev.length === 1 && prev[0].id === "msg-welcome") {
        return [
          {
            id: "msg-welcome",
            emisor: "bot",
            texto: locale === "es" ? config.mensaje_bienvenida : t("chat.welcome"),
          },
        ];
      }
      return prev;
    });
  }, [config.mensaje_bienvenida, locale, t]);

  useEffect(() => {
    if (abierto) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [mensajes, abierto]);

  if (!config.habilitado) return null;

  const generarRespuestaInteligente = (consultaRaw: string): Omit<MensajeChat, "id" | "emisor"> => {
    const q = normalizarTexto(consultaRaw);

    // 1. Buscar coincidencia en la base de conocimientos (FAQs configuradas desde el Panel Admin)
    let mejorFaq = null;
    let maxScore = 0;

    for (const faq of config.faqs) {
      const palabras = faq.palabras_clave
        .split(",")
        .map((p) => normalizarTexto(p))
        .filter(Boolean);
      const pregNorm = normalizarTexto(faq.pregunta);
      let score = 0;

      for (const pal of palabras) {
        if (pal && q.includes(pal)) score += 3;
      }
      if (pregNorm && q.includes(pregNorm)) score += 5;
      if (score > maxScore) {
        maxScore = score;
        mejorFaq = faq;
      }
    }

    if (mejorFaq && maxScore >= 2) {
      return {
        texto: mejorFaq.respuesta,
        enlaceUrl: mejorFaq.enlace_accion,
        enlaceTexto: mejorFaq.texto_enlace,
      };
    }

    // 2. Consultas sobre Universidades del Perú (22 licenciadas por SUNEDU)
    const univEncontrada = UNIVERSIDADES_PERU.find((u) => {
      const sigNorm = normalizarTexto(u.sigla);
      const nomNorm = normalizarTexto(u.nombre);
      const idNorm = normalizarTexto(u.id);
      if (idNorm.length >= 2 && new RegExp(`\\b${idNorm}\\b`).test(q)) return true;
      if (sigNorm.length >= 2 && new RegExp(`\\b${sigNorm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(q)) return true;
      return q.includes(nomNorm);
    });

    if (univEncontrada && !q.includes("cuando") && !q.includes("matricula")) {
      const mallasDeUniv = Object.keys(MALLAS_EXTERNAS_INDEX).filter((k) =>
        k.endsWith(`::${univEncontrada.id}`)
      ).length;
      const detalleMallas =
        univEncontrada.id === "unmsm"
          ? "Mallas interactivas y pósters A3 disponibles directamente en MATHUB para las 75 carreras."
          : mallasDeUniv > 0
          ? `${mallasDeUniv} mallas oficiales verificadas con visor interactivo y póster A3 ya disponibles en MATHUB.`
          : "Oferta verificada registrada (malla ciclo por ciclo en indexación; revisa su portal oficial).";
      return {
        texto: `🏛️ ${univEncontrada.nombre} (${univEncontrada.sigla}):\n• Gestión: Universidad ${univEncontrada.tipo}${univEncontrada.licenciada_sunedu ? " • Licenciada SUNEDU" : ""}\n• Ciudad: ${univEncontrada.ciudad}\n• Modalidades: ${univEncontrada.modalidades || "Presencial"}\n• Campus: ${univEncontrada.campus || univEncontrada.ciudad}\n• Enfoque: ${univEncontrada.enfoque_resumen}\n• Mallas en MATHUB: ${detalleMallas}`,
        enlaceUrl: univEncontrada.url_carreras || univEncontrada.sitio_web,
        enlaceTexto: `Ir al portal oficial de ${univEncontrada.sigla}`,
      };
    }

    if (q.includes("universidad") || q.includes("sunedu") || q.includes("comparar")) {
      const totalMallasExt = Object.keys(MALLAS_EXTERNAS_INDEX).length;
      const publicas = UNIVERSIDADES_PERU.filter((u) => u.tipo === "Pública").length;
      const privadas = UNIVERSIDADES_PERU.filter((u) => u.tipo === "Privada").length;
      return {
        texto: `🎓 MATHUB integra ${UNIVERSIDADES_PERU.length} universidades licenciadas por SUNEDU (${publicas} públicas y ${privadas} privadas) en un comparador directo por carrera:\n• Públicas: UNMSM, UNI, UNALM, UNSA, UNT, UNFV, UNAC y UNSAAC.\n• Privadas: PUCP, ULima, UPCH, UP, UPC, UTEC, USIL, UCV, UTP, UPN, USMP, URP, U. Continental y ESAN.\n\nYa contamos con ${totalMallasExt} mallas externas oficiales verificadas (más UNMSM), cada una con visor interactivo y póster A3 en Computer Modern.`,
      };
    }

    // 3. Consultas sobre Pósters y Mallas
    if (q.includes("poster") || q.includes("malla") || q.includes("prerrequisito")) {
      const totalMallasExt = Object.keys(MALLAS_EXTERNAS_INDEX).length;
      return {
        texto: `📊 Mallas Interactivas y Pósters A3 en MATHUB:\n• Entra a cualquier carrera y selecciona la pestaña de la universidad.\n• Donde exista malla verificada (UNMSM + ${totalMallasExt} mallas oficiales externas), verás:\n  - Vista Acordeón y Vista Columnas / Roadmap\n  - Mapa interactivo de prerrequisitos (hover o clic)\n  - Exportar Plan PDF (A4)\n  - Póster de la Malla A3 Horizontal con flechas SVG y gráficos analíticos.`,
      };
    }

    // 4. Consultas automáticas en vivo del Calendario Académico 2026 (referencia UNMSM)
    if (q.includes("calendario") || q.includes("cronograma") || q.includes("fecha") || q.includes("cuando") || q.includes("matricula")) {
      if (q.includes("matricula")) {
        const matI = calendario.actividades.find((a) => a.semestre === "2026-I" && a.actividad.toLowerCase().includes("matrícula regular"));
        const matII = calendario.actividades.find((a) => a.semestre === "2026-II" && a.actividad.toLowerCase().includes("matrícula regular"));
        return {
          texto: `📅 Fechas de Matrícula Regular 2026 (referencia UNMSM / SUM):\n• Semestre 2026-I: ${matI ? matI.fecha : "16 al 20 de marzo de 2026"}\n• Semestre 2026-II: ${matII ? matII.fecha : "10 al 14 de agosto de 2026"}\n\nPara otras universidades, revisa su cronograma de matrícula en su portal oficial.`,
          enlaceUrl: "https://sum.unmsm.edu.pe/alumnoWebSum/login",
          enlaceTexto: "Ir al SUM UNMSM",
        };
      }

      if (q.includes("clase") || q.includes("inicio")) {
        const claI = calendario.actividades.find((a) => a.semestre === "2026-I" && a.actividad.toLowerCase().startsWith("clases"));
        const claII = calendario.actividades.find((a) => a.semestre === "2026-II" && a.actividad.toLowerCase().startsWith("clases"));
        return {
          texto: `🎓 Periodo de Clases 2026 (referencia UNMSM):\n• Semestre 2026-I: ${claI ? claI.fecha : "Inicio: 30 de marzo / Término: 18 de julio"}\n• Semestre 2026-II: ${claII ? claII.fecha : "Inicio: 24 de agosto / Término: 12 de diciembre"}`,
        };
      }

      if (q.includes("examen") || q.includes("parcial") || q.includes("final") || q.includes("sustitutorio")) {
        return {
          texto: `📝 Evaluaciones 2026 (referencia UNMSM):\n• 2026-I: Parciales 18–22 may • Finales 13–17 jul • Sustitutorios 20–21 jul\n• 2026-II: Parciales 12–17 oct • Finales 7–12 dic • Sustitutorios 14–16 dic`,
        };
      }
    }

    // 5. Consultas sobre cualquiera de las 75 Carreras
    for (const car of carreras) {
      const nombreNorm = normalizarTexto(car.nombre);
      const codigoNorm = normalizarTexto(car.codigo_escuela);
      if (
        q.includes(nombreNorm) ||
        (codigoNorm.length >= 4 && q.includes(codigoNorm)) ||
        (car.id === "computacion-cientifica" && (q.includes("computacion") || q.includes("hpc")))
      ) {
        const totalCursos = malla.filter((m) => m.carrera_id === car.id).length;
        const ofertas = obtenerOfertasPorCarrera(car);
        const mallasExtCount = ofertas.filter(
          (o) =>
            o.universidad.id !== "unmsm" &&
            Boolean(obtenerMetaMallaExterna(car.id, o.universidad.id))
        ).length;
        const listaSiglas = ofertas
          .slice(0, 8)
          .map((o) => o.universidad.sigla)
          .join(", ");
        const extraMas = ofertas.length > 8 ? ` y ${ofertas.length - 8} más` : "";
        return {
          texto: `🎯 ${car.nombre}:\n\n${car.descripcion.slice(0, 200)}${car.descripcion.length > 200 ? "..." : ""}\n\n• Universidades en MATHUB: ${ofertas.length} (${listaSiglas}${extraMas})\n• Mallas verificadas listas: ${1 + mallasExtCount} (con póster A3)\n• Cursos base UNMSM: ${totalCursos} asignaturas.`,
          carreraAccion: car.id,
        };
      }
    }

    // 6. Consultas sobre Tesis y Recursos
    if (q.includes("tesis") || q.includes("recurso") || q.includes("repositorio") || q.includes("silabo")) {
      return {
        texto: `📚 Repositorios Académicos de MATHUB:\n• /tesis — Buscador de tesis nacionales e internacionales verificadas.\n• /recursos — Artículos científicos y material de estudio.\n• /repositorio — Sílabos, exámenes pasados y apuntes comunitarios por carrera y ciclo.`,
      };
    }

    // 7. Consultas sobre Catedráticos y Docentes
    if (q.includes("docente") || q.includes("profesor") || q.includes("catedra")) {
      const palabrasQ = q.split(" ").filter((p) => p.length > 3);
      const docenteEncontrado = docentes.find((d) => {
        const nomNorm = normalizarTexto(d.nombre_completo);
        const espNorm = normalizarTexto(d.especialidad);
        return palabrasQ.some((pal) => nomNorm.includes(pal) || espNorm.includes(pal));
      });

      if (docenteEncontrado) {
        return {
          texto: `👨‍🏫 Ficha de Cátedra:\n${docenteEncontrado.grado_academico} ${docenteEncontrado.nombre_completo}\n• Categoría: ${docenteEncontrado.categoria_docente} (${docenteEncontrado.condicion})\n• Especialidad: ${docenteEncontrado.especialidad}\n• Correo: ${docenteEncontrado.correo}\n• Asesoría: ${docenteEncontrado.horario_asesoria}`,
          enlaceUrl: docenteEncontrado.cti_vitae_url || undefined,
          enlaceTexto: docenteEncontrado.cti_vitae_url ? "Ver CTI Vitae CONCYTEC" : undefined,
        };
      }

      return {
        texto: `Puedes consultar la plana docente registrada en la sección /docentes de MATHUB, incluyendo especialidades, horarios de asesoría y reseñas estudiantiles.`,
      };
    }

    // Respuesta General MATHUB
    return {
      texto: `No encontré una respuesta exacta para "${consultaRaw}". Puedo orientarte sobre:\n• Las 5 áreas académicas y 75 carreras de MATHUB.\n• Comparación entre ${UNIVERSIDADES_PERU.length} universidades licenciadas del Perú (modalidades, campus y enlaces oficiales).\n• Mallas interactivas y pósters A3 en PDF.\n• Repositorios de tesis, recursos, docentes y calendario académico 2026.`,
    };
  };

  const enviarConsulta = async (textoPregunta: string) => {
    const limpia = textoPregunta.trim();
    if (!limpia || pensando) return;

    const userMsg: MensajeChat = {
      id: `usr-${Date.now()}`,
      emisor: "usuario",
      texto: limpia,
    };

    setMensajes((prev) => [...prev, userMsg]);
    setInputPregunta("");
    setPensando(true);

    try {
      // 1. Intentar responder vía backend seguro con Google Gemini (opción 2)
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mensaje: limpia,
          locale,
          historial: mensajes.slice(-4).map((m) => ({ emisor: m.emisor, texto: m.texto })),
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data && data.ok && typeof data.texto === "string" && data.texto.trim()) {
          const botMsg: MensajeChat = {
            id: `bot-${Date.now()}`,
            emisor: "bot",
            texto: data.texto,
            carreraAccion: data.carreraAccion,
          };
          setMensajes((prev) => [...prev, botMsg]);
          setPensando(false);
          return;
        }
      }
    } catch (err) {
      console.warn("Fallo en conexión con Gemini API, usando motor de respaldo local:", err);
    }

    // 2. Respaldo Inteligente Automático (Cero caídas):
    // Si la API no tiene clave o no responde, responde de inmediato con el motor local
    setTimeout(() => {
      const respuesta = generarRespuestaInteligente(limpia);
      const botMsg: MensajeChat = {
        id: `bot-${Date.now()}`,
        emisor: "bot",
        ...respuesta,
      };
      setMensajes((prev) => [...prev, botMsg]);
      setPensando(false);
    }, 300);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Ventana Flotante del Chat */}
      {abierto && (
        <div className="mb-3 w-[320px] sm:w-[370px] h-[510px] rounded-3xl border-2 border-blue-200 dark:border-blue-700 bg-white dark:bg-slate-900 shadow-2xl flex flex-col overflow-hidden modal-content-gpu">
          {/* Cabecera del Chat */}
          <div className="bg-gradient-to-r from-[#002855] to-blue-900 text-white px-4 py-3.5 flex items-center justify-between border-b border-white/15">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-white/10 backdrop-blur-xs border border-white/20 flex items-center justify-center text-amber-300 shadow-xs">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold flex items-center gap-1.5 leading-tight">
                  <span>{locale === "es" ? config.nombre_bot : t("chat.title")}</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </h3>
                <p className="text-[10px] text-blue-100">
                  {locale === "es" ? config.subtitulo_bot : t("chat.subtitle")}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() =>
                  setMensajes([
                    {
                      id: "msg-welcome",
                      emisor: "bot",
                      texto: locale === "es" ? config.mensaje_bienvenida : t("chat.welcome"),
                    },
                  ])
                }
                title={t("accessibility.reset")}
                className="p-1.5 rounded-xl hover:bg-white/15 text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setAbierto(false)}
                title={t("chat.close")}
                className="p-1.5 rounded-xl hover:bg-white/15 text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Historial de Mensajes */}
          <div className="flex-1 p-4 space-y-3 overflow-y-auto max-h-[300px] bg-slate-50/90 dark:bg-slate-950/80">
            {mensajes.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${
                  m.emisor === "usuario" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                    m.emisor === "usuario"
                      ? "bg-[#002855] text-white rounded-br-xs shadow-xs"
                      : "bg-white text-slate-800 border border-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700 rounded-bl-xs shadow-2xs"
                  }`}
                >
                  {m.texto}

                  {(() => {
                    const safeHref = m.enlaceUrl ? sanitizarUrlSegura(m.enlaceUrl) : "#";
                    if (!safeHref || safeHref === "#") return null;
                    return (
                      <a
                        href={safeHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 text-[#002855] border border-blue-200 font-bold text-[11px] hover:underline dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800"
                      >
                        <span>{m.enlaceTexto || "Abrir enlace oficial"}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    );
                  })()}

                  {m.carreraAccion && onExplorarCarrera && (
                    <button
                      type="button"
                      onClick={() => {
                        onExplorarCarrera(m.carreraAccion!);
                        setAbierto(false);
                      }}
                      className="mt-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-700 text-white font-bold text-[11px] hover:bg-red-800 cursor-pointer shadow-2xs"
                    >
                      <BookOpen className="w-3 h-3" />
                      <span>{t("chat.openCareer")}</span>
                    </button>
                  )}
                </div>
              </div>
            ))}

            {pensando && (
              <div className="flex flex-col items-start animate-fade-in">
                <div className="rounded-2xl px-3.5 py-2 text-xs bg-white text-slate-800 border border-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700 rounded-bl-xs shadow-2xs flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin" />
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {t("chat.thinking")}
                  </span>
                  <span className="inline-flex gap-1 ml-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Píldoras de Preguntas Rápidas */}
          {config.preguntas_rapidas.length > 0 && (
            <div className="px-3 py-2 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {config.preguntas_rapidas.map((preg, idx) => {
                const pregTraducida = getDynChat(preg);
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={pensando}
                    onClick={() => enviarConsulta(pregTraducida)}
                    className="shrink-0 px-2.5 py-1 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 text-[10px] font-bold transition-colors cursor-pointer dark:bg-slate-800 dark:hover:bg-blue-600 dark:text-blue-300 dark:border-slate-700 disabled:opacity-50"
                  >
                    {pregTraducida}
                  </button>
                );
              })}
            </div>
          )}

          {/* Formulario de Entrada */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              enviarConsulta(inputPregunta);
            }}
            className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputPregunta}
              onChange={(e) => setInputPregunta(e.target.value)}
              disabled={pensando}
              placeholder={pensando ? t("chat.thinking") : t("chat.placeholder")}
              className="flex-1 rounded-xl bg-slate-50 border border-slate-300 px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#002855] dark:bg-slate-800 dark:border-slate-700 dark:text-white dark:focus:border-blue-400 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={pensando || !inputPregunta.trim()}
              className="gpu-btn p-2.5 rounded-xl bg-[#002855] hover:bg-blue-900 text-white cursor-pointer shadow-2xs disabled:opacity-40 disabled:cursor-not-allowed"
              title={t("chat.send")}
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Botón Flotante Principal del Asistente IA: SOLO ÍCONO DEL BOTSITO (CON VERSIÓN CLARA Y OSCURA) */}
      <button
        type="button"
        onClick={() => setAbierto((prev) => !prev)}
        className="gpu-btn group relative flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-white hover:bg-blue-50/90 text-[#002855] border-2 border-blue-200 hover:border-[#002855] dark:bg-gradient-to-r dark:from-[#002855] dark:via-blue-900 dark:to-red-900 dark:text-white dark:border-white/20 shadow-lg hover:shadow-2xl cursor-pointer transition-all"
        title={t("chat.title")}
        aria-label={t("chat.openAria")}
      >
        <div className="relative flex items-center justify-center">
          {abierto ? (
            <X className="w-5 h-5 text-[#002855] dark:text-white" />
          ) : (
            <>
              <Bot className="w-6 h-6 text-[#002855] dark:text-amber-300 group-hover:scale-110 transition-transform" />
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white dark:border-[#002855] shadow-xs" />
            </>
          )}
        </div>
      </button>
    </div>
  );
}
