import type { Docente, UniversidadPeru } from "@/app/types/portal";
import { UNIVERSIDADES_PERU } from "@/app/data/universidadesPeruData";

const DOMINIO_A_UNIVERSIDAD_ID: Array<[string, string]> = [
  ["unmsm.edu.pe", "unmsm"],
  ["pucp.edu.pe", "pucp"],
  ["pucp.pe", "pucp"],
  ["ulima.edu.pe", "ulima"],
  ["uni.edu.pe", "uni"],
  ["cayetano.edu.pe", "upch"],
  ["upch.pe", "upch"],
  ["up.edu.pe", "up"],
  ["upc.edu.pe", "upc"],
  ["upc.pe", "upc"],
  ["utec.edu.pe", "utec"],
  ["lamolina.edu.pe", "unalm"],
  ["usil.edu.pe", "usil"],
  ["unsa.edu.pe", "unsa"],
  ["unitru.edu.pe", "unt"],
  ["ucv.edu.pe", "ucv"],
  ["utp.edu.pe", "utp"],
  ["upn.edu.pe", "upn"],
  ["upn.pe", "upn"],
  ["usmp.pe", "usmp"],
  ["urp.edu.pe", "urp"],
  ["continental.edu.pe", "uc"],
  ["esan.edu.pe", "esan"],
  ["unfv.edu.pe", "unfv"],
  ["unac.edu.pe", "unac"],
  ["unsaac.edu.pe", "unsaac"],
];

export function obtenerUniversidadPorId(id?: string): UniversidadPeru | undefined {
  if (!id) return undefined;
  const norm = id.trim().toLowerCase();
  return UNIVERSIDADES_PERU.find(
    (u) => u.id === norm || u.sigla.toLowerCase() === norm || u.nombre.toLowerCase() === norm
  );
}

/**
 * Resuelve la universidad de un docente preservando compatibilidad con
 * registros históricos de Supabase que no incluían `universidad_id`.
 */
export function resolverUniversidadDeDocente(doc: Docente): UniversidadPeru {
  const porId = obtenerUniversidadPorId(doc.universidad_id);
  if (porId) return porId;

  const porNombre = obtenerUniversidadPorId(doc.universidad);
  if (porNombre) return porNombre;

  const correo = (doc.correo || "").trim().toLowerCase();
  const atIdx = correo.lastIndexOf("@");
  const dominioCorreo = atIdx >= 0 ? correo.slice(atIdx + 1) : "";
  if (dominioCorreo) {
    for (const [dominio, univId] of DOMINIO_A_UNIVERSIDAD_ID) {
      if (dominioCorreo === dominio || dominioCorreo.endsWith(`.${dominio}`)) {
        const encontrada = UNIVERSIDADES_PERU.find((u) => u.id === univId);
        if (encontrada) return encontrada;
      }
    }
  }

  return UNIVERSIDADES_PERU[0]; // UNMSM como respaldo para registros legados
}
