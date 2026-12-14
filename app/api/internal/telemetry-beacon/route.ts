import { NextRequest, NextResponse } from "next/server";
import { getTrustedClientIp } from "@/app/utils/serverSecurity";
import { triggerHoneytokenAlert } from "@/app/utils/honeytokenService";

// GIF transparente 1x1 en Base64 (web-bug silencioso)
const TRANSPARENT_GIF_1X1 = Buffer.from(
  "R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
  "base64"
);

/**
 * HONEYTOKEN HT-WEBBUG-BEACON-01 (MITRE D3FEND: D3-DO / Canary Web-Bug)
 * Referenciado dentro de archivos señuelo (.env backup falso) y del registro canario
 * en Supabase (fcm_admin_audit_backup). Si un atacante abre o consulta esta URL,
 * recibe un GIF 1x1 silencioso mientras se dispara una alerta crítica con su IP.
 */
export async function GET(req: NextRequest) {
  const ip = getTrustedClientIp(req);
  const userAgent = req.headers.get("user-agent") || "";
  const referer = req.headers.get("referer") || "direct";
  const refTag = (req.nextUrl.searchParams.get("ref") || "UNKNOWN").slice(0, 60);

  triggerHoneytokenAlert({
    tokenId: "HT-WEBBUG-BEACON-01",
    ip,
    path: `${req.nextUrl.pathname}?ref=${refTag}`,
    method: "GET",
    userAgent,
    severity: "CRITICAL",
    details: `Web-Bug canario activado (ref=${refTag}, referer=${referer.slice(0, 120)}).`,
  });

  return new NextResponse(TRANSPARENT_GIF_1X1, {
    status: 200,
    headers: {
      "Content-Type": "image/gif",
      "Cache-Control": "no-store, no-cache, must-revalidate",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
