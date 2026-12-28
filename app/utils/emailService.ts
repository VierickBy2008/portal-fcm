import nodemailer from "nodemailer";
import type { TicketSoporte, SolicitudTutoria } from "@/app/types/portal";
import { escapeHtml, stripHeaderCRLF } from "./serverSecurity";

interface SendEmailResult {
  ok: boolean;
  provider?: "resend" | "smtp" | "simulated";
  error?: string;
}

const DEFAULT_DESTINATARIO =
  process.env.ADMIN_NOTIFICATION_EMAIL || "decanato.matematicas@unmsm.edu.pe";

function generarHtmlTicket(ticket: TicketSoporte, urlAdmin: string): string {
  const safeAsunto = escapeHtml(ticket.asunto);
  const safeNombre = escapeHtml(ticket.nombre || "Anónimo");
  const safeEmail = escapeHtml(ticket.email);
  const safeFecha = escapeHtml(ticket.fecha || "Reciente");
  const safeMensaje = escapeHtml(ticket.mensaje);
  const safeUrlAdmin = escapeHtml(urlAdmin);
  const safeMailtoHref = `mailto:${encodeURIComponent(stripHeaderCRLF(ticket.email, 120))}`;
  const safeReplyHref = `${safeMailtoHref}?subject=${encodeURIComponent(
    `Re: [MATHUB] ${stripHeaderCRLF(ticket.asunto, 120)}`
  )}`;

  return `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Nuevo Ticket - MATHUB</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f1f5f9; padding: 30px 15px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" style="max-width: 600px; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06); border: 1px solid #e2e8f0;">
          <tr>
            <td style="background: linear-gradient(135deg, #002855 0%, #001733 100%); padding: 28px 30px; text-align: center; border-bottom: 4px solid #8B1515;">
              <h1 style="margin: 0; color: #ffffff; font-size: 20px; font-weight: 800; letter-spacing: -0.5px;">
                Mesa de Ayuda y Atención Estudiantil
              </h1>
              <p style="margin: 6px 0 0 0; color: #94a3b8; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px;">
                MATHUB • Portal Universitario
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding: 30px;">
              <div style="background-color: #fef2f2; border-left: 4px solid #8B1515; padding: 12px 16px; border-radius: 6px; margin-bottom: 22px;">
                <span style="color: #8B1515; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px;">
                  Nuevo mensaje recibido desde el Portal Web
                </span>
              </div>
              <h2 style="margin: 0 0 16px 0; color: #002855; font-size: 17px; font-weight: 800; line-height: 1.4;">
                ${safeAsunto}
              </h2>
              <table role="presentation" width="100%" style="margin-bottom: 22px; font-size: 13px; color: #475569;">
                <tr>
                  <td style="padding: 6px 0; font-weight: bold; width: 140px; color: #64748b;">Estudiante:</td>
                  <td style="padding: 6px 0; color: #0f172a; font-weight: 600;">${safeNombre}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; font-weight: bold; color: #64748b;">Correo:</td>
                  <td style="padding: 6px 0;">
                    <a href="${safeMailtoHref}" style="color: #2563eb; text-decoration: none; font-weight: 600;">${safeEmail}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; font-weight: bold; color: #64748b;">Fecha y Hora:</td>
                  <td style="padding: 6px 0; color: #0f172a;">${safeFecha}</td>
                </tr>
              </table>
              <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px; margin-bottom: 26px;">
                <p style="margin: 0 0 6px 0; font-size: 11px; font-weight: 800; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px;">
                  Mensaje del Estudiante:
                </p>
                <p style="margin: 0; color: #1e293b; font-size: 13px; line-height: 1.6; white-space: pre-wrap;">
                  ${safeMensaje}
                </p>
              </div>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="center" style="padding-bottom: 10px;">
                    <a href="${safeUrlAdmin}" target="_blank" rel="noopener noreferrer" style="display: inline-block; background-color: #002855; color: #ffffff; font-size: 13px; font-weight: bold; text-decoration: none; padding: 12px 24px; border-radius: 10px;">
                      Gestionar en el Panel /admin
                    </a>
                  </td>
                </tr>
                <tr>
                  <td align="center">
                    <a href="${safeReplyHref}" style="display: inline-block; color: #002855; font-size: 12px; font-weight: 600; text-decoration: underline;">
                      Responder directamente al estudiante (${safeEmail})
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background-color: #f8fafc; padding: 20px 30px; text-align: center; border-top: 1px solid #e2e8f0; font-size: 11px; color: #94a3b8;">
              Sistema de Notificaciones Oficiales • MATHUB<br>
              Lima, Perú.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

function generarHtmlTutoria(tut: SolicitudTutoria, urlAdmin: string): string {
  const safeCorreoHref = `mailto:${encodeURIComponent(stripHeaderCRLF(tut.estudiante_correo, 120))}`;
  return `
<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"><title>Nueva Solicitud de Tutoría IA</title></head>
<body style="margin:0;padding:20px;background:#f8fafc;font-family:sans-serif;">
  <div style="max-width:560px;margin:auto;background:#fff;border-radius:14px;padding:26px;border:1px solid #e2e8f0;box-shadow:0 2px 10px rgba(0,0,0,0.04);">
    <div style="background:#002855;color:#fff;padding:14px 18px;border-radius:10px;text-align:center;">
      <h2 style="margin:0;font-size:16px;">Nueva Reserva de Tutoría Académica</h2>
    </div>
    <div style="margin-top:20px;font-size:13px;color:#334155;line-height:1.6;">
      <p><strong>Estudiante:</strong> ${escapeHtml(tut.estudiante_nombre)} (${escapeHtml(tut.codigo_estudiante)})</p>
      <p><strong>Correo:</strong> <a href="${safeCorreoHref}">${escapeHtml(tut.estudiante_correo)}</a></p>
      <p><strong>Curso:</strong> ${escapeHtml(tut.curso_nombre)}</p>
      <p><strong>Docente Asignado:</strong> ${escapeHtml(tut.docente_nombre)}</p>
      <p><strong>Horario:</strong> ${escapeHtml(tut.dia)} ${escapeHtml(tut.bloque_horario)} (${escapeHtml(tut.modalidad)})</p>
      <p><strong>Motivo / Consulta:</strong> ${escapeHtml(tut.motivo_consulta)}</p>
    </div>
    <div style="margin-top:24px;text-align:center;">
      <a href="${escapeHtml(urlAdmin)}" style="background:#002855;color:#fff;padding:10px 20px;border-radius:8px;text-decoration:none;font-size:12px;font-weight:bold;">
        Revisar en Panel Administrativo
      </a>
    </div>
  </div>
</body>
</html>
  `.trim();
}

const SIMPLE_EMAIL_REGEX = /^[^\s@<>(),;:"']+@[^\s@<>(),;:"']+\.[^\s@<>(),;:"']{2,}$/;

function getSafeSiteBaseUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || "https://portal-fcm.vercel.app").trim();
  try {
    const parsed = new URL(raw);
    if (
      parsed.protocol === "https:" ||
      (process.env.NODE_ENV !== "production" &&
        (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1"))
    ) {
      return parsed.origin;
    }
  } catch {
    // Usar origen oficial seguro por defecto
  }
  return "https://portal-fcm.vercel.app";
}

async function dispatchConfiguredEmail(params: {
  destinatario: string;
  replyTo: string;
  subject: string;
  html: string;
  resendFromFallback: string;
  smtpFromFallback: string;
  logPrefix: string;
}): Promise<SendEmailResult> {
  const resendApiKey = (process.env.RESEND_API_KEY || "").trim();
  const smtpUser = (process.env.SMTP_USER || "").trim();
  const smtpPass = (process.env.SMTP_PASS || "").trim();
  const cleanReplyTo = SIMPLE_EMAIL_REGEX.test(params.replyTo) ? params.replyTo : undefined;
  let attemptedProvider: "resend" | "smtp" | undefined;
  let lastError: string | undefined;

  if (resendApiKey) {
    attemptedProvider = "resend";
    try {
      const fromEmail = stripHeaderCRLF(
        process.env.RESEND_FROM_EMAIL || params.resendFromFallback,
        160
      );
      const resp = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [params.destinatario],
          ...(cleanReplyTo ? { reply_to: cleanReplyTo } : {}),
          subject: params.subject,
          html: params.html,
        }),
        signal: AbortSignal.timeout(8000),
      });

      if (resp.ok) {
        return { ok: true, provider: "resend" };
      }
      lastError = `Resend HTTP ${resp.status}`;
      console.warn(`[${params.logPrefix} Resend Error]: status`, resp.status);
    } catch (err) {
      lastError = "Resend fetch exception";
      console.warn(`[${params.logPrefix} Resend Exception]:`, err);
    }
  }

  if (smtpUser && smtpPass) {
    attemptedProvider = "smtp";
    try {
      const smtpPort = Number(process.env.SMTP_PORT) || 465;
      const smtpSecure = (process.env.SMTP_SECURE || (smtpPort === 465 ? "true" : "false")) === "true";
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: smtpPort,
        secure: smtpSecure,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"${stripHeaderCRLF(process.env.SMTP_FROM_NAME || params.smtpFromFallback, 80)}" <${smtpUser}>`,
        to: params.destinatario,
        ...(cleanReplyTo ? { replyTo: cleanReplyTo } : {}),
        subject: params.subject,
        html: params.html,
      });

      return { ok: true, provider: "smtp" };
    } catch (err) {
      lastError = "SMTP delivery error";
      console.warn(`[${params.logPrefix} SMTP Error]:`, err);
    }
  }

  // Si hubo al menos un proveedor configurado y falló, NO simular éxito falso
  if (attemptedProvider) {
    return {
      ok: false,
      provider: attemptedProvider,
      error: lastError || "Error enviando correo",
    };
  }

  console.log(`[${params.logPrefix} Simulado]: Sin proveedor de correo configurado.`);
  return {
    ok: true,
    provider: "simulated",
  };
}

export async function enviarNotificacionTicketEmail(
  ticket: TicketSoporte,
  destinatarioOverride?: string
): Promise<SendEmailResult> {
  const destinatario = stripHeaderCRLF(destinatarioOverride || DEFAULT_DESTINATARIO, 120);
  const safeReplyTo = stripHeaderCRLF(ticket.email, 120);
  const baseUrl = getSafeSiteBaseUrl();
  const urlAdmin = `${baseUrl}/admin`;
  const subject = stripHeaderCRLF(`[MATHUB] Nueva consulta de soporte: ${ticket.asunto}`, 180);
  const html = generarHtmlTicket(ticket, urlAdmin);

  return dispatchConfiguredEmail({
    destinatario,
    replyTo: safeReplyTo,
    subject,
    html,
    resendFromFallback: "MATHUB Soporte <onboarding@resend.dev>",
    smtpFromFallback: "Mesa de Ayuda MATHUB",
    logPrefix: "EmailService Ticket",
  });
}

export async function enviarNotificacionTutoriaEmail(
  tutoria: SolicitudTutoria,
  destinatarioOverride?: string
): Promise<SendEmailResult> {
  const destinatario = stripHeaderCRLF(destinatarioOverride || DEFAULT_DESTINATARIO, 120);
  const safeReplyTo = stripHeaderCRLF(tutoria.estudiante_correo, 120);
  const baseUrl = getSafeSiteBaseUrl();
  const urlAdmin = `${baseUrl}/admin`;
  const subject = stripHeaderCRLF(
    `[Tutorías IA MATHUB] Reserva de tutoría: ${tutoria.curso_nombre} - ${tutoria.estudiante_nombre}`,
    180
  );
  const html = generarHtmlTutoria(tutoria, urlAdmin);

  return dispatchConfiguredEmail({
    destinatario,
    replyTo: safeReplyTo,
    subject,
    html,
    resendFromFallback: "MATHUB Tutorías <onboarding@resend.dev>",
    smtpFromFallback: "Tutorías IA MATHUB",
    logPrefix: "EmailService Tutoria",
  });
}
