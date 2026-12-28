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
    location: "Cabeceras Authorization / x-api-key o parámetro exacto en todo el sitio (proxy.ts)",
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

// Deduplicación anti-flood (evita saturar cuotas externas y expulsar alertas legítimas del ring buffer)
const ALERT_DEDUP_WINDOW_MS = 60_000;
const MAX_DEDUP_ENTRIES = 1000;
const recentAlertDedup = new Map<string, number>();

function isDuplicateAlertFlood(tokenId: string, ip: string): boolean {
  const now = Date.now();
  if (recentAlertDedup.size >= MAX_DEDUP_ENTRIES) {
    for (const [k, ts] of recentAlertDedup.entries()) {
      if (now - ts > ALERT_DEDUP_WINDOW_MS) recentAlertDedup.delete(k);
    }
  }
  const key = `${tokenId}:${ip}`;
  const prev = recentAlertDedup.get(key);
  if (prev && now - prev < ALERT_DEDUP_WINDOW_MS) {
    return true;
  }
  recentAlertDedup.set(key, now);
  return false;
}

/**
 * Neutraliza caracteres Markdown, saltos de línea y menciones de Discord/Slack
 * antes de interpolar datos no confiables en un webhook.
 */
function sanitizeWebhookField(value: string, maxLen: number): string {
  return value
    .replace(/[\r\n\u0000-\u001F\u007F]+/g, " ")
    .replace(/[`*_~|<>\[\]()]/g, "")
    .replace(/@(everyone|here)/gi, "(at)$1")
    .replace(/@/g, "(at)")
    .trim()
    .slice(0, maxLen);
}

export function getHoneytokenAlerts(): HoneytokenAlertEvent[] {
  return [...recentHoneytokenAlerts];
}

export function clearHoneytokenAlerts(): void {
  recentHoneytokenAlerts.length = 0;
  recentAlertDedup.clear();
}

/**
 * Genera el contenido señuelo realista (sin secretos reales) para la trampa de doble etapa.
 */
export function buildDecoyEnvFileContent(baseUrl: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, "");
  return [
    "# MATHUB - Internal Staging Config Backup (DO NOT SHARE)",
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
<head><meta charset="UTF-8"><title>ALERTA CRITICA HONEYTOKEN - MATHUB</title></head>
<body style="margin:0;padding:20px;background:#0f172a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#f8fafc;">
  <div style="max-width:600px;margin:auto;background:#1e293b;border:2px solid #e11d48;border-radius:16px;overflow:hidden;">
    <div style="background:#be123c;padding:20px 24px;text-align:center;">
      <h1 style="margin:0;font-size:18px;color:#ffffff;">ALERTA CRITICA DE INTRUSION (HONEYTOKEN ACTIVADO)</h1>
      <p style="margin:6px 0 0 0;font-size:12px;color:#fecdd3;">Portal Web MATHUB • Sistema de Decepcion Activa</p>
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

function buildDeliveryPromises(alert: HoneytokenAlertEvent): Promise<void>[] {
  const tasks: Promise<void>[] = [];

  // 2. Persistencia en Supabase REST (fcm_honeytoken_alerts)
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (supabaseUrl && serviceKey) {
    tasks.push(
      fetch(`${supabaseUrl}/rest/v1/fcm_honeytoken_alerts`, {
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
        signal: AbortSignal.timeout(2500),
      })
        .then((res) => {
          if (!res.ok) console.warn("[Honeytoken] Error persistiendo en Supabase HTTP", res.status);
        })
        .catch((err) => {
          console.warn("[Honeytoken] Excepción persistiendo en Supabase:", err instanceof Error ? err.message : "unknown");
        })
    );
  }

  // 3. Notificación vía Webhook externo (neutralizando Markdown y menciones)
  const webhookUrl = process.env.HONEYTOKEN_WEBHOOK_URL?.trim();
  if (webhookUrl && webhookUrl.startsWith("https://")) {
    const safeIp = sanitizeWebhookField(alert.ip, 64);
    const safeMethod = sanitizeWebhookField(alert.method, 12);
    const safePath = sanitizeWebhookField(alert.path, 160);
    const safeDetails = sanitizeWebhookField(alert.details, 260);
    const safeName = sanitizeWebhookField(alert.tokenName, 100);
    const summaryText = `ALERTA HONEYTOKEN [${alert.tokenId}] (${alert.severity})\n• Trampa: ${safeName}\n• IP: ${safeIp}\n• Ruta: ${safeMethod} ${safePath}\n• Detalle: ${safeDetails}\n• Hora UTC: ${alert.timestamp}`;
    tasks.push(
      fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: summaryText,
          text: summaryText,
          allowed_mentions: { parse: [] },
          event: alert,
        }),
        signal: AbortSignal.timeout(2500),
      })
        .then((res) => {
          if (!res.ok) console.warn("[Honeytoken] Webhook HTTP", res.status);
        })
        .catch((err) => {
          console.warn("[Honeytoken] Excepción en webhook:", err instanceof Error ? err.message : "unknown");
        })
    );
  }

  // 4. Notificación por correo vía Resend API
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const alertEmail = stripHeaderCRLF(
    process.env.HONEYTOKEN_ALERT_EMAIL ||
      process.env.ADMIN_NOTIFICATION_EMAIL ||
      "decanato.matematicas@unmsm.edu.pe"
  );
  if (resendApiKey && alertEmail) {
    const fromEmail = stripHeaderCRLF(
      process.env.RESEND_FROM_EMAIL || "MATHUB Seguridad Honeytokens <onboarding@resend.dev>",
      160
    );
    tasks.push(
      fetch("https://api.resend.com/emails", {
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
        signal: AbortSignal.timeout(2500),
      })
        .then((res) => {
          if (!res.ok) console.warn("[Honeytoken] Resend HTTP", res.status);
        })
        .catch((err) => {
          console.warn("[Honeytoken] Excepción Resend:", err instanceof Error ? err.message : "unknown");
        })
    );
  }

  return tasks;
}

function createAndRecordAlert(params: {
  tokenId: string;
  ip: string;
  path: string;
  method?: string;
  userAgent?: string;
  details: string;
  severity?: "CRITICAL" | "HIGH";
}): { alert: HoneytokenAlertEvent; deduplicated: boolean } {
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

  const deduplicated = isDuplicateAlertFlood(alert.tokenId, alert.ip);
  if (!deduplicated) {
    recentHoneytokenAlerts.unshift(alert);
    if (recentHoneytokenAlerts.length > 50) {
      recentHoneytokenAlerts.pop();
    }

    recordBlockedEvent({
      ip: alert.ip,
      threatType: "Honeytoken",
      reason: `[${alert.tokenId}] ${alert.details}`,
      path: alert.path,
      userAgent: alert.userAgent,
      action: "honeytoken_triggered",
      tokenId: alert.tokenId,
    });
  }

  console.warn(
    `[HONEYTOKEN_ALERT] ${JSON.stringify({
      id: alert.id,
      tokenId: alert.tokenId,
      severity: alert.severity,
      ip: alert.ip,
      method: alert.method,
      path: alert.path,
      details: alert.details,
      deduplicated,
      timestamp: alert.timestamp,
    })}`
  );

  return { alert, deduplicated };
}

/**
 * Dispara alerta en tiempo real con deduplicación anti-flood y timeout acotado.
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
  const { alert, deduplicated } = createAndRecordAlert(params);
  if (!deduplicated) {
    void Promise.allSettled(buildDeliveryPromises(alert));
  }
  return alert;
}

/**
 * Variante asíncrona que espera la entrega (acotada a ~2.5s) para evitar que
 * los aislamientos serverless congelen las peticiones antes de persistir/notificar.
 */
export async function triggerHoneytokenAlertAsync(params: {
  tokenId: string;
  ip: string;
  path: string;
  method?: string;
  userAgent?: string;
  details: string;
  severity?: "CRITICAL" | "HIGH";
}): Promise<HoneytokenAlertEvent> {
  const { alert, deduplicated } = createAndRecordAlert(params);
  let distributedDup = deduplicated;
  if (!distributedDup) {
    const upstashUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
    const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
    if (upstashUrl && upstashToken) {
      try {
        const dedupKey = `fcm:ht_dedup:${alert.tokenId}:${alert.ip}`;
        const res = await fetch(`${upstashUrl}/pipeline`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${upstashToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify([["SET", dedupKey, "1", "NX", "EX", "60"]]),
          cache: "no-store",
          signal: AbortSignal.timeout(1200),
        });
        if (res.ok) {
          const data = (await res.json()) as Array<{ result?: unknown }>;
          if (data?.[0]?.result !== "OK") distributedDup = true;
        }
      } catch {
        // Fallback a deduplicación local
      }
    }
  }
  if (!distributedDup) {
    const tasks = buildDeliveryPromises(alert);
    if (tasks.length > 0) {
      await Promise.allSettled(tasks);
    }
  }
  return alert;
}
