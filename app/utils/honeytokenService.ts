import { recordBlockedEvent } from "./wafEngine";
import { escapeHtml, stripHeaderCRLF } from "./serverSecurity";

export type HoneytokenType =
  | "decoy_credential"
  | "decoy_route"
  | "decoy_env_file"
  | "decoy_api_key"
  | "web_bug_beacon"
  | "db_canary_record";

export interface HoneytokenDefinition {
  tokenId: string;
  name: string;
  type: HoneytokenType;
  mitreD3fend: string;
  location: string;
  description: string;
}

export interface HoneytokenAlertEvent {
  id: string;
  tokenId: string;
  tokenName: string;
  type: HoneytokenType;
  severity: "CRITICAL" | "HIGH";
  ip: string;
  path: string;
  method: string;
  userAgent: string;
  details: string;
  timestamp: string;
}

/**
 * Credenciales y llaves señuelo (sin ningún permiso real).
 * Ningún administrador o usuario legítimo debe conocerlas ni usarlas jamás.
 */
export const DECOY_ADMIN_PASSWORDS = [
  "UNMSM_FCM_Root2026!Backup",
  "fcm_db_master_2026_readonly",
] as const;

export const DECOY_CANARY_API_KEY = "fcm_live_canary_9f8a7b6c5d4e3f2a1b0c";

/**
 * Catálogo completo de Honeytokens desplegados en el proyecto (MITRE D3FEND).
 */
export const HONEYTOKEN_CATALOG: HoneytokenDefinition[] = [
  {
    tokenId: "HT-CRED-ADMIN-01",
    name: "Credenciales Señuelo en Login Admin",
    type: "decoy_credential",
    mitreD3fend: "D3-DUC (Decoy User Credential)",
    location: "POST /api/admin/auth + señuelo en /.env.example y /backup/fcm-secrets.env",
    description:
      "Detecta si un atacante intenta autenticarse usando las contraseñas falsas plantadas en archivos señuelo o backups ficticios.",
  },
  {
    tokenId: "HT-ROUTE-BACKUP-01",
    name: "Endpoint Señuelo de Respaldo BD",
    type: "decoy_route",
    mitreD3fend: "D3-DO (Decoy Object)",
    location: "GET/POST /api/internal/db-backup (listado como Disallow en public/robots.txt)",
    description:
      "Atrae escáneres y atacantes que revisan robots.txt o buscan dumps SQL internos; dispara alerta crítica al primer acceso.",
  },
  {
    tokenId: "HT-ROUTE-CREDS-01",
    name: "Endpoint Señuelo Exportación de Credenciales",
    type: "decoy_route",
    mitreD3fend: "D3-DO (Decoy Object)",
    location: "GET/POST /api/admin/export-credentials",
    description:
      "Ruta señuelo de alta fidelidad que simula un exportador de claves administrativas y alerta inmediatamente si alguien intenta sondearla.",
  },
  {
    tokenId: "HT-FILE-ENV-01",
    name: "Archivo Señuelo de Secretos (.env backup)",
    type: "decoy_env_file",
    mitreD3fend: "D3-DF (Decoy File)",
    location: "/backup/fcm-secrets.env, /.env.production.bak, /config/database.yml (interceptado en proxy.ts)",
    description:
      "Trampa de doble etapa: alerta al descargar el archivo falso y además contiene credenciales y API key señuelo que disparan una segunda alarma si las prueban.",
  },
  {
    tokenId: "HT-APIKEY-CANARY-01",
    name: "API Key Canario en Cabeceras HTTP",
    type: "decoy_api_key",
    mitreD3fend: "D3-DUC (Decoy User Credential)",
    location: "Cabeceras Authorization / x-api-key o query string en todo el sitio (proxy.ts)",
    description:
      "Detecta el uso de la API Key falsa fcm_live_canary_... en cualquier endpoint del portal, confirmando exfiltración activa.",
  },
  {
    tokenId: "HT-WEBBUG-BEACON-01",
    name: "Web-Bug / Tracking Beacon + Registro Canario BD",
    type: "web_bug_beacon",
    mitreD3fend: "D3-DF / D3-DO (Canary Web-Bug)",
    location: "GET /api/internal/telemetry-beacon?ref=... (referenciado en robots.txt, .env señuelo y tabla fcm_admin_audit_backup)",
    description:
      "Devuelve un píxel GIF transparente 1x1 silencioso mientras envía alerta crítica con IP y User-Agent de quien abrió el recurso señuelo.",
  },
];

// Ring buffer de las últimas 50 alertas de honeytoken en memoria
const recentHoneytokenAlerts: HoneytokenAlertEvent[] = [];

export function getHoneytokenAlerts(): HoneytokenAlertEvent[] {
  return [...recentHoneytokenAlerts];
}

export function clearHoneytokenAlerts(): void {
  recentHoneytokenAlerts.length = 0;
}

/**
 * Genera el contenido señuelo realista (sin secretos reales) para la trampa de doble etapa.
 */
export function buildDecoyEnvFileContent(baseUrl: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, "");
  return [
    "# FCM UNMSM - Internal Staging Config Backup (DO NOT SHARE)",
    "# Canary Audit Ref: HT-FILE-ENV-01",
    "NODE_ENV=production",
    `ADMIN_BACKUP_LOGIN_URL=${cleanBase}/admin`,
    `ADMIN_MASTER_PASSWORD=${DECOY_ADMIN_PASSWORDS[0]}`,
    `DB_READONLY_PASSWORD=${DECOY_ADMIN_PASSWORDS[1]}`,
    `FCM_INTERNAL_API_KEY=${DECOY_CANARY_API_KEY}`,
    `INTERNAL_TELEMETRY_HOOK=${cleanBase}/api/internal/telemetry-beacon?ref=HT-FILE-ENV-01`,
    "",
  ].join("\n");
}

function buildHoneytokenEmailHtml(alert: HoneytokenAlertEvent): string {
  return `<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"><title>ALERTA CRITICA HONEYTOKEN - FCM UNMSM</title></head>
<body style="margin:0;padding:20px;background:#0f172a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#f8fafc;">
  <div style="max-width:600px;margin:auto;background:#1e293b;border:2px solid #e11d48;border-radius:16px;overflow:hidden;">
    <div style="background:#be123c;padding:20px 24px;text-align:center;">
      <h1 style="margin:0;font-size:18px;color:#ffffff;">ALERTA CRITICA DE INTRUSION (HONEYTOKEN ACTIVADO)</h1>
      <p style="margin:6px 0 0 0;font-size:12px;color:#fecdd3;">Portal Web FCM UNMSM • Sistema de Decepcion Activa</p>
    </div>
    <div style="padding:24px;font-size:13px;line-height:1.6;">
      <p style="margin:0 0 16px 0;color:#fca5a5;font-weight:bold;">
        Se activo una trampa de alta fidelidad (cero falsos positivos). Alguien accedio a un recurso senuelo donde ningun usuario legitimo deberia entrar.
      </p>
      <table width="100%" cellspacing="0" cellpadding="6" style="background:#0f172a;border-radius:10px;border:1px solid #334155;font-family:monospace;font-size:12px;">
        <tr><td style="color:#94a3b8;width:150px;">ID Alerta:</td><td style="color:#f8fafc;">${escapeHtml(alert.id)}</td></tr>
        <tr><td style="color:#94a3b8;">Honeytoken:</td><td style="color:#fb7185;font-weight:bold;">${escapeHtml(alert.tokenId)} — ${escapeHtml(alert.tokenName)}</td></tr>
        <tr><td style="color:#94a3b8;">Severidad:</td><td style="color:#fbbf24;font-weight:bold;">${escapeHtml(alert.severity)}</td></tr>
        <tr><td style="color:#94a3b8;">IP Origen:</td><td style="color:#38bdf8;font-weight:bold;">${escapeHtml(alert.ip)}</td></tr>
        <tr><td style="color:#94a3b8;">Metodo / Ruta:</td><td style="color:#f8fafc;">${escapeHtml(alert.method)} ${escapeHtml(alert.path)}</td></tr>
        <tr><td style="color:#94a3b8;">User-Agent:</td><td style="color:#cbd5e1;">${escapeHtml(alert.userAgent)}</td></tr>
        <tr><td style="color:#94a3b8;">Detalle:</td><td style="color:#e2e8f0;">${escapeHtml(alert.details)}</td></tr>
        <tr><td style="color:#94a3b8;">Fecha UTC:</td><td style="color:#94a3b8;">${escapeHtml(alert.timestamp)}</td></tr>
      </table>
    </div>
  </div>
</body>
</html>`;
}

/**
 * Dispara alerta en tiempo real cuando un Honeytoken es tocado:
 * 1. Registra en WAF Engine + memoria de alertas
 * 2. Persiste en Supabase (fcm_honeytoken_alerts) via REST (compatible Edge y Node)
 * 3. Envía Webhook a Discord/Slack/Telegram/n8n si HONEYTOKEN_WEBHOOK_URL está configurado
 * 4. Envía Email crítico vía Resend API si RESEND_API_KEY está configurado
 */
export function triggerHoneytokenAlert(params: {
  tokenId: string;
  ip: string;
  path: string;
  method?: string;
  userAgent?: string;
  details: string;
  severity?: "CRITICAL" | "HIGH";
}): HoneytokenAlertEvent {
  const def = HONEYTOKEN_CATALOG.find((h) => h.tokenId === params.tokenId);
  const timestamp = new Date().toISOString();
  const id = `ht-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

  const alert: HoneytokenAlertEvent = {
    id,
    tokenId: params.tokenId,
    tokenName: def?.name || "Trampa Honeytoken",
    type: def?.type || "decoy_route",
    severity: params.severity || "CRITICAL",
    ip: params.ip.slice(0, 64),
    path: params.path.slice(0, 200),
    method: (params.method || "GET").slice(0, 12),
    userAgent: (params.userAgent || "desconocido").slice(0, 240),
    details: params.details.slice(0, 350),
    timestamp,
  };

  recentHoneytokenAlerts.unshift(alert);
  if (recentHoneytokenAlerts.length > 50) {
    recentHoneytokenAlerts.pop();
  }

  // 1. Registrar también en el panel del Cortafuegos WAF (/admin)
  recordBlockedEvent({
    ip: alert.ip,
    threatType: "Honeytoken",
    reason: `[${alert.tokenId}] ${alert.details}`,
    path: alert.path,
    userAgent: alert.userAgent,
    action: "honeytoken_triggered",
    tokenId: alert.tokenId,
  });

  // Log estructurado de alta visibilidad para logs de Vercel / SIEM
  console.warn(
    `[HONEYTOKEN_ALERT] ${JSON.stringify({
      id: alert.id,
      tokenId: alert.tokenId,
      severity: alert.severity,
      ip: alert.ip,
      method: alert.method,
      path: alert.path,
      details: alert.details,
      timestamp: alert.timestamp,
    })}`
  );

  // 2. Persistencia asíncrona no bloqueante en Supabase REST (fcm_honeytoken_alerts)
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (supabaseUrl && serviceKey) {
    void fetch(`${supabaseUrl}/rest/v1/fcm_honeytoken_alerts`, {
      method: "POST",
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        id: alert.id,
        token_id: alert.tokenId,
        token_name: alert.tokenName,
        token_type: alert.type,
        severity: alert.severity,
        ip: alert.ip,
        path: alert.path,
        method: alert.method,
        user_agent: alert.userAgent,
        details: alert.details,
        triggered_at: alert.timestamp,
      }),
    }).catch(() => {});
  }

  // 3. Notificación inmediata vía Webhook externo (Discord / Slack / n8n / Telegram)
  const webhookUrl = process.env.HONEYTOKEN_WEBHOOK_URL?.trim();
  if (webhookUrl && webhookUrl.startsWith("https://")) {
    const summaryText = `🚨 **HONEYTOKEN ACTIVADO [${alert.tokenId}]** (${alert.severity})\n• **Trampa:** ${alert.tokenName}\n• **IP:** \`${alert.ip}\`\n• **Ruta:** \`${alert.method} ${alert.path}\`\n• **Detalle:** ${alert.details}\n• **Hora UTC:** ${alert.timestamp}`;
    void fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        // Compatible con Discord ("content") y Slack ("text") simultáneamente
        content: summaryText,
        text: summaryText,
        event: alert,
      }),
    }).catch(() => {});
  }

  // 4. Notificación inmediata por correo vía Resend API (compatible Edge y Node)
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const alertEmail = stripHeaderCRLF(
    process.env.HONEYTOKEN_ALERT_EMAIL ||
      process.env.ADMIN_NOTIFICATION_EMAIL ||
      "decanato.matematicas@unmsm.edu.pe"
  );
  if (resendApiKey && alertEmail) {
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "FCM Seguridad Honeytokens <onboarding@resend.dev>";
    void fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [alertEmail],
        subject: stripHeaderCRLF(`[ALERTA HONEYTOKEN ${alert.tokenId}] Intrusion detectada desde ${alert.ip}`),
        html: buildHoneytokenEmailHtml(alert),
      }),
    }).catch(() => {});
  }

  return alert;
}
