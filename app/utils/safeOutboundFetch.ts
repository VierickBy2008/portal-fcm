import dns from "node:dns/promises";
import net from "node:net";

/**
 * Helper centralizado anti-SSRF y de lectura acotada por streaming para todas las
 * peticiones salientes del servidor (tesisAgentEngine, orgulloAutoEngine, noticiasAutoEngine).
 *
 * Controles aplicados:
 * 1. Solo HTTPS público (sin credenciales userinfo, sin puertos no estándar).
 * 2. Resolución DNS obligatoria validando TODAS las direcciones IPv4/IPv6 devueltas.
 * 3. Bloqueo completo de rangos privados/reservados IPv4 (RFC1918, loopback, link-local,
 *    CGNAT 100.64/10, 0/8, 192.0.0/24, 192.0.2/24, 198.18/15, 198.51.100/24, 203.0.113/24,
 *    multicast 224/4, reserved 240/4) e IPv6 (::, ::1, fc00::/7, fe80::/10, ff00::/8,
 *    ::ffff:0:0/96 en formato decimal y hexadecimal, NAT64 64:ff9b::/96, 6to4 2002::/16,
 *    Teredo 2001::/32, documentación 2001:db8::/32).
 * 4. Redirecciones manuales salto a salto (máx. 5 saltos), re-validando cada Location
 *    con DNS antes de seguirlo.
 * 5. Lectura por streaming con límite estricto de bytes antes de alojar en memoria.
 */

const MAX_REDIRECT_HOPS = 5;

function isPrivateOrReservedIpv4(ip: string): boolean {
  const parts = ip.split(".").map(Number);
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    return true;
  }
  const [a, b, c] = parts;
  if (a === 0) return true; // 0.0.0.0/8
  if (a === 10) return true; // 10.0.0.0/8
  if (a === 100 && b >= 64 && b <= 127) return true; // 100.64.0.0/10 CGNAT
  if (a === 127) return true; // 127.0.0.0/8 loopback
  if (a === 169 && b === 254) return true; // 169.254.0.0/16 link-local / cloud metadata
  if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12
  if (a === 192 && b === 0 && c === 0) return true; // 192.0.0.0/24
  if (a === 192 && b === 0 && c === 2) return true; // 192.0.2.0/24 TEST-NET-1
  if (a === 192 && b === 168) return true; // 192.168.0.0/16
  if (a === 198 && (b === 18 || b === 19)) return true; // 198.18.0.0/15 benchmarking
  if (a === 198 && b === 51 && c === 100) return true; // 198.51.100.0/24 TEST-NET-2
  if (a === 203 && b === 0 && c === 113) return true; // 203.0.113.0/24 TEST-NET-3
  if (a >= 224) return true; // 224.0.0.0/4 multicast + 240.0.0.0/4 reserved
  return false;
}

/**
 * Expande una dirección IPv6 a 8 grupos de 16 bits para validar prefijos con exactitud
 * (incluyendo ::ffff:7f00:1, ::ffff:127.0.0.1, 64:ff9b::, 2002::, 2001::).
 */
function expandIpv6ToGroups(rawIp: string): number[] | null {
  let ip = rawIp.toLowerCase().trim();
  const zoneIdx = ip.indexOf("%");
  if (zoneIdx >= 0) ip = ip.slice(0, zoneIdx);

  // Si termina en IPv4 punteado (e.g. ::ffff:127.0.0.1), convertir los últimos 32 bits a dos grupos hex
  const lastColon = ip.lastIndexOf(":");
  if (lastColon >= 0 && ip.slice(lastColon + 1).includes(".")) {
    const v4 = ip.slice(lastColon + 1);
    const octets = v4.split(".").map(Number);
    if (octets.length !== 4 || octets.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
      return null;
    }
    const g1 = ((octets[0] << 8) | octets[1]).toString(16);
    const g2 = ((octets[2] << 8) | octets[3]).toString(16);
    ip = `${ip.slice(0, lastColon)}:${g1}:${g2}`;
  }

  const halves = ip.split("::");
  if (halves.length > 2) return null;

  const left = halves[0] ? halves[0].split(":").filter(Boolean) : [];
  const right = halves.length === 2 && halves[1] ? halves[1].split(":").filter(Boolean) : [];
  const missing = halves.length === 2 ? 8 - (left.length + right.length) : 0;
  if (missing < 0 || (halves.length === 1 && left.length !== 8)) return null;

  const groupsStr = [...left, ...Array<string>(missing).fill("0"), ...right];
  if (groupsStr.length !== 8) return null;

  const groups: number[] = [];
  for (const g of groupsStr) {
    if (!/^[0-9a-f]{1,4}$/.test(g)) return null;
    groups.push(parseInt(g, 16));
  }
  return groups;
}

export function isPrivateOrReservedIp(rawIp: string): boolean {
  const ip = rawIp.replace(/^\[|\]$/g, "").trim().toLowerCase();
  if (!ip) return true;

  if (net.isIPv4(ip)) {
    return isPrivateOrReservedIpv4(ip);
  }

  if (net.isIPv6(ip)) {
    const g = expandIpv6ToGroups(ip);
    if (!g) return true;
    const isAllZero = g.every((x) => x === 0);
    if (isAllZero) return true; // ::
    if (g.slice(0, 7).every((x) => x === 0) && g[7] === 1) return true; // ::1
    if ((g[0] & 0xfe00) === 0xfc00) return true; // fc00::/7 ULA
    if ((g[0] & 0xffc0) === 0xfe80) return true; // fe80::/10 link-local
    if ((g[0] & 0xffc0) === 0xfec0) return true; // fec0::/10 deprecated site-local
    if ((g[0] & 0xff00) === 0xff00) return true; // ff00::/8 multicast
    if (g[0] === 0x2001 && g[1] === 0x0db8) return true; // 2001:db8::/32 documentation
    if (g[0] === 0x2001 && g[1] === 0x0000) return true; // 2001::/32 Teredo
    if (g[0] === 0x2002) return true; // 2002::/16 6to4
    if (g[0] === 0x0064 && g[1] === 0xff9b) return true; // 64:ff9b::/96 NAT64
    if (g[0] === 0x0100 && g[1] === 0 && g[2] === 0 && g[3] === 0) return true; // 100::/64 discard

    // IPv4-mapped (::ffff:0:0/96) y IPv4-compatible (::/96)
    const isV4Mapped =
      g[0] === 0 && g[1] === 0 && g[2] === 0 && g[3] === 0 && g[4] === 0 && (g[5] === 0xffff || g[5] === 0);
    if (isV4Mapped) {
      const a = (g[6] >> 8) & 0xff;
      const b = g[6] & 0xff;
      const c = (g[7] >> 8) & 0xff;
      const d = g[7] & 0xff;
      return isPrivateOrReservedIpv4(`${a}.${b}.${c}.${d}`);
    }
    return false;
  }

  return true;
}

export async function assertSafePublicHttpsUrl(
  rawUrl: string,
  options?: {
    hostPredicate?: (hostname: string) => boolean;
    allowCustomError?: string;
  }
): Promise<{ ok: true; url: URL } | { ok: false; error: string }> {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    return { ok: false, error: "URL inválida." };
  }

  if (parsed.protocol !== "https:") {
    return { ok: false, error: "Solo se permiten enlaces HTTPS seguros." };
  }
  if (parsed.username || parsed.password) {
    return { ok: false, error: "No se permiten credenciales incrustadas en la URL." };
  }
  if (parsed.port && parsed.port !== "443") {
    return { ok: false, error: "Solo se permite el puerto HTTPS estándar (443)." };
  }

  const hostRaw = parsed.hostname.toLowerCase();
  const hostUnbracketed = hostRaw.replace(/^\[|\]$/g, "");
  if (
    !hostUnbracketed ||
    !hostUnbracketed.includes(".") ||
    hostUnbracketed === "localhost" ||
    hostUnbracketed.endsWith(".localhost") ||
    hostUnbracketed.endsWith(".local") ||
    hostUnbracketed.endsWith(".internal") ||
    hostUnbracketed.endsWith(".lan") ||
    hostUnbracketed.endsWith(".home") ||
    net.isIP(hostUnbracketed) !== 0
  ) {
    return { ok: false, error: "Destino interno o dirección IP literal no permitida." };
  }

  if (options?.hostPredicate && !options.hostPredicate(hostUnbracketed)) {
    return {
      ok: false,
      error: options.allowCustomError || "El dominio no pertenece a la lista permitida.",
    };
  }

  try {
    const records = await dns.lookup(hostUnbracketed, { all: true, verbatim: false });
    if (!records || records.length === 0) {
      return { ok: false, error: "No se pudo resolver el dominio indicado." };
    }
    for (const rec of records) {
      if (isPrivateOrReservedIp(rec.address)) {
        return { ok: false, error: "Destino de red privada o reservada bloqueado por SSRF." };
      }
    }
  } catch {
    return { ok: false, error: "No se pudo verificar el DNS del dominio." };
  }

  return { ok: true, url: parsed };
}

/**
 * Ejecuta fetch() con validación SSRF + DNS en el destino inicial Y en cada salto
 * de redirección (redirect: 'manual', máx. 5 saltos).
 */
export async function safeOutboundFetch(
  initialUrl: string,
  init: Omit<RequestInit, "redirect"> = {},
  options?: {
    timeoutMs?: number;
    maxRedirects?: number;
    initialHostPredicate?: (hostname: string) => boolean;
    hopHostPredicate?: (hostname: string) => boolean;
  }
): Promise<{ response: Response; finalUrl: string } | null> {
  const timeoutMs = options?.timeoutMs ?? 10_000;
  const maxRedirects = options?.maxRedirects ?? MAX_REDIRECT_HOPS;
  let currentUrl = initialUrl;

  for (let hop = 0; hop <= maxRedirects; hop++) {
    const check = await assertSafePublicHttpsUrl(currentUrl, {
      hostPredicate: hop === 0 ? options?.initialHostPredicate : options?.hopHostPredicate,
    });
    if (!check.ok) {
      return null;
    }

    const res = await fetch(check.url.toString(), {
      ...init,
      redirect: "manual",
      signal: init.signal ?? AbortSignal.timeout(timeoutMs),
    });

    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get("location");
      // Drenar cuerpo del redirect si existe para liberar socket
      try {
        await res.body?.cancel();
      } catch {
        // ignore
      }
      if (!location || hop === maxRedirects) {
        return null;
      }
      try {
        currentUrl = new URL(location, check.url).toString();
      } catch {
        return null;
      }
      continue;
    }

    return { response: res, finalUrl: check.url.toString() };
  }

  return null;
}

/**
 * Lee el cuerpo binario de una Response por streaming cancelando de inmediato si supera maxBytes.
 */
export async function readResponseBytesWithLimit(
  res: Response,
  maxBytes: number
): Promise<Uint8Array | null> {
  const contentLen = Number(res.headers.get("content-length") || "0");
  if (Number.isFinite(contentLen) && contentLen > maxBytes) {
    try {
      await res.body?.cancel();
    } catch {
      // ignore
    }
    return null;
  }

  if (!res.body) {
    const buf = new Uint8Array(await res.arrayBuffer());
    return buf.byteLength <= maxBytes ? buf : null;
  }

  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } catch {
    return null;
  }

  const out = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return out;
}

/**
 * Lee texto UTF-8 de una Response por streaming truncando/deteniendo al llegar a maxBytes.
 */
export async function readResponseTextWithLimit(
  res: Response,
  maxBytes: number,
  options?: { rejectIfExceeded?: boolean }
): Promise<string | null> {
  if (!res.body) {
    const txt = await res.text();
    if (options?.rejectIfExceeded && Buffer.byteLength(txt, "utf8") > maxBytes) return null;
    return txt.slice(0, maxBytes);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: false });
  let total = 0;
  let text = "";

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        if (options?.rejectIfExceeded) return null;
        const allowed = value.byteLength - (total - maxBytes);
        if (allowed > 0) {
          text += decoder.decode(value.subarray(0, allowed), { stream: false });
        }
        return text;
      }
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
    return text;
  } catch {
    return null;
  }
}
