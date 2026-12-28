import { NextRequest, NextResponse } from "next/server";
import {
  recordBlockedEvent,
  generateWafBlockHtml,
  getWafModeAsync,
  WafBlockedEvent,
} from "./app/utils/wafEngine";
import {
  getTrustedClientIp,
  isSameOriginRequest,
  hasJsonContentType,
  checkDistributedRateLimit,
} from "./app/utils/serverSecurity";
import {
  DECOY_CANARY_API_KEY,
  buildDecoyEnvFileContent,
  triggerHoneytokenAlertAsync,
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

// Rutas API señuelo (deben pasar ANTES del WAF/CSRF para registrar intrusiones reales)
const HONEYTOKEN_DECOY_API_PATHS = new Set([
  "/api/internal/db-backup",
  "/api/admin/export-credentials",
  "/api/internal/telemetry-beacon",
]);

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

// Patrones de inyección sin backtracking cuadrático (cuantificadores acotados)
const SQLI_PATTERN =
  /(union\s+(?:all\s+)?select|select\s+[^&;]{1,80}\s+from|insert\s+into|drop\s+table|delete\s+from|update\s+[^&;]{1,80}\s+set|waitfor\s+delay|;\s*--|'\s*or\s*'1'\s*=\s*'1)/i;
const XSS_PATTERN =
  /(<script|javascript:|vbscript:|onerror\s*=|onload\s*=|onclick\s*=|document\.cookie|<iframe|<img\s+src=x)/i;
const PATH_TRAVERSAL_PATTERN =
  /(\.\.\/|\.\.\\|etc\/passwd|\/windows\/win\.ini|%2e%2e[\/\\]|%2e%2e%2f|%2e%2e%5c)/i;

function safeDecodeMulti(value: string, maxPasses = 2): string {
  let current = value;
  for (let i = 0; i < maxPasses; i++) {
    try {
      const next = decodeURIComponent(current);
      if (next === current) break;
      current = next;
    } catch {
      break;
    }
  }
  return current;
}

function hasExactCanaryApiKey(req: NextRequest): boolean {
  const authHeader = (req.headers.get("authorization") || "").trim();
  const bearerToken = authHeader.replace(/^Bearer\s+/i, "").trim();
  if (authHeader === DECOY_CANARY_API_KEY || bearerToken === DECOY_CANARY_API_KEY) {
    return true;
  }
  const apiKeyHeader = (req.headers.get("x-api-key") || "").trim();
  if (apiKeyHeader === DECOY_CANARY_API_KEY) {
    return true;
  }
  for (const val of req.nextUrl.searchParams.values()) {
    if (val.trim() === DECOY_CANARY_API_KEY) {
      return true;
    }
  }
  return false;
}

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
          "default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none';",
        "X-Content-Type-Options": "nosniff",
        "X-Firewall-Status": "Blocked-By-MATHUB-WAF",
        "X-Firewall-Threat": details.threatType,
        "X-Firewall-Event-ID": recorded.id,
      },
    });
  }

  return new NextResponse(
    JSON.stringify({
      ok: false,
      error: "Acceso denegado por el Cortafuegos Institucional MATHUB (WAF v2.2).",
      threatType: details.threatType,
      eventId: recorded.id,
      timestamp: recorded.timestamp,
    }),
    {
      status: statusCode,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "X-Content-Type-Options": "nosniff",
        "X-Firewall-Status": "Blocked-By-MATHUB-WAF",
        "X-Firewall-Threat": details.threatType,
        "X-Firewall-Event-ID": recorded.id,
      },
    }
  );
}

export async function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const decodedPath = safeDecodeMulti(pathname);
  const decodedSearch = search ? safeDecodeMulti(search) : "";
  const userAgent = req.headers.get("user-agent") || "";
  const ip = getTrustedClientIp(req);
  const activeMode = await getWafModeAsync();

  // 0A. HONEYTOKEN HT-APIKEY-CANARY-01: Coincidencia exacta de API Key señuelo
  if (hasExactCanaryApiKey(req)) {
    const { allowed } = await checkDistributedRateLimit(`ht_key_${ip}`, 10, 60);
    if (allowed) {
      const alert = await triggerHoneytokenAlertAsync({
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
    return new NextResponse(JSON.stringify({ ok: false, error: "Invalid API credentials." }), {
      status: 429,
      headers: { "Content-Type": "application/json; charset=utf-8", "X-Content-Type-Options": "nosniff" },
    });
  }

  // 0B. HONEYTOKEN HT-FILE-ENV-01: Trampa de archivo .env señuelo de doble etapa
  if (HONEYTOKEN_ENV_PATHS.some((pattern) => pattern.test(decodedPath))) {
    const { allowed } = await checkDistributedRateLimit(`ht_env_${ip}`, 6, 60);
    if (allowed) {
      await triggerHoneytokenAlertAsync({
        tokenId: "HT-FILE-ENV-01",
        ip,
        path: decodedPath,
        method: req.method,
        userAgent,
        severity: "CRITICAL",
        details: `Descarga/acceso al archivo señuelo de secretos (${decodedPath}). Se sirvió contenido canario de doble etapa.`,
      });
    }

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

  // 0C. Rutas API señuelo: permitir paso al handler señuelo (rate-limited) antes de bloquear por UA/CSRF
  if (HONEYTOKEN_DECOY_API_PATHS.has(pathname)) {
    const { allowed } = await checkDistributedRateLimit(`ht_route_${ip}`, 10, 60);
    if (!allowed) {
      return new NextResponse(JSON.stringify({ ok: false, error: "Too many requests." }), {
        status: 429,
        headers: { "Content-Type": "application/json; charset=utf-8", "X-Content-Type-Options": "nosniff" },
      });
    }
    const response = NextResponse.next();
    response.headers.set("X-Firewall-Status", "Active-MATHUB-WAF-v2.2");
    response.headers.set("X-Firewall-Mode", activeMode);
    return response;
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

  // 2. REGLA WAF: Bloqueo de sondeo de archivos sensibles (raw y decodificado)
  if (
    BLOCKED_PATH_PATTERNS.some((pattern) => pattern.test(pathname) || pattern.test(decodedPath)) ||
    PATH_TRAVERSAL_PATTERN.test(pathname) ||
    PATH_TRAVERSAL_PATTERN.test(decodedPath)
  ) {
    return responderBloqueoWaf(req, {
      ip,
      threatType: "PathProbe",
      reason: "Intento de sondeo de directorio sensible o salto de ruta.",
      path: pathname,
      userAgent,
    });
  }

  // 3. REGLA WAF: Detección y bloqueo de inyecciones en Query String (raw y decodificado)
  if (search) {
    const sample = decodedSearch.slice(0, 4096);
    if (SQLI_PATTERN.test(search) || SQLI_PATTERN.test(sample)) {
      return responderBloqueoWaf(req, {
        ip,
        threatType: "SQLi",
        reason: "Patrón de inyección SQL (SQLi) detectado en los parámetros de la URL.",
        path: `${pathname}${search}`,
        userAgent,
      });
    }

    if (XSS_PATTERN.test(search) || XSS_PATTERN.test(sample)) {
      return responderBloqueoWaf(req, {
        ip,
        threatType: "XSS",
        reason: "Patrón de script malicioso o XSS reflejado detectado en la URL.",
        path: `${pathname}${search}`,
        userAgent,
      });
    }

    if (PATH_TRAVERSAL_PATTERN.test(search) || PATH_TRAVERSAL_PATTERN.test(sample)) {
      return responderBloqueoWaf(req, {
        ip,
        threatType: "PathProbe",
        reason: "Patrón de salto de directorio (Path Traversal / LFI) detectado.",
        path: `${pathname}${search}`,
        userAgent,
      });
    }
  }

  const method = req.method.toUpperCase();
  const isMutating = ["POST", "PUT", "PATCH", "DELETE"].includes(method);

  // 4A. REGLA CSRF ROBUSTA: Validación estricta de origen en toda mutación a /api/admin/*
  if (pathname.startsWith("/api/admin") && isMutating) {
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

  // 4B. Protección same-origin + JSON Content-Type en POST públicos con costo o mutación
  const isProtectedPublicPost =
    method === "POST" &&
    (pathname === "/api/chat" ||
      pathname === "/api/public/translate" ||
      pathname === "/api/public/submit" ||
      pathname === "/api/public/tesis/submit" ||
      pathname === "/api/public/recursos/submit" ||
      pathname === "/api/public/tesis/extract" ||
      pathname === "/api/public/noticias-sync" ||
      pathname === "/api/public/orgullo-sync");

  if (isProtectedPublicPost) {
    if (!isSameOriginRequest(req)) {
      return responderBloqueoWaf(req, {
        ip,
        threatType: "CSRF",
        reason: "Petición pública cross-origin bloqueada por política same-origin.",
        path: pathname,
        userAgent,
      });
    }
    const expectsJson =
      pathname !== "/api/public/noticias-sync" && pathname !== "/api/public/orgullo-sync";
    if (expectsJson && !hasJsonContentType(req)) {
      return responderBloqueoWaf(req, {
        ip,
        threatType: "CSRF",
        reason: "Se requiere cabecera Content-Type: application/json.",
        path: pathname,
        userAgent,
        status: 415,
      });
    }
  }

  // 5. REGLA RATE-LIMITING DISTRIBUIDO: Adaptativo según el Modo de Seguridad del WAF
  const authLimit = activeMode === "under_attack" ? 3 : activeMode === "strict" ? 5 : 8;
  const authGetLimit = activeMode === "under_attack" ? 15 : activeMode === "strict" ? 30 : 60;
  const syncLimit = activeMode === "under_attack" ? 15 : activeMode === "strict" ? 25 : 40;
  const adminOpsLimit = activeMode === "under_attack" ? 20 : activeMode === "strict" ? 40 : 80;
  const chatLimit = activeMode === "under_attack" ? 6 : activeMode === "strict" ? 12 : 25;
  const translateLimit = activeMode === "under_attack" ? 20 : activeMode === "strict" ? 40 : 60;
  const submitLimit = activeMode === "under_attack" ? 3 : activeMode === "strict" ? 6 : 10;
  const extractLimit = activeMode === "under_attack" ? 2 : activeMode === "strict" ? 3 : 5;
  const catalogLimit = activeMode === "under_attack" ? 20 : activeMode === "strict" ? 40 : 60;
  const catalogAiLimit = activeMode === "under_attack" ? 4 : activeMode === "strict" ? 8 : 12;
  const publicConfigLimit = activeMode === "under_attack" ? 30 : activeMode === "strict" ? 60 : 120;

  if (pathname === "/api/admin/auth" && method === "GET") {
    const { allowed } = await checkDistributedRateLimit(`auth_GET_${ip}`, authGetLimit, 60);
    if (!allowed) {
      return responderBloqueoWaf(req, {
        ip,
        threatType: "RateLimit",
        reason: `Límite de verificación de sesión excedido (${authGetLimit}/min).`,
        path: pathname,
        userAgent,
        action: "rate_limited",
        status: 429,
      });
    }
  }

  if (
    pathname === "/api/admin/config" ||
    pathname === "/api/admin/firewall" ||
    pathname === "/api/admin/tesis" ||
    pathname === "/api/admin/tesis/harvest" ||
    pathname === "/api/admin/upload" ||
    ((pathname === "/api/cron/noticias-auto" || pathname === "/api/cron/orgullo-auto") &&
      method === "POST")
  ) {
    const { allowed } = await checkDistributedRateLimit(`admin_ops_${ip}`, adminOpsLimit, 60);
    if (!allowed) {
      return responderBloqueoWaf(req, {
        ip,
        threatType: "RateLimit",
        reason: `Límite administrativo excedido (${adminOpsLimit}/min).`,
        path: pathname,
        userAgent,
        action: "rate_limited",
        status: 429,
      });
    }
  }

  if (pathname === "/api/public/config" && method === "GET") {
    const { allowed } = await checkDistributedRateLimit(`pubcfg_${ip}`, publicConfigLimit, 60);
    if (!allowed) {
      return responderBloqueoWaf(req, {
        ip,
        threatType: "RateLimit",
        reason: `Límite de lectura de configuración pública excedido (${publicConfigLimit}/min).`,
        path: pathname,
        userAgent,
        action: "rate_limited",
        status: 429,
      });
    }
  }

  if (pathname === "/api/public/translate" && method === "POST") {
    const { allowed } = await checkDistributedRateLimit(`translate_${ip}`, translateLimit, 60);
    if (!allowed) {
      return responderBloqueoWaf(req, {
        ip,
        threatType: "RateLimit",
        reason: `Límite de traducción excedido (${translateLimit}/min). Modo WAF: ${activeMode}.`,
        path: pathname,
        userAgent,
        action: "rate_limited",
        status: 429,
      });
    }
  }

  if (pathname === "/api/admin/auth" && (method === "POST" || method === "DELETE")) {
    const { allowed } = await checkDistributedRateLimit(`auth_${method}_${ip}`, authLimit, 60);
    if (!allowed) {
      return responderBloqueoWaf(req, {
        ip,
        threatType: "RateLimit",
        reason: `Exceso de peticiones de autenticación (${authLimit}/min). Modo WAF: ${activeMode}.`,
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

  if (pathname === "/api/chat" && method === "POST") {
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
    method === "POST"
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

  if (pathname === "/api/public/tesis/extract" && method === "POST") {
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

  // Rate limit para búsquedas de catálogos públicos (más estricto con aiMode=true o autor/asesor)
  if ((pathname === "/api/public/tesis" || pathname === "/api/public/recursos") && method === "GET") {
    const isExpensive =
      req.nextUrl.searchParams.get("aiMode") === "true" ||
      Boolean(req.nextUrl.searchParams.get("autor")?.trim()) ||
      Boolean(req.nextUrl.searchParams.get("asesor")?.trim());
    const bucket = isExpensive ? `catalog_ai_${ip}` : `catalog_${ip}`;
    const limit = isExpensive ? catalogAiLimit : catalogLimit;
    const { allowed } = await checkDistributedRateLimit(bucket, limit, 60);
    if (!allowed) {
      return responderBloqueoWaf(req, {
        ip,
        threatType: "RateLimit",
        reason: `Límite de búsquedas en catálogo excedido (${limit}/min). Modo WAF: ${activeMode}.`,
        path: pathname,
        userAgent,
        action: "rate_limited",
        status: 429,
      });
    }
  }

  if (
    (pathname === "/api/public/noticias-sync" || pathname === "/api/public/orgullo-sync") &&
    method === "POST"
  ) {
    const { allowed } = await checkDistributedRateLimit(`autosync_${ip}`, 4, 60);
    if (!allowed) {
      return responderBloqueoWaf(req, {
        ip,
        threatType: "RateLimit",
        reason: "Límite de sincronización automática excedido.",
        path: pathname,
        userAgent,
        action: "rate_limited",
        status: 429,
      });
    }
  }

  // 6. Continuar flujo legítimo inyectando cabeceras de auditoría perimetral
  const response = NextResponse.next();
  response.headers.set("X-Firewall-Status", "Active-MATHUB-WAF-v2.2");
  response.headers.set("X-Firewall-Mode", activeMode);
  return response;
}

export default proxy;

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icon.png|apple-touch-icon.png).*)",
  ],
};
