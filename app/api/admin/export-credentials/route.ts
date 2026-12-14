import { NextRequest, NextResponse } from "next/server";
import { getTrustedClientIp } from "@/app/utils/serverSecurity";
import { triggerHoneytokenAlert } from "@/app/utils/honeytokenService";

/**
 * HONEYTOKEN HT-ROUTE-CREDS-01 (MITRE D3FEND: D3-DO Decoy Object)
 * Endpoint señuelo que aparenta exportar credenciales administrativas.
 * Ningún componente legítimo del portal llama jamás a esta ruta.
 */
function handleDecoyExport(req: NextRequest) {
  const ip = getTrustedClientIp(req);
  const userAgent = req.headers.get("user-agent") || "";

  const alert = triggerHoneytokenAlert({
    tokenId: "HT-ROUTE-CREDS-01",
    ip,
    path: `${req.nextUrl.pathname}${req.nextUrl.search}`,
    method: req.method,
    userAgent,
    severity: "CRITICAL",
    details:
      "Intento de sondeo o acceso al endpoint señuelo de exportación de credenciales (/api/admin/export-credentials).",
  });

  return NextResponse.json(
    {
      ok: false,
      error: "Forbidden: hardware security key required for credential export.",
      incident_id: alert.id,
    },
    {
      status: 403,
      headers: {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    }
  );
}

export async function GET(req: NextRequest) {
  return handleDecoyExport(req);
}

export async function POST(req: NextRequest) {
  return handleDecoyExport(req);
}
