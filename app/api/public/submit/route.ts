import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import type {
  ResenaDocente,
  MaterialRepositorio,
  TicketSoporte,
  SolicitudTutoria,
  TipoArchivo,
} from "@/app/types/portal";
import {
  enviarNotificacionTicketEmail,
  enviarNotificacionTutoriaEmail,
} from "@/app/utils/emailService";
import {
  getSupabaseAdminClient,
  isSameOriginRequest,
  stripHeaderCRLF,
} from "@/app/utils/serverSecurity";
import { ADMIN_COOKIE_NAME, verifyAdminTokenAsync } from "@/app/api/admin/auth/route";

// Límite defensivo separado para la cola PENDIENTE (nunca desaloja registros aprobados)
const MAX_PENDING_JSONB_ITEMS = 120;
const MAX_TOTAL_JSONB_ITEMS = 600;
const STRICT_EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const DANGEROUS_EXT_REGEX =
  /\.(exe|bat|cmd|sh|vbs|msi|scr|ps1|jar|apk|svg|html|htm|zip|iso|lnk|hta|docm|xlsm|js|mjs)(?:\/|$)/i;

function cleanText(str: unknown, maxLen = 500): string {
  if (typeof str !== "string") return "";
  return str.replace(/<[^>]*>?/gm, "").trim().slice(0, maxLen);
}

/**
 * Valida estrictamente enlaces HTTPS públicos y devuelve la URL canonicalizada (parsed.toString()).
 */
export function parseSafePublicResourceUrl(urlStr: string): string | null {
  try {
    const parsed = new URL(urlStr.trim());
    if (parsed.protocol !== "https:") return null;
    if (!parsed.hostname || !parsed.hostname.includes(".") || parsed.username || parsed.password) {
      return null;
    }
    const lowerHost = parsed.hostname.toLowerCase();
    if (
      lowerHost === "localhost" ||
      lowerHost.endsWith(".localhost") ||
      lowerHost.endsWith(".local") ||
      lowerHost.endsWith(".internal")
    ) {
      return null;
    }
    let decodedPath = parsed.pathname;
    try {
      decodedPath = decodeURIComponent(parsed.pathname);
    } catch {
      return null;
    }
    if (DANGEROUS_EXT_REGEX.test(parsed.pathname) || DANGEROUS_EXT_REGEX.test(decodedPath)) {
      return null;
    }
    // Revisar parámetros de descarga comunes por extensiones ejecutables camufladas
    for (const val of parsed.searchParams.values()) {
      if (DANGEROUS_EXT_REGEX.test(val)) return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function isMissingTableError(err: { code?: string; message?: string } | null): boolean {
  if (!err) return false;
  return (
    err.code === "42P01" ||
    err.code === "PGRST205" ||
    /relation .* does not exist/i.test(err.message || "")
  );
}

function normalizeTipoArchivo(raw: string): TipoArchivo {
  const lower = raw.trim().toLowerCase();
  if (lower === "pdf" || lower === "libro") return "PDF";
  if (lower === "apunte" || lower === "apuntes" || lower === "guía" || lower === "guia") return "Apunte";
  if (lower === "codigo" || lower === "código") return "Codigo";
  if (lower === "video") return "Video";
  if (lower === "silabo" || lower === "sílabo") return "Silabo";
  return "Examen";
}

const carreraSlugSchema = z
  .string()
  .trim()
  .min(2)
  .max(100)
  .regex(/^[a-z0-9-]+$/i, "Identificador de carrera inválido.");

const resenaPayloadSchema = z.object({
  docente_id: z.string().trim().min(1).max(80),
  comentario: z.string().trim().min(10).max(800),
  puntuacion: z.coerce.number().int().min(1).max(5).default(5),
  curso: z.string().max(100).optional(),
  autor_alias: z.string().max(80).optional(),
  bot_trap: z.string().optional(),
});

const materialPayloadSchema = z.object({
  titulo: z.string().trim().min(2).max(120),
  tipo_archivo: z.string().trim().min(1).max(40).default("Examen"),
  url_archivo: z.string().trim().url().max(600),
  carrera_id: carreraSlugSchema.catch("computacion-cientifica"),
  ciclo: z.coerce.number().int().min(1).max(12).default(1),
  curso_id: z.string().trim().min(1).max(80),
  docente: z.string().max(100).optional(),
  autor_alias: z.string().max(80).optional(),
  bot_trap: z.string().optional(),
});

const tutoriaPayloadSchema = z.object({
  estudiante_nombre: z.string().trim().min(2).max(100),
  estudiante_correo: z
    .string()
    .trim()
    .max(100)
    .refine(
      (v) => STRICT_EMAIL_REGEX.test(v) && v.toLowerCase().endsWith("@unmsm.edu.pe"),
      {
        message: "El registro exige correo institucional oficial válido (@unmsm.edu.pe).",
      }
    ),
  codigo_estudiante: z
    .string()
    .trim()
    .regex(/^[0-9]{6,12}$/, "Código universitario inválido (6 a 12 dígitos)."),
  carrera_id: carreraSlugSchema.catch("computacion-cientifica"),
  ciclo: z.coerce.number().int().min(1).max(12).default(5),
  curso_id: z.string().max(60).optional(),
  curso_nombre: z.string().max(120).optional(),
  docente_id: z.string().max(60).optional(),
  docente_nombre: z.string().max(100).optional(),
  dia: z.enum(["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"]).catch("Lunes"),
  bloque_horario: z.string().max(50).optional(),
  modalidad: z
    .enum(["Virtual (Google Meet)", "Presencial (Cubículo FCM)"])
    .catch("Virtual (Google Meet)"),
  motivo_consulta: z.string().max(600).optional(),
  bot_trap: z.string().optional(),
});

const ticketPayloadSchema = z.object({
  nombre: z.string().trim().min(2).max(100),
  email: z
    .string()
    .trim()
    .max(100)
    .refine((v) => STRICT_EMAIL_REGEX.test(v), {
      message: "Correo electrónico inválido.",
    }),
  asunto: z.string().trim().min(3).max(150),
  mensaje: z.string().trim().min(5).max(1000),
  bot_trap: z.string().optional(),
});

function mergePreservingApproved<T extends { estado?: string }>(
  nuevoPendiente: T,
  existentes: T[]
): T[] {
  // Nunca descartar silenciosamente ítems ya aprobados salvo que superen el tope absoluto MAX_TOTAL_JSONB_ITEMS
  const aprobados = existentes.filter((x) => x?.estado === "aprobado").slice(0, MAX_TOTAL_JSONB_ITEMS);
  const cupoPendientes = Math.max(0, Math.min(MAX_PENDING_JSONB_ITEMS, MAX_TOTAL_JSONB_ITEMS - aprobados.length));
  const pendientes =
    cupoPendientes > 0
      ? [nuevoPendiente, ...existentes.filter((x) => x?.estado !== "aprobado")].slice(0, cupoPendientes)
      : [];
  return [...pendientes, ...aprobados];
}

export async function POST(req: NextRequest) {
  try {
    if (!isSameOriginRequest(req)) {
      return NextResponse.json(
        { ok: false, error: "Solicitud rechazada por política same-origin." },
        { status: 403 }
      );
    }

    const supabaseAdmin = getSupabaseAdminClient();
    if (!supabaseAdmin) {
      return NextResponse.json(
        { ok: false, error: "Servicio de base de datos no disponible." },
        { status: 503 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ ok: false, error: "Cuerpo de solicitud inválido." }, { status: 400 });
    }

    const { tipo, payload } = body;
    if (!tipo || !payload || typeof payload !== "object") {
      return NextResponse.json({ ok: false, error: "Tipo y datos requeridos." }, { status: 400 });
    }

    // 1. Detección silenciosa de Honeypot anti-bots
    if (payload.bot_trap && String(payload.bot_trap).trim() !== "") {
      return NextResponse.json({ ok: true, simulated: true });
    }

    // =========================================================================
    // CASO A: RESEÑA DE DOCENTE PÚBLICA (ESTADO OBLIGATORIO: "pendiente")
    // =========================================================================
    if (tipo === "resena") {
      const parsed = resenaPayloadSchema.safeParse(payload);
      if (!parsed.success) {
        return NextResponse.json(
          { ok: false, error: "Datos de reseña inválidos o comentario demasiado corto." },
          { status: 400 }
        );
      }

      const d = parsed.data;
      const comentario = cleanText(d.comentario, 800);
      if (comentario.length < 10) {
        return NextResponse.json(
          { ok: false, error: "El comentario debe contener al menos 10 caracteres explicativos." },
          { status: 400 }
        );
      }

      const nuevaResena: ResenaDocente = {
        id: `res-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        docente_id: cleanText(d.docente_id, 80),
        puntuacion: d.puntuacion as 1 | 2 | 3 | 4 | 5,
        comentario,
        curso: cleanText(d.curso, 100) || "Asignatura General",
        autor_alias: cleanText(d.autor_alias, 80) || "Estudiante Anónimo",
        fecha: new Date().toISOString().split("T")[0],
        estado: "pendiente",
      };

      const { data: configData } = await supabaseAdmin
        .from("portal_config")
        .select("resenas_docentes")
        .eq("id", 1)
        .maybeSingle();

      const resenasExistentes: ResenaDocente[] = Array.isArray(configData?.resenas_docentes)
        ? configData.resenas_docentes
        : [];
      const actualizadas = mergePreservingApproved(nuevaResena, resenasExistentes);

      const { error: writeErr } = await supabaseAdmin
        .from("portal_config")
        .upsert({ id: 1, resenas_docentes: actualizadas, updated_at: new Date().toISOString() });

      if (writeErr) {
        console.error("[PublicSubmit Resena Err]:", writeErr.message);
        return NextResponse.json({ ok: false, error: "No se pudo guardar la reseña." }, { status: 500 });
      }

      return NextResponse.json({
        ok: true,
        mensaje: "Reseña registrada con éxito. Se encuentra en moderación administrativa.",
        item: nuevaResena,
      });
    }

    // =========================================================================
    // CASO B: MATERIAL ACADÉMICO PARA EL REPOSITORIO (ESTADO: "pendiente")
    // =========================================================================
    if (tipo === "material") {
      const parsed = materialPayloadSchema.safeParse(payload);
      if (!parsed.success) {
        return NextResponse.json(
          { ok: false, error: "Datos de material inválidos. Verifica título, curso y URL." },
          { status: 400 }
        );
      }

      const d = parsed.data;
      const titulo = cleanText(d.titulo, 120);
      if (titulo.length < 2) {
        return NextResponse.json({ ok: false, error: "Título de material inválido." }, { status: 400 });
      }

      const safeUrl = parseSafePublicResourceUrl(d.url_archivo);
      if (!safeUrl) {
        return NextResponse.json(
          { ok: false, error: "Por seguridad institucional, el enlace debe ser https:// público y sin archivos ejecutables." },
          { status: 400 }
        );
      }

      const nuevoMaterial: MaterialRepositorio = {
        id: `mat-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        titulo,
        tipo_archivo: normalizeTipoArchivo(d.tipo_archivo),
        url_archivo: safeUrl,
        carrera_id: d.carrera_id,
        ciclo: d.ciclo,
        curso_id: cleanText(d.curso_id, 80),
        docente: cleanText(d.docente, 100) || "Cátedra Universitaria",
        autor_alias: cleanText(d.autor_alias, 80) || "Estudiante Anónimo",
        fecha_subida: new Date().toISOString().split("T")[0],
        estado: "pendiente",
      };

      const { data: configData } = await supabaseAdmin
        .from("portal_config")
        .select("materiales_data")
        .eq("id", 1)
        .maybeSingle();

      const materialesExistentes: MaterialRepositorio[] = Array.isArray(configData?.materiales_data)
        ? configData.materiales_data
        : [];
      const actualizados = mergePreservingApproved(nuevoMaterial, materialesExistentes);

      const { error: writeErr } = await supabaseAdmin
        .from("portal_config")
        .upsert({ id: 1, materiales_data: actualizados, updated_at: new Date().toISOString() });

      if (writeErr) {
        console.error("[PublicSubmit Material Err]:", writeErr.message);
        return NextResponse.json({ ok: false, error: "No se pudo registrar el material." }, { status: 500 });
      }

      return NextResponse.json({
        ok: true,
        mensaje: "Material enviado exitosamente a la cola de moderación del Repositorio.",
        item: nuevoMaterial,
      });
    }

    // =========================================================================
    // CASO C: SOLICITUD DE TUTORÍA ACADÉMICA (VERIFICA GATE EN SERVIDOR + TABLA PRIVADA)
    // =========================================================================
    if (tipo === "tutoria") {
      // Verificar en servidor si el acceso público a tutorías está habilitado (o si es admin simulador)
      const isAdminSession = await verifyAdminTokenAsync(req.cookies.get(ADMIN_COOKIE_NAME)?.value);
      const { data: gateRow } = await supabaseAdmin
        .from("portal_config")
        .select("accesibilidad_data, storage_data")
        .eq("id", 1)
        .maybeSingle();

      const storageList = Array.isArray(gateRow?.storage_data) ? gateRow.storage_data : [];
      const metaAcc = storageList.find(
        (x: { id?: string; accesibilidad_config?: { tutorias_ia_config?: { acceso_publico_habilitado?: boolean } } }) =>
          x?.id === "__fcm_accesibilidad_config__"
      );
      const accesoHabilitado = Boolean(
        (gateRow?.accesibilidad_data as { tutorias_ia_config?: { acceso_publico_habilitado?: boolean } } | null)
          ?.tutorias_ia_config?.acceso_publico_habilitado ??
          metaAcc?.accesibilidad_config?.tutorias_ia_config?.acceso_publico_habilitado ??
          false
      );

      if (!accesoHabilitado && !isAdminSession) {
        return NextResponse.json(
          {
            ok: false,
            error: "El registro público de Tutorías IA se encuentra deshabilitado temporalmente.",
          },
          { status: 403 }
        );
      }

      const parsed = tutoriaPayloadSchema.safeParse(payload);
      if (!parsed.success) {
        return NextResponse.json(
          {
            ok: false,
            error:
              parsed.error.issues[0]?.message ||
              "Datos de solicitud inválidos. Verifica nombre, código y correo @unmsm.edu.pe.",
          },
          { status: 400 }
        );
      }

      const d = parsed.data;
      const nombreLimpio = stripHeaderCRLF(cleanText(d.estudiante_nombre, 100), 100);
      if (nombreLimpio.length < 2) {
        return NextResponse.json({ ok: false, error: "Nombre de estudiante inválido." }, { status: 400 });
      }

      // puntaje_match_ia se establece de forma determinista en servidor (no confiar en puntaje enviado por cliente)
      const nuevaSolicitud: SolicitudTutoria = {
        id: `tut-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        estudiante_nombre: nombreLimpio,
        estudiante_correo: stripHeaderCRLF(d.estudiante_correo.toLowerCase(), 100),
        codigo_estudiante: cleanText(d.codigo_estudiante, 12),
        carrera_id: d.carrera_id,
        ciclo: d.ciclo,
        curso_id: cleanText(d.curso_id, 60) || "fcm-gen",
        curso_nombre: stripHeaderCRLF(cleanText(d.curso_nombre, 120), 120) || "Asignatura General",
        docente_id: cleanText(d.docente_id, 60),
        docente_nombre: cleanText(d.docente_nombre, 100),
        dia: d.dia,
        bloque_horario: cleanText(d.bloque_horario, 50) || "10:00 - 12:00",
        modalidad: d.modalidad,
        motivo_consulta: cleanText(d.motivo_consulta, 600) || "Consulta académica",
        estado: "pendiente",
        fecha_solicitud: new Date().toISOString().split("T")[0],
        puntaje_match_ia: 90,
      };

      const { error: relErr } = await supabaseAdmin
        .from("fcm_solicitudes_tutoria")
        .insert(nuevaSolicitud);

      if (relErr) {
        if (!isMissingTableError(relErr)) {
          console.error("[PublicSubmit Tutoria Relational Err]:", relErr.message);
          return NextResponse.json(
            { ok: false, error: "No se pudo registrar la solicitud de tutoría en este momento." },
            { status: 503 }
          );
        }
        return NextResponse.json(
          {
            ok: false,
            error: "La tabla privada de tutorías aún no está migrada en base de datos.",
          },
          { status: 503 }
        );
      }

      const mailRes = await enviarNotificacionTutoriaEmail(nuevaSolicitud).catch((e) => {
        console.warn("[Tutoria Email Dispatch Err]:", e);
        return { ok: false };
      });
      if (!mailRes.ok) {
        console.warn("[PublicSubmit Tutoria] Notificación por correo no entregada.");
      }

      return NextResponse.json({
        ok: true,
        mensaje: "Solicitud de tutoría agendada con éxito.",
        item: nuevaSolicitud,
      });
    }

    // =========================================================================
    // CASO D: TICKET DE SOPORTE (TABLA PRIVADA OBLIGATORIA — SIN VOLCAR PII A portal_config)
    // =========================================================================
    if (tipo === "ticket") {
      const parsed = ticketPayloadSchema.safeParse(payload);
      if (!parsed.success) {
        return NextResponse.json(
          {
            ok: false,
            error: parsed.error.issues[0]?.message || "Todos los campos son obligatorios y válidos.",
          },
          { status: 400 }
        );
      }

      const d = parsed.data;
      const nombreLimpio = stripHeaderCRLF(cleanText(d.nombre, 100), 100);
      const asuntoLimpio = stripHeaderCRLF(cleanText(d.asunto, 150), 150);
      const mensajeLimpio = cleanText(d.mensaje, 1000);
      if (nombreLimpio.length < 2 || asuntoLimpio.length < 3 || mensajeLimpio.length < 5) {
        return NextResponse.json(
          { ok: false, error: "Los campos de texto contienen formato inválido o vacío." },
          { status: 400 }
        );
      }

      const nuevoTicket: TicketSoporte = {
        id: `tck-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        nombre: nombreLimpio,
        email: stripHeaderCRLF(d.email.toLowerCase(), 100),
        asunto: asuntoLimpio,
        mensaje: mensajeLimpio,
        fecha: new Date().toISOString().slice(0, 16).replace("T", " "),
        estado_atencion: "pendiente",
      };

      const { error: relErr } = await supabaseAdmin
        .from("fcm_tickets_soporte")
        .insert(nuevoTicket);

      if (relErr) {
        console.error("[PublicSubmit Ticket Relational Err]:", relErr.message);
        return NextResponse.json(
          {
            ok: false,
            error: isMissingTableError(relErr)
              ? "La tabla privada de tickets aún no está migrada en base de datos."
              : "No se pudo registrar el ticket de atención en este momento.",
          },
          { status: 503 }
        );
      }

      const mailRes = await enviarNotificacionTicketEmail(nuevoTicket).catch((e) => {
        console.warn("[Ticket Email Dispatch Err]:", e);
        return { ok: false };
      });
      if (!mailRes.ok) {
        console.warn("[PublicSubmit Ticket] Notificación por correo no entregada.");
      }

      return NextResponse.json({
        ok: true,
        mensaje: "Ticket de atención registrado con éxito.",
        item: nuevoTicket,
      });
    }

    return NextResponse.json({ ok: false, error: "Tipo de envío no reconocido." }, { status: 400 });
  } catch (err) {
    console.error("[PublicSubmit Exception]:", err);
    return NextResponse.json(
      { ok: false, error: "Error interno del servidor." },
      { status: 500 }
    );
  }
}
