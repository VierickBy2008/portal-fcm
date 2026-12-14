import { NextRequest, NextResponse } from "next/server";
import { getTrustedClientIp } from "@/app/utils/serverSecurity";
import { triggerHoneytokenAlert } from "@/app/utils/honeytokenService";

/**
 * HONEYTOKEN HT-ROUTE-BACKUP-01 (MITRE D3FEND: D3-DO Decoy Object)
 * Endpoint señuelo sin datos reales. Listado en public/robots.txt para atraer
 * escáneres y atacantes en fase de reconocimiento. Cualquier petición dispara
 * alerta crítica inmediata.
 */
function handleDecoyBackup(req: NextRequest) {
  const ip = getTrustedClientIp(req);
  const userAgent = req.headers.get("user-agent") || "";

  const alert = triggerHoneytokenAlert({
    tokenId: "HT-ROUTE-BACKUP-01",
    ip,
    path: `${req.nextUrl.pathname}${req.nextUrl.search}`,
    method: req.method,
    userAgent,
    severity: "CRITICAL",
    details:
      "Intento de acceso al endpoint señuelo de respaldo de base de datos (/api/internal/db-backup).",
  });

  return NextResponse.json(
    {
      ok: false,
      error: "Internal backup snapshot requires valid maintenance token.",
      audit_ref: alert.id,
    },
    {
      status: 401,
      headers: {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    }
  );
}

export async function GET(req: NextRequest) {
  return handleDecoyBackup(req);
}

export async function POST(req: NextRequest) {
  return handleDecoyBackup(req);
}
