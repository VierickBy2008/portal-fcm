import { NextRequest, NextResponse } from "next/server";
import {
  recordBlockedEvent,
  generateWafBlockHtml,
  getWafStats,
  WafBlockedEvent,
} from "./app/utils/wafEngine";
import {
  getTrustedClientIp,
  isSameOriginRequest,
  checkDistributedRateLimit,
} from "./app/utils/serverSecurity";
import {
  DECOY_CANARY_API_KEY,
  buildDecoyEnvFileContent,
  triggerHoneytokenAlert,
} from "./app/utils/honeytokenService";

// Lista negra de User-Agents correspondientes a escáneres de vulnerabilidades y herramientas de ataque
const BOT_ATTACK_PATTERNS = [
  /sqlmap/i,
  /nikto/i,
  /dirbuster/i,
  /nmap/i,
  /masscan/i,
  /acunetix/i,
  /havij/i,
  /zgrab/i,
  /gobuster/i,
  /wpscan/i,
  /nessus/i,
  /nuclei/i,
  /hydra/i,
  /metasploit/i,
  /burpcollaborator/i,
  /arachni/i,
];

// Rutas señuelo de archivos de secretos (Honeytoken HT-FILE-ENV-01 de doble etapa)
const HONEYTOKEN_ENV_PATHS = [
  /^\/backup\/fcm-secrets\.env$/i,
  /^\/\.env\.production\.bak$/i,
  /^\/config\/database\.yml$/i,
];

// Rutas de sondeo malicioso comunes (archivos sensibles o paneles externos)
const BLOCKED_PATH_PATTERNS = [
  /^\/\.env/i,
  /^\/\.git/i,
  /^\/wp-admin/i,
  /^\/wp-login\.php/i,
  /^\/xmlrpc\.php/i,
  /^\/phpmyadmin/i,
  /^\/actuator/i,
  /^\/\.aws/i,
  /^\/config\.json/i,
  /^\/web\.config/i,
];

// Patrones de inyección en Query String (Path traversal, SQLi básica, XSS reflejado, LFI)
const SQLI_PATTERN =
  /(union\s+select|select\s+.*\s+from|insert\s+into|drop\s+table|delete\s+from|update\s+.*\s+set|waitfor\s+delay|;\s*--|'\s*or\s*'1'\s*=\s*'1)/i;
const XSS_PATTERN =
  /(<script|javascript:|onerror\s*=|onload\s*=|onclick\s*=|document\.cookie|<iframe|<img\s+src=x)/i;
const PATH_TRAVERSAL_PATTERN =
  /(\.\.\/|\.\.\\|etc\/passwd|\/windows\/win\.ini|%2e%2e%2f)/i;

function responderBloqueoWaf(
  req: NextRequest,
  details: {
    ip: string;
    threatType: WafBlockedEvent["threatType"];
    reason: string;
    path: string;
    userAgent: string;
    action?: WafBlockedEvent["action"];
    status?: number;
  }
) {
  const recorded = recordBlockedEvent({
    ip: details.ip,
    threatType: details.threatType,
    reason: details.reason,
    path: details.path,
    userAgent: details.userAgent,
    action: details.action || "blocked",
  });

  const statusCode =
    details.status || (details.action === "rate_limited" ? 429 : 403);
  const acceptHeader = req.headers.get("accept") || "";

  if (acceptHeader.includes("text/html")) {
    // Nunca pasar query strings del atacante al HTML; solo pathname escapado en generateWafBlockHtml
    const html = generateWafBlockHtml({
      ip: details.ip,
      threatType: details.threatType,
      reason: details.reason,
      path: req.nextUrl.pathname,
      eventId: recorded.id,
    });
    return new NextResponse(html, {
      status: statusCode,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Content-Security-Policy":
          "default-src 'none'; style-src 'unsafe-inline'; img-src https://upload.wikimedia.org; base-uri 'none'; form-action 'none';",
        "X-Content-Type-Options": "nosniff",
        "X-Firewall-Status": "Blocked-By-FCM-WAF",
        "X-Firewall-Threat": details.threatType,
        "X-Firewall-Event-ID": recorded.id,
      },
    });
  }

  return new NextResponse(
    JSON.stringify({
      ok: false,
      error: "Acceso denegado por el Cortafuegos Institucional FCM UNMSM (WAF v2.1).",
      threatType: details.threatType,
      eventId: recorded.id,
      timestamp: recorded.timestamp,
    }),
    {
      status: statusCode,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "X-Content-Type-Options": "nosniff",
        "X-Firewall-Status": "Blocked-By-FCM-WAF",
        "X-Firewall-Threat": details.threatType,
        "X-Firewall-Event-ID": recorded.id,
      },
    }
  );
}

export async function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const userAgent = req.headers.get("user-agent") || "";
  const ip = getTrustedClientIp(req);
  const { activeMode } = getWafStats();

  // 0A. HONEYTOKEN HT-APIKEY-CANARY-01: Detecta uso de API Key señuelo en headers o query
  const authHeader = req.headers.get("authorization") || "";
  const apiKeyHeader = req.headers.get("x-api-key") || "";
  if (
    authHeader.includes(DECOY_CANARY_API_KEY) ||
    apiKeyHeader.includes(DECOY_CANARY_API_KEY) ||
    search.includes(DECOY_CANARY_API_KEY)
  ) {
    const alert = triggerHoneytokenAlert({
      tokenId: "HT-APIKEY-CANARY-01",
      ip,
      path: pathname,
      method: req.method,
      userAgent,
      severity: "CRITICAL",
      details:
        "Uso activo de la API Key canario (fcm_live_canary_...) en cabecera o parámetro HTTP.",
    });
    return new NextResponse(
      JSON.stringify({
        ok: false,
        error: "Invalid API credentials.",
        ref: alert.id,
      }),
      {
        status: 403,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "X-Content-Type-Options": "nosniff",
        },
      }
    );
  }

  // 0B. HONEYTOKEN HT-FILE-ENV-01: Trampa de archivo .env señuelo de doble etapa
  if (HONEYTOKEN_ENV_PATHS.some((pattern) => pattern.test(pathname))) {
    triggerHoneytokenAlert({
      tokenId: "HT-FILE-ENV-01",
      ip,
      path: pathname,
      method: req.method,
      userAgent,
      severity: "CRITICAL",
      details: `Descarga/acceso al archivo señuelo de secretos (${pathname}). Se sirvió contenido canario de doble etapa.`,
    });

    const decoyBody = buildDecoyEnvFileContent(req.nextUrl.origin);
    return new NextResponse(decoyBody, {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }

  // 1. REGLA WAF: Bloqueo de herramientas automatizadas de escaneo / hacking
  if (userAgent && BOT_ATTACK_PATTERNS.some((pattern) => pattern.test(userAgent))) {
    return responderBloqueoWaf(req, {
      ip,
      threatType: "Scanner",
      reason: "User-Agent identificado como herramienta de escaneo de vulnerabilidades.",
      path: pathname,
      userAgent,
    });
  }

  // 2. REGLA WAF: Bloqueo de sondeo de archivos sensibles (.env, .git, wp-admin, etc.)
  if (BLOCKED_PATH_PATTERNS.some((pattern) => pattern.test(pathname))) {
    return responderBloqueoWaf(req, {
      ip,
      threatType: "PathProbe",
      reason: "Intento de sondeo de directorio sensible o archivo de configuración.",
      path: pathname,
      userAgent,
    });
  }

  // 3. REGLA WAF: Detección y bloqueo de inyecciones en Query String
  if (search) {
    if (SQLI_PATTERN.test(search)) {
      return responderBloqueoWaf(req, {
        ip,
        threatType: "SQLi",
        reason: "Patrón de inyección SQL (SQLi) detectado en los parámetros de la URL.",
        path: `${pathname}${search}`,
        userAgent,
      });
    }

    if (XSS_PATTERN.test(search)) {
      return responderBloqueoWaf(req, {
        ip,
        threatType: "XSS",
        reason: "Patrón de script malicioso o XSS reflejado detectado en la URL.",
        path: `${pathname}${search}`,
        userAgent,
      });
    }

    if (PATH_TRAVERSAL_PATTERN.test(search)) {
      return responderBloqueoWaf(req, {
        ip,
        threatType: "PathProbe",
        reason: "Patrón de salto de directorio (Path Traversal / LFI) detectado.",
        path: `${pathname}${search}`,
        userAgent,
      });
    }
  }

  // 4. REGLA CSRF ROBUSTA: Validación estricta de origen en toda mutación a /api/admin/*
  if (
    pathname.startsWith("/api/admin") &&
    ["POST", "PUT", "PATCH", "DELETE"].includes(req.method.toUpperCase())
  ) {
    if (!isSameOriginRequest(req)) {
      return responderBloqueoWaf(req, {
        ip,
        threatType: "CSRF",
        reason: "Petición mutadora cross-origin bloqueada por política estricta anti-CSRF.",
        path: pathname,
        userAgent,
      });
    }
  }

  // 5. REGLA RATE-LIMITING DISTRIBUIDO: Adaptativo según el Modo de Seguridad del WAF
  const authLimit = activeMode === "under_attack" ? 3 : activeMode === "strict" ? 5 : 8;
  const syncLimit = activeMode === "under_attack" ? 15 : activeMode === "strict" ? 25 : 40;
  const chatLimit = activeMode === "under_attack" ? 6 : activeMode === "strict" ? 12 : 25;
  const submitLimit = activeMode === "under_attack" ? 3 : activeMode === "strict" ? 6 : 10;
  const extractLimit = activeMode === "under_attack" ? 2 : activeMode === "strict" ? 3 : 5;

  if (pathname === "/api/admin/auth" && req.method === "POST") {
    const { allowed } = await checkDistributedRateLimit(`auth_${ip}`, authLimit, 60);
    if (!allowed) {
      return responderBloqueoWaf(req, {
        ip,
        threatType: "RateLimit",
        reason: `Exceso de intentos de autenticación (${authLimit}/min). Modo WAF: ${activeMode}.`,
        path: pathname,
        userAgent,
        action: "rate_limited",
        status: 429,
      });
    }
  }

  if (pathname === "/api/admin/sync") {
    const { allowed } = await checkDistributedRateLimit(`sync_${ip}`, syncLimit, 60);
    if (!allowed) {
      return responderBloqueoWaf(req, {
        ip,
        threatType: "RateLimit",
        reason: `Límite de sincronización excedido (${syncLimit}/min). Modo WAF: ${activeMode}.`,
        path: pathname,
        userAgent,
        action: "rate_limited",
        status: 429,
      });
    }
  }

  if (pathname === "/api/chat" && req.method === "POST") {
    const { allowed } = await checkDistributedRateLimit(`chat_${ip}`, chatLimit, 60);
    if (!allowed) {
      return responderBloqueoWaf(req, {
        ip,
        threatType: "RateLimit",
        reason: `Límite de consultas al Asistente IA excedido (${chatLimit}/min). Modo WAF: ${activeMode}.`,
        path: pathname,
        userAgent,
        action: "rate_limited",
        status: 429,
      });
    }
  }

  if (
    (pathname === "/api/public/submit" ||
      pathname === "/api/public/tesis/submit" ||
      pathname === "/api/public/recursos/submit") &&
    req.method === "POST"
  ) {
    const { allowed } = await checkDistributedRateLimit(`submit_${ip}`, submitLimit, 60);
    if (!allowed) {
      return responderBloqueoWaf(req, {
        ip,
        threatType: "RateLimit",
        reason: `Límite de envíos estudiantiles excedido (${submitLimit}/min). Modo WAF: ${activeMode}.`,
        path: pathname,
        userAgent,
        action: "rate_limited",
        status: 429,
      });
    }
  }

  if (pathname === "/api/public/tesis/extract" && req.method === "POST") {
    const { allowed } = await checkDistributedRateLimit(`extract_${ip}`, extractLimit, 60);
    if (!allowed) {
      return responderBloqueoWaf(req, {
        ip,
        threatType: "RateLimit",
        reason: `Límite de análisis IA de enlaces excedido (${extractLimit}/min). Modo WAF: ${activeMode}.`,
        path: pathname,
        userAgent,
        action: "rate_limited",
        status: 429,
      });
    }
  }

  // 6. Continuar flujo legítimo inyectando cabeceras de auditoría perimetral
  const response = NextResponse.next();
  response.headers.set("X-Firewall-Status", "Active-FCM-WAF-v2.1");
  response.headers.set("X-Firewall-Mode", activeMode);
  return response;
}

export default proxy;

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icon.png|apple-touch-icon.png).*)",
  ],
};
