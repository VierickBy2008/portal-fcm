import { escapeHtml, upstashKvGet, upstashKvSet } from "./serverSecurity";

export type WafMode = "normal" | "strict" | "under_attack";

export interface WafBlockedEvent {
  id: string;
  timestamp: string;
  ip: string;
  threatType:
    | "SQLi"
    | "XSS"
    | "Scanner"
    | "PathProbe"
    | "RateLimit"
    | "CSRF"
    | "Honeytoken"
    | "SimulacionTest";
  reason: string;
  path: string;
  userAgent: string;
  action: "blocked" | "rate_limited" | "honeytoken_triggered";
  tokenId?: string;
}

export interface WafStats {
  totalBlocked: number;
  sqliBlocked: number;
  xssBlocked: number;
  scannersBlocked: number;
  pathProbesBlocked: number;
  rateLimited: number;
  honeytokensTriggered: number;
  activeMode: WafMode;
  lastUpdated: string;
}

const WAF_MODE_REDIS_KEY = "fcm:waf:mode";
const WAF_MODE_CACHE_TTL_MS = 10_000;

// Estado local en memoria con sincronización vía Upstash Redis (cuando está disponible)
let currentWafMode: WafMode = "normal";
let lastRemoteModeSyncAt = 0;

const wafStats: WafStats = {
  totalBlocked: 0,
  sqliBlocked: 0,
  xssBlocked: 0,
  scannersBlocked: 0,
  pathProbesBlocked: 0,
  rateLimited: 0,
  honeytokensTriggered: 0,
  activeMode: "normal",
  lastUpdated: new Date().toISOString(),
};

// Ring buffer de los últimos 80 eventos bloqueados / honeytokens reales
const recentEvents: WafBlockedEvent[] = [];

export function getWafStats(): WafStats {
  return {
    ...wafStats,
    activeMode: currentWafMode,
    lastUpdated: new Date().toISOString(),
  };
}

export function getWafEvents(): WafBlockedEvent[] {
  return [...recentEvents];
}

export function setWafMode(newMode: WafMode): void {
  currentWafMode = newMode;
  wafStats.activeMode = newMode;
  wafStats.lastUpdated = new Date().toISOString();
  lastRemoteModeSyncAt = Date.now();
}

/**
 * Obtiene el modo WAF sincronizado con Upstash Redis (caché corta de 10s)
 * para evitar divergencias entre proxy.ts y /api/admin/firewall en despliegues serverless.
 */
export async function getWafModeAsync(): Promise<WafMode> {
  const now = Date.now();
  if (now - lastRemoteModeSyncAt < WAF_MODE_CACHE_TTL_MS) {
    return currentWafMode;
  }
  const remote = await upstashKvGet(WAF_MODE_REDIS_KEY);
  lastRemoteModeSyncAt = now;
  if (remote === "normal" || remote === "strict" || remote === "under_attack") {
    currentWafMode = remote;
    wafStats.activeMode = remote;
  }
  return currentWafMode;
}

export async function setWafModeAsync(newMode: WafMode): Promise<{ persisted: boolean }> {
  setWafMode(newMode);
  const persisted = await upstashKvSet(WAF_MODE_REDIS_KEY, newMode);
  return { persisted };
}

export function recordBlockedEvent(
  eventData: Omit<WafBlockedEvent, "id" | "timestamp">
): WafBlockedEvent {
  // Truncar todos los campos controlados por el cliente para evitar inflado de memoria
  const newEvent: WafBlockedEvent = {
    id: `fcm-waf-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toISOString(),
    ip: String(eventData.ip || "desconocida").slice(0, 64),
    threatType: eventData.threatType,
    reason: String(eventData.reason || "").slice(0, 300),
    path: String(eventData.path || "/").slice(0, 200),
    userAgent: String(eventData.userAgent || "desconocido").slice(0, 240),
    action: eventData.action,
    tokenId: eventData.tokenId ? String(eventData.tokenId).slice(0, 64) : undefined,
  };

  recentEvents.unshift(newEvent);
  if (recentEvents.length > 80) {
    recentEvents.pop();
  }

  wafStats.totalBlocked += 1;
  if (eventData.threatType === "SQLi") wafStats.sqliBlocked += 1;
  if (eventData.threatType === "XSS") wafStats.xssBlocked += 1;
  if (eventData.threatType === "Scanner") wafStats.scannersBlocked += 1;
  if (eventData.threatType === "PathProbe") wafStats.pathProbesBlocked += 1;
  if (eventData.threatType === "RateLimit") wafStats.rateLimited += 1;
  if (eventData.threatType === "Honeytoken") wafStats.honeytokensTriggered += 1;
  wafStats.lastUpdated = new Date().toISOString();

  return newEvent;
}

export function clearWafEvents(): void {
  recentEvents.length = 0;
  wafStats.totalBlocked = 0;
  wafStats.sqliBlocked = 0;
  wafStats.xssBlocked = 0;
  wafStats.scannersBlocked = 0;
  wafStats.pathProbesBlocked = 0;
  wafStats.rateLimited = 0;
  wafStats.honeytokensTriggered = 0;
  wafStats.lastUpdated = new Date().toISOString();
}

/**
 * Genera la página HTML oficial de bloqueo cuando una solicitud es interceptada.
 * BLINDAJE XSS: Todos los valores son escapados estrictamente con escapeHtml() y
 * nunca se reflejan query strings arbitrarios del atacante.
 */
export function generateWafBlockHtml(details: {
  ip: string;
  threatType: string;
  reason: string;
  path: string;
  eventId: string;
}): string {
  const ESCUDO_URL = "/mathub-logo.svg";

  // Solo mostrar la ruta base limpia sin parámetros de consulta y escapada por completo
  const safePathOnly = escapeHtml(details.path.split("?")[0].slice(0, 120));
  const safeEventId = escapeHtml(details.eventId);
  const safeIp = escapeHtml(details.ip.slice(0, 64));
  const safeThreatType = escapeHtml(details.threatType);
  const safeReason = escapeHtml(details.reason);
  const safeTimestamp = escapeHtml(new Date().toISOString());

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Acceso Bloqueado • Cortafuegos MATHUB</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: #070b14;
      color: #f8fafc;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .top-bar {
      background: #b91c1c;
      color: #fff;
      font-size: 11px;
      font-weight: 700;
      padding: 8px 16px;
      letter-spacing: 0.05em;
      text-align: center;
      border-bottom: 2px solid #881337;
    }
    .container {
      max-width: 680px;
      margin: 40px auto;
      padding: 0 20px;
      flex: 1;
      display: flex;
      align-items: center;
    }
    .card {
      background: #0f172a;
      border: 2px solid #dc2626;
      border-radius: 24px;
      padding: 36px 32px;
      box-shadow: 0 25px 50px -12px rgba(220, 38, 38, 0.25);
      text-align: center;
      width: 100%;
    }
    .logo {
      width: 72px;
      height: 72px;
      object-fit: contain;
      margin-bottom: 16px;
      filter: drop-shadow(0 4px 6px rgba(0,0,0,0.4));
    }
    .badge {
      display: inline-block;
      background: rgba(220, 38, 38, 0.2);
      border: 1px solid #ef4444;
      color: #fca5a5;
      font-size: 11px;
      font-weight: 800;
      padding: 4px 12px;
      border-radius: 9999px;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      margin-bottom: 16px;
    }
    h1 {
      font-size: 24px;
      font-weight: 800;
      color: #fff;
      margin-bottom: 12px;
      line-height: 1.25;
    }
    p {
      font-size: 13px;
      color: #94a3b8;
      line-height: 1.6;
      margin-bottom: 24px;
    }
    .details {
      background: #070d19;
      border: 1px solid #1e293b;
      border-radius: 16px;
      padding: 16px;
      text-align: left;
      font-family: monospace;
      font-size: 12px;
      margin-bottom: 24px;
      color: #cbd5e1;
      word-break: break-all;
    }
    .details-row {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      padding: 6px 0;
      border-bottom: 1px solid #1e293b;
    }
    .details-row:last-child { border-bottom: none; }
    .label { color: #64748b; font-weight: 700; flex-shrink: 0; }
    .val-threat { color: #f87171; font-weight: 700; }
    .btn {
      display: inline-block;
      background: #002855;
      color: #fff;
      padding: 12px 28px;
      border-radius: 12px;
      text-decoration: none;
      font-size: 13px;
      font-weight: 700;
      transition: all 0.2s;
      border: 1px solid #1d4ed8;
    }
    .btn:hover { background: #1e40af; }
    .footer {
      text-align: center;
      padding: 16px;
      font-size: 11px;
      color: #64748b;
      border-top: 1px solid #1e293b;
    }
  </style>
</head>
<body>
  <div class="top-bar">
    SISTEMA DE SEGURIDAD PERIMETRAL • CORTAFUEGOS MATHUB
  </div>

  <div class="container">
    <div class="card">
      <img src="${ESCUDO_URL}" alt="MATHUB" class="logo">
      <div>
        <span class="badge">HTTP 403 • MATHUB CORTAFUEGOS WAF v2.1</span>
      </div>
      <h1>Solicitud Interceptada por el Cortafuegos</h1>
      <p>
        El sistema de seguridad perimetral de MATHUB ha detenido esta petición porque coincide con un patrón clasificado como amenaza o tráfico anómalo.
      </p>

      <div class="details">
        <div class="details-row">
          <span class="label">ID de Incidente:</span>
          <span>${safeEventId}</span>
        </div>
        <div class="details-row">
          <span class="label">Dirección IP:</span>
          <span>${safeIp}</span>
        </div>
        <div class="details-row">
          <span class="label">Amenaza Detectada:</span>
          <span class="val-threat">${safeThreatType}</span>
        </div>
        <div class="details-row">
          <span class="label">Motivo de Bloqueo:</span>
          <span>${safeReason}</span>
        </div>
        <div class="details-row">
          <span class="label">Ruta Base:</span>
          <span>${safePathOnly}</span>
        </div>
        <div class="details-row">
          <span class="label">Fecha y Hora UTC:</span>
          <span>${safeTimestamp}</span>
        </div>
      </div>

      <a href="/" class="btn">Retornar al Portal Seguro</a>
    </div>
  </div>

  <div class="footer">
    MATHUB • Seguridad Perimetral • Lima, Perú
  </div>
</body>
</html>`;
}
