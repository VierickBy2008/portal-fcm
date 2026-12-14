import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import type {
  ResenaDocente,
  MaterialRepositorio,
  TicketSoporte,
  SolicitudTutoria,
} from "@/app/types/portal";
import {
  enviarNotificacionTicketEmail,
  enviarNotificacionTutoriaEmail,
} from "@/app/utils/emailService";
import {
  getSupabaseAdminClient,
  stripHeaderCRLF,
} from "@/app/utils/serverSecurity";

// Límite defensivo máximo de elementos en fallback JSONB para evitar DoS por crecimiento infinito
const MAX_JSONB_ITEMS = 300;

function cleanText(str: unknown, maxLen = 500): string {
  if (typeof str !== "string") return "";
  return str.replace(/<[^>]*>?/gm, "").trim().slice(0, maxLen);
}

function esUrlHttpsSegura(urlStr: string): boolean {
  try {
    const parsed = new URL(urlStr);
    if (parsed.protocol !== "https:") return false;
    const extensionesPeligrosas = /\.(exe|bat|cmd|sh|vbs|msi|scr|ps1|jar|apk|svg|html|htm)$/i;
    if (extensionesPeligrosas.test(parsed.pathname)) return false;
    return true;
  } catch {
    return false;
  }
}

const carreraIdEnum = z.enum([
  "computacion-cientifica",
  "matematica",
  "estadistica",
  "investigacion-operativa",
]);

const resenaPayloadSchema = z.object({
  docente_id: z.string().min(1).max(80),
  comentario: z.string().min(10).max(800),
  puntuacion: z.coerce.number().int().min(1).max(5).default(5),
  curso: z.string().max(100).optional(),
  autor_alias: z.string().max(80).optional(),
  bot_trap: z.string().optional(),
});

const materialPayloadSchema = z.object({
  titulo: z.string().min(2).max(120),
  tipo_archivo: z
    .enum(["Examen", "Sílabo", "Guía", "Apuntes", "Libro", "Práctica", "PPT", "Otro"])
    .catch("Examen"),
  url_archivo: z.string().url().max(600),
  carrera_id: carreraIdEnum.catch("computacion-cientifica"),
  ciclo: z.coerce.number().int().min(1).max(10).default(1),
  curso_id: z.string().min(1).max(60),
  docente: z.string().max(100).optional(),
  autor_alias: z.string().max(80).optional(),
  bot_trap: z.string().optional(),
});

const tutoriaPayloadSchema = z.object({
  estudiante_nombre: z.string().min(2).max(100),
  estudiante_correo: z
    .string()
    .email()
    .max(100)
    .refine((v) => v.toLowerCase().endsWith("@unmsm.edu.pe"), {
      message: "El registro exige correo institucional oficial (@unmsm.edu.pe).",
    }),
  codigo_estudiante: z
    .string()
    .regex(/^[0-9]{6,12}$/, "Código universitario inválido (6 a 12 dígitos)."),
  carrera_id: carreraIdEnum.catch("computacion-cientifica"),
  ciclo: z.coerce.number().int().min(1).max(10).default(5),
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
  puntaje_match_ia: z.coerce.number().min(0).max(100).default(90),
  bot_trap: z.string().optional(),
});

const ticketPayloadSchema = z.object({
  nombre: z.string().min(2).max(100),
  email: z.string().email("Correo electrónico inválido.").max(100),
  asunto: z.string().min(3).max(150),
  mensaje: z.string().min(5).max(1000),
  bot_trap: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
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
        autor_alias: cleanText(d.autor_alias, 80) || "Estudiante Anónimo FCM",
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
      const actualizadas = [nuevaResena, ...resenasExistentes].slice(0, MAX_JSONB_ITEMS);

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
      const urlArchivo = d.url_archivo.trim();
      if (!esUrlHttpsSegura(urlArchivo)) {
        return NextResponse.json(
          { ok: false, error: "Por seguridad institucional, el enlace debe ser https:// y sin ejecutables." },
          { status: 400 }
        );
      }

      const nuevoMaterial: MaterialRepositorio = {
        id: `mat-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        titulo: cleanText(d.titulo, 120),
        tipo_archivo: d.tipo_archivo as MaterialRepositorio["tipo_archivo"],
        url_archivo: urlArchivo,
        carrera_id: d.carrera_id,
        ciclo: d.ciclo,
        curso_id: cleanText(d.curso_id, 60),
        docente: cleanText(d.docente, 100) || "Cátedra FCM",
        autor_alias: cleanText(d.autor_alias, 80) || "Estudiante Anónimo FCM",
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
      const actualizados = [nuevoMaterial, ...materialesExistentes].slice(0, MAX_JSONB_ITEMS);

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
    // CASO C: SOLICITUD DE TUTORÍA ACADÉMICA (ESCRITURA ATÓMICA EN TABLA PRIVADA)
    // =========================================================================
    if (tipo === "tutoria") {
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
      const nuevaSolicitud: SolicitudTutoria = {
        id: `tut-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        estudiante_nombre: stripHeaderCRLF(cleanText(d.estudiante_nombre, 100), 100),
        estudiante_correo: stripHeaderCRLF(d.estudiante_correo.toLowerCase(), 100),
        codigo_estudiante: cleanText(d.codigo_estudiante, 12),
        carrera_id: d.carrera_id,
        ciclo: d.ciclo,
        curso_id: cleanText(d.curso_id, 60) || "fcm-gen",
        curso_nombre: stripHeaderCRLF(cleanText(d.curso_nombre, 120), 120) || "Asignatura FCM",
        docente_id: cleanText(d.docente_id, 60),
        docente_nombre: cleanText(d.docente_nombre, 100),
        dia: d.dia,
        bloque_horario: cleanText(d.bloque_horario, 50) || "10:00 - 12:00",
        modalidad: d.modalidad,
        motivo_consulta: cleanText(d.motivo_consulta, 600) || "Consulta académica",
        estado: "pendiente",
        fecha_solicitud: new Date().toISOString().split("T")[0],
        puntaje_match_ia: Math.round(d.puntaje_match_ia),
      };

      // 1. Priorizar inserción atómica en tabla privada (RLS revocado a anon)
      const { error: relErr } = await supabaseAdmin
        .from("fcm_solicitudes_tutoria")
        .insert(nuevaSolicitud);

      if (relErr) {
        // 2. Fallback acotado en portal_config si aún no se ejecutó el SQL de tablas privadas
        const { data: configData } = await supabaseAdmin
          .from("portal_config")
          .select("accesibilidad_data, storage_data")
          .eq("id", 1)
          .maybeSingle();

        const accData =
          configData?.accesibilidad_data && typeof configData.accesibilidad_data === "object"
            ? (configData.accesibilidad_data as Record<string, unknown>)
            : {};

        const tutConfig =
          accData.tutorias_ia_config && typeof accData.tutorias_ia_config === "object"
            ? (accData.tutorias_ia_config as { solicitudes?: SolicitudTutoria[]; [k: string]: unknown })
            : {};

        const existentes = Array.isArray(tutConfig.solicitudes) ? tutConfig.solicitudes : [];
        const nuevasSolicitudes = [nuevaSolicitud, ...existentes].slice(0, MAX_JSONB_ITEMS);

        const accDataActualizado = {
          ...accData,
          tutorias_ia_config: { ...tutConfig, solicitudes: nuevasSolicitudes },
        };

        const { error: writeErr } = await supabaseAdmin
          .from("portal_config")
          .upsert({ id: 1, accesibilidad_data: accDataActualizado, updated_at: new Date().toISOString() });

        if (writeErr) {
          console.error("[PublicSubmit Tutoria Err]:", writeErr.message);
          return NextResponse.json(
            { ok: false, error: "No se pudo registrar la solicitud de tutoría." },
            { status: 500 }
          );
        }
      }

      void enviarNotificacionTutoriaEmail(nuevaSolicitud).catch((e) =>
        console.warn("[Tutoria Email Dispatch Err]:", e)
      );

      return NextResponse.json({
        ok: true,
        mensaje: "Solicitud de tutoría agendada con éxito.",
        item: nuevaSolicitud,
      });
    }

    // =========================================================================
    // CASO D: TICKET DE SOPORTE (ESCRITURA ATÓMICA EN TABLA PRIVADA)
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
      const nuevoTicket: TicketSoporte = {
        id: `tck-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        nombre: stripHeaderCRLF(cleanText(d.nombre, 100), 100),
        email: stripHeaderCRLF(d.email.toLowerCase(), 100),
        asunto: stripHeaderCRLF(cleanText(d.asunto, 150), 150),
        mensaje: cleanText(d.mensaje, 1000),
        fecha: new Date().toISOString().slice(0, 16).replace("T", " "),
        estado_atencion: "pendiente",
      };

      // 1. Priorizar inserción atómica en tabla privada fcm_tickets_soporte (RLS revocado a anon)
      const { error: relErr } = await supabaseAdmin
        .from("fcm_tickets_soporte")
        .insert(nuevoTicket);

      if (relErr) {
        // 2. Fallback acotado si aún no se migró la tabla privada
        const { data: configData } = await supabaseAdmin
          .from("portal_config")
          .select("tickets_data, storage_data")
          .eq("id", 1)
          .maybeSingle();

        let ticketsExistentes: TicketSoporte[] = [];
        if (Array.isArray(configData?.tickets_data) && configData.tickets_data.length > 0) {
          ticketsExistentes = configData.tickets_data;
        } else if (Array.isArray(configData?.storage_data)) {
          const metaTck = configData.storage_data.find(
            (x: { id?: string; tickets?: TicketSoporte[] }) => x?.id === "__fcm_tickets_config__"
          );
          if (metaTck && Array.isArray(metaTck.tickets)) {
            ticketsExistentes = metaTck.tickets;
          }
        }

        const actualizados = [nuevoTicket, ...ticketsExistentes].slice(0, MAX_JSONB_ITEMS);
        const { error: writeErr } = await supabaseAdmin
          .from("portal_config")
          .upsert({ id: 1, tickets_data: actualizados, updated_at: new Date().toISOString() });

        if (writeErr) {
          const listaStorage = Array.isArray(configData?.storage_data)
            ? [...configData.storage_data]
            : [];
          const idx = listaStorage.findIndex(
            (x: { id?: string }) => x && x.id === "__fcm_tickets_config__"
          );
          const metaItem = { id: "__fcm_tickets_config__", tickets: actualizados };
          if (idx >= 0) listaStorage[idx] = metaItem;
          else listaStorage.push(metaItem);

          const { error: storageErr } = await supabaseAdmin
            .from("portal_config")
            .upsert({ id: 1, storage_data: listaStorage, updated_at: new Date().toISOString() });

          if (storageErr) {
            console.error("[PublicSubmit Ticket Err]:", storageErr.message);
            return NextResponse.json(
              { ok: false, error: "No se pudo registrar el ticket de atención." },
              { status: 500 }
            );
          }
        }
      }

      void enviarNotificacionTicketEmail(nuevoTicket).catch((e) =>
        console.warn("[Ticket Email Dispatch Err]:", e)
      );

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
