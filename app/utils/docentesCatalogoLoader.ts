import type { Docente } from "@/app/types/portal";
import { resolverUniversidadDeDocente } from "@/app/utils/docenteHelpers";

let cacheCatalogo: Docente[] | null = null;
let promesaEnCurso: Promise<Docente[]> | null = null;

function extraerOrcidId(url?: string): string {
  if (!url) return "";
  const m = url.match(/(\d{4}-\d{4}-\d{4}-\d{3}[\dX])/i);
  return m ? m[1].toUpperCase() : "";
}

function normalizarNombre(nombre: string): string {
  return (nombre || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .sort()
    .join(" ");
}

/**
 * Carga una sola vez el catálogo estático verificado (ORCID + OpenAlex)
 * sin inflar Supabase `portal_config` ni `localStorage`.
 */
export async function cargarDocentesVerificados(): Promise<Docente[]> {
  if (cacheCatalogo) return cacheCatalogo;
  if (promesaEnCurso) return promesaEnCurso;

  promesaEnCurso = fetch("/data/docentes-verificados.json?v=20261224-cursos", {
    cache: "no-cache",
  })
    .then(async (res) => {
      if (!res.ok) return [];
      const data = await res.json();
      if (!Array.isArray(data)) return [];
      cacheCatalogo = data as Docente[];
      return cacheCatalogo;
    })
    .catch(() => [])
    .finally(() => {
      promesaEnCurso = null;
    });

  return promesaEnCurso;
}

/**
 * Combina los docentes editables del CMS (Supabase) con el catálogo verificado
 * externo, dando siempre prioridad a los registros del CMS en caso de coincidencia.
 */
export function combinarDocentesConCatalogo(
  docentesCms: Docente[],
  docentesExternos: Docente[]
): Docente[] {
  if (!docentesExternos.length) return docentesCms;

  const orcidsVistos = new Set<string>();
  const nombresUnivVistos = new Set<string>();

  for (const doc of docentesCms) {
    const oid = extraerOrcidId(doc.orcid_url);
    if (oid) orcidsVistos.add(oid);
    const uid = resolverUniversidadDeDocente(doc).id;
    nombresUnivVistos.add(`${uid}::${normalizarNombre(doc.nombre_completo)}`);
  }

  const extras: Docente[] = [];
  for (const ext of docentesExternos) {
    const oid = extraerOrcidId(ext.orcid_url);
    const uid = ext.universidad_id || resolverUniversidadDeDocente(ext).id;
    const keyNombre = `${uid}::${normalizarNombre(ext.nombre_completo)}`;
    if ((oid && orcidsVistos.has(oid)) || nombresUnivVistos.has(keyNombre)) {
      continue;
    }
    if (oid) orcidsVistos.add(oid);
    nombresUnivVistos.add(keyNombre);
    extras.push(ext);
  }

  return [...docentesCms, ...extras];
}

export function formatearNombreDocente(doc: Pick<Docente, "grado_academico" | "nombre_completo">): string {
  return doc.grado_academico
    ? `${doc.grado_academico} ${doc.nombre_completo}`.trim()
    : doc.nombre_completo.trim();
}
