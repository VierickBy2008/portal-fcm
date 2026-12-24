export interface MallaExternaMeta {
  total_cursos: number;
  plan_anio: string;
  archivo: string;
  creditos_publicados: boolean;
}

/**
 * Índice ligero de mallas curriculares verificadas (alojadas como JSON estáticos
 * bajo public/data/mallas/ para no inflar el bundle de JavaScript).
 * Clave: "${carreraId}::${universidadId}".
 */
export const MALLAS_EXTERNAS_INDEX: Record<string, MallaExternaMeta> = {
  "administracion-de-turismo::ucv": {
    "total_cursos": 47,
    "plan_anio": "2026",
    "archivo": "/data/mallas/administracion-de-turismo__ucv.json",
    "creditos_publicados": false
  },
  "administracion-de-turismo::unfv": {
    "total_cursos": 75,
    "plan_anio": "2025",
    "archivo": "/data/mallas/administracion-de-turismo__unfv.json",
    "creditos_publicados": true
  },
  "administracion-de-turismo::unsa": {
    "total_cursos": 82,
    "plan_anio": "2025",
    "archivo": "/data/mallas/administracion-de-turismo__unsa.json",
    "creditos_publicados": true
  },
  "administracion-de-turismo::upn": {
    "total_cursos": 67,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/administracion-de-turismo__upn.json",
    "creditos_publicados": false
  },
  "administracion-de-turismo::utp": {
    "total_cursos": 50,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/administracion-de-turismo__utp.json",
    "creditos_publicados": false
  },
  "administracion-negocios-internacionales::esan": {
    "total_cursos": 72,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/administracion-negocios-internacionales__esan.json",
    "creditos_publicados": true
  },
  "administracion-negocios-internacionales::ucv": {
    "total_cursos": 46,
    "plan_anio": "2026",
    "archivo": "/data/mallas/administracion-negocios-internacionales__ucv.json",
    "creditos_publicados": false
  },
  "administracion-negocios-internacionales::unfv": {
    "total_cursos": 64,
    "plan_anio": "2025",
    "archivo": "/data/mallas/administracion-negocios-internacionales__unfv.json",
    "creditos_publicados": true
  },
  "administracion-negocios-internacionales::upn": {
    "total_cursos": 69,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/administracion-negocios-internacionales__upn.json",
    "creditos_publicados": false
  },
  "administracion-negocios-internacionales::urp": {
    "total_cursos": 36,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/administracion-negocios-internacionales__urp.json",
    "creditos_publicados": true
  },
  "administracion-negocios-internacionales::utp": {
    "total_cursos": 54,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/administracion-negocios-internacionales__utp.json",
    "creditos_publicados": false
  },
  "administracion::esan": {
    "total_cursos": 51,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/administracion__esan.json",
    "creditos_publicados": true
  },
  "administracion::ucv": {
    "total_cursos": 46,
    "plan_anio": "2026",
    "archivo": "/data/mallas/administracion__ucv.json",
    "creditos_publicados": false
  },
  "administracion::ulima": {
    "total_cursos": 86,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/administracion__ulima.json",
    "creditos_publicados": false
  },
  "administracion::unac": {
    "total_cursos": 41,
    "plan_anio": "2023",
    "archivo": "/data/mallas/administracion__unac.json",
    "creditos_publicados": true
  },
  "administracion::unsa": {
    "total_cursos": 74,
    "plan_anio": "2025",
    "archivo": "/data/mallas/administracion__unsa.json",
    "creditos_publicados": true
  },
  "administracion::upch": {
    "total_cursos": 83,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/administracion__upch.json",
    "creditos_publicados": false
  },
  "administracion::upn": {
    "total_cursos": 67,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/administracion__upn.json",
    "creditos_publicados": false
  },
  "administracion::usmp": {
    "total_cursos": 69,
    "plan_anio": "2024",
    "archivo": "/data/mallas/administracion__usmp.json",
    "creditos_publicados": true
  },
  "administracion::utec": {
    "total_cursos": 63,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/administracion__utec.json",
    "creditos_publicados": true
  },
  "administracion::utp": {
    "total_cursos": 54,
    "plan_anio": "02-2024",
    "archivo": "/data/mallas/administracion__utp.json",
    "creditos_publicados": true
  },
  "antropologia::unfv": {
    "total_cursos": 75,
    "plan_anio": "2025",
    "archivo": "/data/mallas/antropologia__unfv.json",
    "creditos_publicados": true
  },
  "antropologia::unsa": {
    "total_cursos": 73,
    "plan_anio": "2025",
    "archivo": "/data/mallas/antropologia__unsa.json",
    "creditos_publicados": true
  },
  "arqueologia::unfv": {
    "total_cursos": 69,
    "plan_anio": "2025",
    "archivo": "/data/mallas/arqueologia__unfv.json",
    "creditos_publicados": true
  },
  "arquitectura-y-urbanismo::ucv": {
    "total_cursos": 46,
    "plan_anio": "2026",
    "archivo": "/data/mallas/arquitectura-y-urbanismo__ucv.json",
    "creditos_publicados": false
  },
  "arquitectura-y-urbanismo::ulima": {
    "total_cursos": 73,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/arquitectura-y-urbanismo__ulima.json",
    "creditos_publicados": false
  },
  "arquitectura-y-urbanismo::unfv": {
    "total_cursos": 81,
    "plan_anio": "2025",
    "archivo": "/data/mallas/arquitectura-y-urbanismo__unfv.json",
    "creditos_publicados": true
  },
  "arquitectura-y-urbanismo::unsa": {
    "total_cursos": 81,
    "plan_anio": "2025",
    "archivo": "/data/mallas/arquitectura-y-urbanismo__unsa.json",
    "creditos_publicados": true
  },
  "arquitectura-y-urbanismo::upn": {
    "total_cursos": 57,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/arquitectura-y-urbanismo__upn.json",
    "creditos_publicados": false
  },
  "arquitectura-y-urbanismo::urp": {
    "total_cursos": 69,
    "plan_anio": "2024-I",
    "archivo": "/data/mallas/arquitectura-y-urbanismo__urp.json",
    "creditos_publicados": true
  },
  "arquitectura-y-urbanismo::utp": {
    "total_cursos": 57,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/arquitectura-y-urbanismo__utp.json",
    "creditos_publicados": false
  },
  "arte::unsa": {
    "total_cursos": 328,
    "plan_anio": "2025",
    "archivo": "/data/mallas/arte__unsa.json",
    "creditos_publicados": true
  },
  "ciencia-de-la-computacion-fisi::esan": {
    "total_cursos": 67,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ciencia-de-la-computacion-fisi__esan.json",
    "creditos_publicados": true
  },
  "ciencia-de-la-computacion-fisi::pucp": {
    "total_cursos": 76,
    "plan_anio": "2024-1",
    "archivo": "/data/mallas/ciencia-de-la-computacion-fisi__pucp.json",
    "creditos_publicados": true
  },
  "ciencia-de-la-computacion-fisi::uni": {
    "total_cursos": 44,
    "plan_anio": "2027",
    "archivo": "/data/mallas/ciencia-de-la-computacion-fisi__uni.json",
    "creditos_publicados": true
  },
  "ciencia-de-la-computacion-fisi::unsa": {
    "total_cursos": 66,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ciencia-de-la-computacion-fisi__unsa.json",
    "creditos_publicados": true
  },
  "ciencia-de-la-computacion-fisi::upc": {
    "total_cursos": 45,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ciencia-de-la-computacion-fisi__upc.json",
    "creditos_publicados": true
  },
  "ciencia-de-la-computacion-fisi::utec": {
    "total_cursos": 58,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ciencia-de-la-computacion-fisi__utec.json",
    "creditos_publicados": true
  },
  "ciencia-de-los-alimentos::unac": {
    "total_cursos": 64,
    "plan_anio": "2023",
    "archivo": "/data/mallas/ciencia-de-los-alimentos__unac.json",
    "creditos_publicados": true
  },
  "ciencia-de-los-alimentos::unalm": {
    "total_cursos": 60,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ciencia-de-los-alimentos__unalm.json",
    "creditos_publicados": true
  },
  "ciencia-de-los-alimentos::unfv": {
    "total_cursos": 74,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ciencia-de-los-alimentos__unfv.json",
    "creditos_publicados": true
  },
  "ciencia-de-los-alimentos::unsa": {
    "total_cursos": 72,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ciencia-de-los-alimentos__unsa.json",
    "creditos_publicados": true
  },
  "ciencia-politica::unfv": {
    "total_cursos": 80,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ciencia-politica__unfv.json",
    "creditos_publicados": true
  },
  "ciencias-biologicas::unfv": {
    "total_cursos": 82,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ciencias-biologicas__unfv.json",
    "creditos_publicados": true
  },
  "ciencias-biologicas::unsa": {
    "total_cursos": 86,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ciencias-biologicas__unsa.json",
    "creditos_publicados": true
  },
  "ciencias-biologicas::upch": {
    "total_cursos": 53,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ciencias-biologicas__upch.json",
    "creditos_publicados": false
  },
  "ciencias-biologicas::urp": {
    "total_cursos": 81,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ciencias-biologicas__urp.json",
    "creditos_publicados": true
  },
  "computacion-cientifica::esan": {
    "total_cursos": 67,
    "plan_anio": "2025",
    "archivo": "/data/mallas/computacion-cientifica__esan.json",
    "creditos_publicados": true
  },
  "computacion-cientifica::pucp": {
    "total_cursos": 76,
    "plan_anio": "2024-1",
    "archivo": "/data/mallas/computacion-cientifica__pucp.json",
    "creditos_publicados": true
  },
  "computacion-cientifica::uni": {
    "total_cursos": 44,
    "plan_anio": "2027",
    "archivo": "/data/mallas/computacion-cientifica__uni.json",
    "creditos_publicados": true
  },
  "computacion-cientifica::unsa": {
    "total_cursos": 66,
    "plan_anio": "2025",
    "archivo": "/data/mallas/computacion-cientifica__unsa.json",
    "creditos_publicados": true
  },
  "computacion-cientifica::upc": {
    "total_cursos": 45,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/computacion-cientifica__upc.json",
    "creditos_publicados": true
  },
  "computacion-cientifica::utec": {
    "total_cursos": 58,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/computacion-cientifica__utec.json",
    "creditos_publicados": true
  },
  "comunicacion-social::esan": {
    "total_cursos": 73,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/comunicacion-social__esan.json",
    "creditos_publicados": true
  },
  "comunicacion-social::ucv": {
    "total_cursos": 46,
    "plan_anio": "2026",
    "archivo": "/data/mallas/comunicacion-social__ucv.json",
    "creditos_publicados": false
  },
  "comunicacion-social::ulima": {
    "total_cursos": 118,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/comunicacion-social__ulima.json",
    "creditos_publicados": false
  },
  "comunicacion-social::unfv": {
    "total_cursos": 72,
    "plan_anio": "2025",
    "archivo": "/data/mallas/comunicacion-social__unfv.json",
    "creditos_publicados": true
  },
  "comunicacion-social::unsa": {
    "total_cursos": 129,
    "plan_anio": "2025",
    "archivo": "/data/mallas/comunicacion-social__unsa.json",
    "creditos_publicados": true
  },
  "comunicacion-social::upn": {
    "total_cursos": 65,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/comunicacion-social__upn.json",
    "creditos_publicados": false
  },
  "comunicacion-social::utp": {
    "total_cursos": 56,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/comunicacion-social__utp.json",
    "creditos_publicados": false
  },
  "contabilidad::esan": {
    "total_cursos": 65,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/contabilidad__esan.json",
    "creditos_publicados": false
  },
  "contabilidad::ucv": {
    "total_cursos": 46,
    "plan_anio": "2026",
    "archivo": "/data/mallas/contabilidad__ucv.json",
    "creditos_publicados": false
  },
  "contabilidad::unac": {
    "total_cursos": 58,
    "plan_anio": "2026",
    "archivo": "/data/mallas/contabilidad__unac.json",
    "creditos_publicados": true
  },
  "contabilidad::unfv": {
    "total_cursos": 69,
    "plan_anio": "2025",
    "archivo": "/data/mallas/contabilidad__unfv.json",
    "creditos_publicados": true
  },
  "contabilidad::unsa": {
    "total_cursos": 73,
    "plan_anio": "2025",
    "archivo": "/data/mallas/contabilidad__unsa.json",
    "creditos_publicados": true
  },
  "contabilidad::upn": {
    "total_cursos": 67,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/contabilidad__upn.json",
    "creditos_publicados": false
  },
  "contabilidad::urp": {
    "total_cursos": 61,
    "plan_anio": "2015-II",
    "archivo": "/data/mallas/contabilidad__urp.json",
    "creditos_publicados": true
  },
  "contabilidad::utp": {
    "total_cursos": 54,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/contabilidad__utp.json",
    "creditos_publicados": false
  },
  "derecho::esan": {
    "total_cursos": 78,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/derecho__esan.json",
    "creditos_publicados": false
  },
  "derecho::ucv": {
    "total_cursos": 54,
    "plan_anio": "2026",
    "archivo": "/data/mallas/derecho__ucv.json",
    "creditos_publicados": false
  },
  "derecho::ulima": {
    "total_cursos": 122,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/derecho__ulima.json",
    "creditos_publicados": false
  },
  "derecho::unfv": {
    "total_cursos": 79,
    "plan_anio": "2025",
    "archivo": "/data/mallas/derecho__unfv.json",
    "creditos_publicados": true
  },
  "derecho::unsa": {
    "total_cursos": 116,
    "plan_anio": "2025",
    "archivo": "/data/mallas/derecho__unsa.json",
    "creditos_publicados": true
  },
  "derecho::unsaac": {
    "total_cursos": 91,
    "plan_anio": "2025",
    "archivo": "/data/mallas/derecho__unsaac.json",
    "creditos_publicados": true
  },
  "derecho::unt": {
    "total_cursos": 161,
    "plan_anio": "2021",
    "archivo": "/data/mallas/derecho__unt.json",
    "creditos_publicados": true
  },
  "derecho::upn": {
    "total_cursos": 69,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/derecho__upn.json",
    "creditos_publicados": false
  },
  "derecho::usil": {
    "total_cursos": 53,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/derecho__usil.json",
    "creditos_publicados": false
  },
  "derecho::utp": {
    "total_cursos": 50,
    "plan_anio": "02-2025",
    "archivo": "/data/mallas/derecho__utp.json",
    "creditos_publicados": true
  },
  "economia::ucv": {
    "total_cursos": 46,
    "plan_anio": "2026",
    "archivo": "/data/mallas/economia__ucv.json",
    "creditos_publicados": false
  },
  "economia::unac": {
    "total_cursos": 44,
    "plan_anio": "2023",
    "archivo": "/data/mallas/economia__unac.json",
    "creditos_publicados": true
  },
  "economia::uni": {
    "total_cursos": 90,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/economia__uni.json",
    "creditos_publicados": true
  },
  "economia::unsa": {
    "total_cursos": 64,
    "plan_anio": "2025",
    "archivo": "/data/mallas/economia__unsa.json",
    "creditos_publicados": true
  },
  "economia::upn": {
    "total_cursos": 66,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/economia__upn.json",
    "creditos_publicados": false
  },
  "economia::urp": {
    "total_cursos": 37,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/economia__urp.json",
    "creditos_publicados": true
  },
  "economia::utp": {
    "total_cursos": 53,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/economia__utp.json",
    "creditos_publicados": false
  },
  "educacion-inicial::ucv": {
    "total_cursos": 46,
    "plan_anio": "2026",
    "archivo": "/data/mallas/educacion-inicial__ucv.json",
    "creditos_publicados": false
  },
  "educacion-inicial::upch": {
    "total_cursos": 68,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/educacion-inicial__upch.json",
    "creditos_publicados": false
  },
  "educacion-inicial::utp": {
    "total_cursos": 56,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/educacion-inicial__utp.json",
    "creditos_publicados": false
  },
  "educacion-primaria::ucv": {
    "total_cursos": 46,
    "plan_anio": "2026",
    "archivo": "/data/mallas/educacion-primaria__ucv.json",
    "creditos_publicados": false
  },
  "educacion-primaria::upch": {
    "total_cursos": 67,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/educacion-primaria__upch.json",
    "creditos_publicados": false
  },
  "educacion-primaria::utp": {
    "total_cursos": 55,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/educacion-primaria__utp.json",
    "creditos_publicados": false
  },
  "educacion-secundaria::unfv": {
    "total_cursos": 72,
    "plan_anio": "2025",
    "archivo": "/data/mallas/educacion-secundaria__unfv.json",
    "creditos_publicados": true
  },
  "enfermeria::ucv": {
    "total_cursos": 46,
    "plan_anio": "2026",
    "archivo": "/data/mallas/enfermeria__ucv.json",
    "creditos_publicados": false
  },
  "enfermeria::unac": {
    "total_cursos": 34,
    "plan_anio": "2022",
    "archivo": "/data/mallas/enfermeria__unac.json",
    "creditos_publicados": true
  },
  "enfermeria::unsa": {
    "total_cursos": 64,
    "plan_anio": "2025",
    "archivo": "/data/mallas/enfermeria__unsa.json",
    "creditos_publicados": true
  },
  "enfermeria::upch": {
    "total_cursos": 46,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/enfermeria__upch.json",
    "creditos_publicados": false
  },
  "enfermeria::upn": {
    "total_cursos": 64,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/enfermeria__upn.json",
    "creditos_publicados": false
  },
  "enfermeria::utp": {
    "total_cursos": 48,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/enfermeria__utp.json",
    "creditos_publicados": false
  },
  "estadistica::unfv": {
    "total_cursos": 81,
    "plan_anio": "2025",
    "archivo": "/data/mallas/estadistica__unfv.json",
    "creditos_publicados": true
  },
  "estadistica::uni": {
    "total_cursos": 79,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/estadistica__uni.json",
    "creditos_publicados": true
  },
  "farmacia-y-bioquimica::upch": {
    "total_cursos": 61,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/farmacia-y-bioquimica__upch.json",
    "creditos_publicados": false
  },
  "farmacia-y-bioquimica::upn": {
    "total_cursos": 64,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/farmacia-y-bioquimica__upn.json",
    "creditos_publicados": false
  },
  "farmacia-y-bioquimica::utp": {
    "total_cursos": 56,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/farmacia-y-bioquimica__utp.json",
    "creditos_publicados": false
  },
  "filosofia::unfv": {
    "total_cursos": 49,
    "plan_anio": "2025",
    "archivo": "/data/mallas/filosofia__unfv.json",
    "creditos_publicados": true
  },
  "filosofia::unsa": {
    "total_cursos": 80,
    "plan_anio": "2025",
    "archivo": "/data/mallas/filosofia__unsa.json",
    "creditos_publicados": true
  },
  "fisica::pucp": {
    "total_cursos": 35,
    "plan_anio": "2025",
    "archivo": "/data/mallas/fisica__pucp.json",
    "creditos_publicados": true
  },
  "fisica::unac": {
    "total_cursos": 46,
    "plan_anio": "2023",
    "archivo": "/data/mallas/fisica__unac.json",
    "creditos_publicados": true
  },
  "fisica::unfv": {
    "total_cursos": 73,
    "plan_anio": "2025",
    "archivo": "/data/mallas/fisica__unfv.json",
    "creditos_publicados": true
  },
  "fisica::uni": {
    "total_cursos": 61,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/fisica__uni.json",
    "creditos_publicados": true
  },
  "fisica::unsa": {
    "total_cursos": 68,
    "plan_anio": "2025",
    "archivo": "/data/mallas/fisica__unsa.json",
    "creditos_publicados": true
  },
  "fisica::utec": {
    "total_cursos": 54,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/fisica__utec.json",
    "creditos_publicados": true
  },
  "historia::unfv": {
    "total_cursos": 75,
    "plan_anio": "2025",
    "archivo": "/data/mallas/historia__unfv.json",
    "creditos_publicados": true
  },
  "historia::unsa": {
    "total_cursos": 71,
    "plan_anio": "2025",
    "archivo": "/data/mallas/historia__unsa.json",
    "creditos_publicados": true
  },
  "ingenieria-agroindustrial::ucv": {
    "total_cursos": 46,
    "plan_anio": "2026",
    "archivo": "/data/mallas/ingenieria-agroindustrial__ucv.json",
    "creditos_publicados": false
  },
  "ingenieria-agroindustrial::unfv": {
    "total_cursos": 76,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-agroindustrial__unfv.json",
    "creditos_publicados": true
  },
  "ingenieria-agroindustrial::upn": {
    "total_cursos": 69,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-agroindustrial__upn.json",
    "creditos_publicados": false
  },
  "ingenieria-ambiental::pucp": {
    "total_cursos": 81,
    "plan_anio": "2026-1",
    "archivo": "/data/mallas/ingenieria-ambiental__pucp.json",
    "creditos_publicados": true
  },
  "ingenieria-ambiental::ucv": {
    "total_cursos": 46,
    "plan_anio": "2026",
    "archivo": "/data/mallas/ingenieria-ambiental__ucv.json",
    "creditos_publicados": false
  },
  "ingenieria-ambiental::unfv": {
    "total_cursos": 79,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-ambiental__unfv.json",
    "creditos_publicados": true
  },
  "ingenieria-ambiental::uni": {
    "total_cursos": 102,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-ambiental__uni.json",
    "creditos_publicados": true
  },
  "ingenieria-ambiental::unsa": {
    "total_cursos": 67,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-ambiental__unsa.json",
    "creditos_publicados": true
  },
  "ingenieria-ambiental::upch": {
    "total_cursos": 66,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-ambiental__upch.json",
    "creditos_publicados": false
  },
  "ingenieria-ambiental::upn": {
    "total_cursos": 70,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-ambiental__upn.json",
    "creditos_publicados": false
  },
  "ingenieria-ambiental::usil": {
    "total_cursos": 58,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-ambiental__usil.json",
    "creditos_publicados": false
  },
  "ingenieria-ambiental::utec": {
    "total_cursos": 58,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-ambiental__utec.json",
    "creditos_publicados": true
  },
  "ingenieria-ambiental::utp": {
    "total_cursos": 69,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-ambiental__utp.json",
    "creditos_publicados": false
  },
  "ingenieria-biomedica::upch": {
    "total_cursos": 69,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-biomedica__upch.json",
    "creditos_publicados": false
  },
  "ingenieria-biomedica::upn": {
    "total_cursos": 74,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-biomedica__upn.json",
    "creditos_publicados": false
  },
  "ingenieria-biomedica::utec": {
    "total_cursos": 60,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-biomedica__utec.json",
    "creditos_publicados": true
  },
  "ingenieria-biomedica::utp": {
    "total_cursos": 72,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-biomedica__utp.json",
    "creditos_publicados": false
  },
  "ingenieria-civil::pucp": {
    "total_cursos": 176,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-civil__pucp.json",
    "creditos_publicados": true
  },
  "ingenieria-civil::ucv": {
    "total_cursos": 46,
    "plan_anio": "2026",
    "archivo": "/data/mallas/ingenieria-civil__ucv.json",
    "creditos_publicados": false
  },
  "ingenieria-civil::unfv": {
    "total_cursos": 70,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-civil__unfv.json",
    "creditos_publicados": true
  },
  "ingenieria-civil::uni": {
    "total_cursos": 62,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-civil__uni.json",
    "creditos_publicados": true
  },
  "ingenieria-civil::unsa": {
    "total_cursos": 79,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-civil__unsa.json",
    "creditos_publicados": true
  },
  "ingenieria-civil::upc": {
    "total_cursos": 47,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-civil__upc.json",
    "creditos_publicados": true
  },
  "ingenieria-civil::upn": {
    "total_cursos": 70,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-civil__upn.json",
    "creditos_publicados": false
  },
  "ingenieria-civil::urp": {
    "total_cursos": 79,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-civil__urp.json",
    "creditos_publicados": true
  },
  "ingenieria-civil::utec": {
    "total_cursos": 57,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-civil__utec.json",
    "creditos_publicados": true
  },
  "ingenieria-civil::utp": {
    "total_cursos": 71,
    "plan_anio": "02-2024",
    "archivo": "/data/mallas/ingenieria-civil__utp.json",
    "creditos_publicados": true
  },
  "ingenieria-de-minas::ucv": {
    "total_cursos": 46,
    "plan_anio": "2026",
    "archivo": "/data/mallas/ingenieria-de-minas__ucv.json",
    "creditos_publicados": false
  },
  "ingenieria-de-minas::uni": {
    "total_cursos": 79,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-de-minas__uni.json",
    "creditos_publicados": true
  },
  "ingenieria-de-minas::unsa": {
    "total_cursos": 98,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-de-minas__unsa.json",
    "creditos_publicados": true
  },
  "ingenieria-de-minas::upn": {
    "total_cursos": 71,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-de-minas__upn.json",
    "creditos_publicados": false
  },
  "ingenieria-de-minas::utp": {
    "total_cursos": 69,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-de-minas__utp.json",
    "creditos_publicados": false
  },
  "ingenieria-de-sistemas::esan": {
    "total_cursos": 56,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-de-sistemas__esan.json",
    "creditos_publicados": false
  },
  "ingenieria-de-sistemas::pucp": {
    "total_cursos": 76,
    "plan_anio": "2024-1",
    "archivo": "/data/mallas/ingenieria-de-sistemas__pucp.json",
    "creditos_publicados": true
  },
  "ingenieria-de-sistemas::ucv": {
    "total_cursos": 46,
    "plan_anio": "2026",
    "archivo": "/data/mallas/ingenieria-de-sistemas__ucv.json",
    "creditos_publicados": false
  },
  "ingenieria-de-sistemas::ulima": {
    "total_cursos": 74,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-de-sistemas__ulima.json",
    "creditos_publicados": false
  },
  "ingenieria-de-sistemas::unac": {
    "total_cursos": 52,
    "plan_anio": "2023",
    "archivo": "/data/mallas/ingenieria-de-sistemas__unac.json",
    "creditos_publicados": true
  },
  "ingenieria-de-sistemas::unfv": {
    "total_cursos": 60,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-de-sistemas__unfv.json",
    "creditos_publicados": true
  },
  "ingenieria-de-sistemas::uni": {
    "total_cursos": 98,
    "plan_anio": "2018",
    "archivo": "/data/mallas/ingenieria-de-sistemas__uni.json",
    "creditos_publicados": false
  },
  "ingenieria-de-sistemas::unsa": {
    "total_cursos": 87,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-de-sistemas__unsa.json",
    "creditos_publicados": true
  },
  "ingenieria-de-sistemas::upch": {
    "total_cursos": 71,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-de-sistemas__upch.json",
    "creditos_publicados": false
  },
  "ingenieria-de-sistemas::upn": {
    "total_cursos": 73,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-de-sistemas__upn.json",
    "creditos_publicados": false
  },
  "ingenieria-de-sistemas::utec": {
    "total_cursos": 59,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-de-sistemas__utec.json",
    "creditos_publicados": true
  },
  "ingenieria-de-sistemas::utp": {
    "total_cursos": 68,
    "plan_anio": "01-2023",
    "archivo": "/data/mallas/ingenieria-de-sistemas__utp.json",
    "creditos_publicados": true
  },
  "ingenieria-de-software::pucp": {
    "total_cursos": 76,
    "plan_anio": "2024-1",
    "archivo": "/data/mallas/ingenieria-de-software__pucp.json",
    "creditos_publicados": true
  },
  "ingenieria-de-software::ucv": {
    "total_cursos": 46,
    "plan_anio": "2026",
    "archivo": "/data/mallas/ingenieria-de-software__ucv.json",
    "creditos_publicados": false
  },
  "ingenieria-de-software::ulima": {
    "total_cursos": 74,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-de-software__ulima.json",
    "creditos_publicados": false
  },
  "ingenieria-de-software::uni": {
    "total_cursos": 89,
    "plan_anio": "2021",
    "archivo": "/data/mallas/ingenieria-de-software__uni.json",
    "creditos_publicados": true
  },
  "ingenieria-de-software::upc": {
    "total_cursos": 44,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-de-software__upc.json",
    "creditos_publicados": true
  },
  "ingenieria-de-software::upn": {
    "total_cursos": 72,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-de-software__upn.json",
    "creditos_publicados": false
  },
  "ingenieria-de-software::utec": {
    "total_cursos": 58,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-de-software__utec.json",
    "creditos_publicados": true
  },
  "ingenieria-de-software::utp": {
    "total_cursos": 69,
    "plan_anio": "02-2025",
    "archivo": "/data/mallas/ingenieria-de-software__utp.json",
    "creditos_publicados": true
  },
  "ingenieria-de-telecomunicaciones::pucp": {
    "total_cursos": 49,
    "plan_anio": "2022-2",
    "archivo": "/data/mallas/ingenieria-de-telecomunicaciones__pucp.json",
    "creditos_publicados": true
  },
  "ingenieria-de-telecomunicaciones::unfv": {
    "total_cursos": 75,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-de-telecomunicaciones__unfv.json",
    "creditos_publicados": true
  },
  "ingenieria-de-telecomunicaciones::uni": {
    "total_cursos": 79,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-de-telecomunicaciones__uni.json",
    "creditos_publicados": true
  },
  "ingenieria-de-telecomunicaciones::unsa": {
    "total_cursos": 88,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-de-telecomunicaciones__unsa.json",
    "creditos_publicados": true
  },
  "ingenieria-de-telecomunicaciones::utp": {
    "total_cursos": 71,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-de-telecomunicaciones__utp.json",
    "creditos_publicados": false
  },
  "ingenieria-de-transportes-y-sistemas-ferroviarios::unfv": {
    "total_cursos": 78,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-de-transportes-y-sistemas-ferroviarios__unfv.json",
    "creditos_publicados": true
  },
  "ingenieria-electrica::ucv": {
    "total_cursos": 46,
    "plan_anio": "2026",
    "archivo": "/data/mallas/ingenieria-electrica__ucv.json",
    "creditos_publicados": false
  },
  "ingenieria-electrica::unac": {
    "total_cursos": 75,
    "plan_anio": "2023",
    "archivo": "/data/mallas/ingenieria-electrica__unac.json",
    "creditos_publicados": true
  },
  "ingenieria-electrica::uni": {
    "total_cursos": 71,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-electrica__uni.json",
    "creditos_publicados": true
  },
  "ingenieria-electrica::unsa": {
    "total_cursos": 68,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-electrica__unsa.json",
    "creditos_publicados": true
  },
  "ingenieria-electrica::utec": {
    "total_cursos": 57,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-electrica__utec.json",
    "creditos_publicados": true
  },
  "ingenieria-electrica::utp": {
    "total_cursos": 70,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-electrica__utp.json",
    "creditos_publicados": false
  },
  "ingenieria-electronica::unac": {
    "total_cursos": 82,
    "plan_anio": "2023",
    "archivo": "/data/mallas/ingenieria-electronica__unac.json",
    "creditos_publicados": true
  },
  "ingenieria-electronica::uni": {
    "total_cursos": 82,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-electronica__uni.json",
    "creditos_publicados": true
  },
  "ingenieria-electronica::unsa": {
    "total_cursos": 115,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-electronica__unsa.json",
    "creditos_publicados": true
  },
  "ingenieria-electronica::upn": {
    "total_cursos": 75,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-electronica__upn.json",
    "creditos_publicados": false
  },
  "ingenieria-electronica::utec": {
    "total_cursos": 57,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-electronica__utec.json",
    "creditos_publicados": true
  },
  "ingenieria-electronica::utp": {
    "total_cursos": 74,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-electronica__utp.json",
    "creditos_publicados": false
  },
  "ingenieria-geografica::unfv": {
    "total_cursos": 75,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-geografica__unfv.json",
    "creditos_publicados": true
  },
  "ingenieria-geologica::pucp": {
    "total_cursos": 47,
    "plan_anio": "2024",
    "archivo": "/data/mallas/ingenieria-geologica__pucp.json",
    "creditos_publicados": true
  },
  "ingenieria-geologica::uni": {
    "total_cursos": 88,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-geologica__uni.json",
    "creditos_publicados": true
  },
  "ingenieria-geologica::unsa": {
    "total_cursos": 81,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-geologica__unsa.json",
    "creditos_publicados": true
  },
  "ingenieria-geologica::upn": {
    "total_cursos": 72,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-geologica__upn.json",
    "creditos_publicados": false
  },
  "ingenieria-industrial::esan": {
    "total_cursos": 61,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-industrial__esan.json",
    "creditos_publicados": false
  },
  "ingenieria-industrial::pucp": {
    "total_cursos": 81,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-industrial__pucp.json",
    "creditos_publicados": true
  },
  "ingenieria-industrial::ucv": {
    "total_cursos": 46,
    "plan_anio": "2026",
    "archivo": "/data/mallas/ingenieria-industrial__ucv.json",
    "creditos_publicados": false
  },
  "ingenieria-industrial::ulima": {
    "total_cursos": 86,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-industrial__ulima.json",
    "creditos_publicados": false
  },
  "ingenieria-industrial::unac": {
    "total_cursos": 43,
    "plan_anio": "2023",
    "archivo": "/data/mallas/ingenieria-industrial__unac.json",
    "creditos_publicados": true
  },
  "ingenieria-industrial::uni": {
    "total_cursos": 95,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-industrial__uni.json",
    "creditos_publicados": true
  },
  "ingenieria-industrial::unsa": {
    "total_cursos": 71,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-industrial__unsa.json",
    "creditos_publicados": true
  },
  "ingenieria-industrial::unt": {
    "total_cursos": 85,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-industrial__unt.json",
    "creditos_publicados": false
  },
  "ingenieria-industrial::upch": {
    "total_cursos": 65,
    "plan_anio": "2023",
    "archivo": "/data/mallas/ingenieria-industrial__upch.json",
    "creditos_publicados": false
  },
  "ingenieria-industrial::upn": {
    "total_cursos": 68,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-industrial__upn.json",
    "creditos_publicados": false
  },
  "ingenieria-industrial::urp": {
    "total_cursos": 60,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-industrial__urp.json",
    "creditos_publicados": true
  },
  "ingenieria-industrial::utec": {
    "total_cursos": 59,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-industrial__utec.json",
    "creditos_publicados": true
  },
  "ingenieria-industrial::utp": {
    "total_cursos": 70,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-industrial__utp.json",
    "creditos_publicados": false
  },
  "ingenieria-mecanica-de-fluidos::uni": {
    "total_cursos": 93,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-mecanica-de-fluidos__uni.json",
    "creditos_publicados": true
  },
  "ingenieria-mecanica-de-fluidos::utec": {
    "total_cursos": 57,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-mecanica-de-fluidos__utec.json",
    "creditos_publicados": true
  },
  "ingenieria-mecanica-de-fluidos::utp": {
    "total_cursos": 72,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-mecanica-de-fluidos__utp.json",
    "creditos_publicados": false
  },
  "ingenieria-metalurgica::uni": {
    "total_cursos": 70,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-metalurgica__uni.json",
    "creditos_publicados": true
  },
  "ingenieria-metalurgica::unsa": {
    "total_cursos": 72,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-metalurgica__unsa.json",
    "creditos_publicados": true
  },
  "ingenieria-quimica::pucp": {
    "total_cursos": 62,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-quimica__pucp.json",
    "creditos_publicados": true
  },
  "ingenieria-quimica::unac": {
    "total_cursos": 56,
    "plan_anio": "2023",
    "archivo": "/data/mallas/ingenieria-quimica__unac.json",
    "creditos_publicados": true
  },
  "ingenieria-quimica::uni": {
    "total_cursos": 87,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-quimica__uni.json",
    "creditos_publicados": true
  },
  "ingenieria-quimica::unsa": {
    "total_cursos": 62,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-quimica__unsa.json",
    "creditos_publicados": true
  },
  "ingenieria-quimica::utec": {
    "total_cursos": 60,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-quimica__utec.json",
    "creditos_publicados": true
  },
  "ingenieria-seguridad-salud-trabajo::uni": {
    "total_cursos": 86,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-seguridad-salud-trabajo__uni.json",
    "creditos_publicados": true
  },
  "ingenieria-textil-y-confecciones::uni": {
    "total_cursos": 84,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-textil-y-confecciones__uni.json",
    "creditos_publicados": true
  },
  "investigacion-operativa::esan": {
    "total_cursos": 61,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/investigacion-operativa__esan.json",
    "creditos_publicados": false
  },
  "investigacion-operativa::pucp": {
    "total_cursos": 81,
    "plan_anio": "2025",
    "archivo": "/data/mallas/investigacion-operativa__pucp.json",
    "creditos_publicados": true
  },
  "investigacion-operativa::ulima": {
    "total_cursos": 86,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/investigacion-operativa__ulima.json",
    "creditos_publicados": false
  },
  "investigacion-operativa::utec": {
    "total_cursos": 64,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/investigacion-operativa__utec.json",
    "creditos_publicados": true
  },
  "lenguas-traduccion-e-interpretacion::ucv": {
    "total_cursos": 46,
    "plan_anio": "2026",
    "archivo": "/data/mallas/lenguas-traduccion-e-interpretacion__ucv.json",
    "creditos_publicados": false
  },
  "linguistica::unfv": {
    "total_cursos": 72,
    "plan_anio": "2025",
    "archivo": "/data/mallas/linguistica__unfv.json",
    "creditos_publicados": true
  },
  "linguistica::unsa": {
    "total_cursos": 100,
    "plan_anio": "2025",
    "archivo": "/data/mallas/linguistica__unsa.json",
    "creditos_publicados": true
  },
  "literatura::unfv": {
    "total_cursos": 82,
    "plan_anio": "2025",
    "archivo": "/data/mallas/literatura__unfv.json",
    "creditos_publicados": true
  },
  "literatura::unsa": {
    "total_cursos": 100,
    "plan_anio": "2025",
    "archivo": "/data/mallas/literatura__unsa.json",
    "creditos_publicados": true
  },
  "marketing::esan": {
    "total_cursos": 73,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/marketing__esan.json",
    "creditos_publicados": true
  },
  "marketing::ucv": {
    "total_cursos": 46,
    "plan_anio": "2026",
    "archivo": "/data/mallas/marketing__ucv.json",
    "creditos_publicados": false
  },
  "marketing::unsa": {
    "total_cursos": 78,
    "plan_anio": "2025",
    "archivo": "/data/mallas/marketing__unsa.json",
    "creditos_publicados": true
  },
  "marketing::upn": {
    "total_cursos": 67,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/marketing__upn.json",
    "creditos_publicados": false
  },
  "marketing::usil": {
    "total_cursos": 53,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/marketing__usil.json",
    "creditos_publicados": false
  },
  "marketing::utp": {
    "total_cursos": 53,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/marketing__utp.json",
    "creditos_publicados": false
  },
  "matematica::pucp": {
    "total_cursos": 36,
    "plan_anio": "2022-2",
    "archivo": "/data/mallas/matematica__pucp.json",
    "creditos_publicados": true
  },
  "matematica::unac": {
    "total_cursos": 48,
    "plan_anio": "2019",
    "archivo": "/data/mallas/matematica__unac.json",
    "creditos_publicados": true
  },
  "matematica::unfv": {
    "total_cursos": 63,
    "plan_anio": "2025",
    "archivo": "/data/mallas/matematica__unfv.json",
    "creditos_publicados": true
  },
  "matematica::uni": {
    "total_cursos": 88,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/matematica__uni.json",
    "creditos_publicados": true
  },
  "matematica::unsa": {
    "total_cursos": 65,
    "plan_anio": "2025",
    "archivo": "/data/mallas/matematica__unsa.json",
    "creditos_publicados": true
  },
  "medicina-humana::ucv": {
    "total_cursos": 57,
    "plan_anio": "2026",
    "archivo": "/data/mallas/medicina-humana__ucv.json",
    "creditos_publicados": false
  },
  "medicina-humana::unfv": {
    "total_cursos": 62,
    "plan_anio": "2025",
    "archivo": "/data/mallas/medicina-humana__unfv.json",
    "creditos_publicados": true
  },
  "medicina-humana::unsa": {
    "total_cursos": 73,
    "plan_anio": "2026",
    "archivo": "/data/mallas/medicina-humana__unsa.json",
    "creditos_publicados": true
  },
  "medicina-humana::upch": {
    "total_cursos": 70,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/medicina-humana__upch.json",
    "creditos_publicados": false
  },
  "medicina-humana::upn": {
    "total_cursos": 80,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/medicina-humana__upn.json",
    "creditos_publicados": false
  },
  "medicina-humana::urp": {
    "total_cursos": 66,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/medicina-humana__urp.json",
    "creditos_publicados": true
  },
  "medicina-humana::utp": {
    "total_cursos": 68,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/medicina-humana__utp.json",
    "creditos_publicados": false
  },
  "medicina-veterinaria::upch": {
    "total_cursos": 72,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/medicina-veterinaria__upch.json",
    "creditos_publicados": false
  },
  "medicina-veterinaria::urp": {
    "total_cursos": 83,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/medicina-veterinaria__urp.json",
    "creditos_publicados": true
  },
  "nutricion::ucv": {
    "total_cursos": 46,
    "plan_anio": "2026",
    "archivo": "/data/mallas/nutricion__ucv.json",
    "creditos_publicados": false
  },
  "nutricion::unsa": {
    "total_cursos": 64,
    "plan_anio": "2025",
    "archivo": "/data/mallas/nutricion__unsa.json",
    "creditos_publicados": true
  },
  "nutricion::upch": {
    "total_cursos": 64,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/nutricion__upch.json",
    "creditos_publicados": false
  },
  "nutricion::upn": {
    "total_cursos": 65,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/nutricion__upn.json",
    "creditos_publicados": false
  },
  "nutricion::utp": {
    "total_cursos": 51,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/nutricion__utp.json",
    "creditos_publicados": false
  },
  "obstetricia::upn": {
    "total_cursos": 63,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/obstetricia__upn.json",
    "creditos_publicados": false
  },
  "obstetricia::utp": {
    "total_cursos": 51,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/obstetricia__utp.json",
    "creditos_publicados": false
  },
  "odontologia::ucv": {
    "total_cursos": 46,
    "plan_anio": "2026",
    "archivo": "/data/mallas/odontologia__ucv.json",
    "creditos_publicados": false
  },
  "odontologia::unfv": {
    "total_cursos": 65,
    "plan_anio": "2025",
    "archivo": "/data/mallas/odontologia__unfv.json",
    "creditos_publicados": true
  },
  "odontologia::upch": {
    "total_cursos": 78,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/odontologia__upch.json",
    "creditos_publicados": false
  },
  "odontologia::utp": {
    "total_cursos": 54,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/odontologia__utp.json",
    "creditos_publicados": false
  },
  "psicologia-organizacional::ulima": {
    "total_cursos": 84,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/psicologia-organizacional__ulima.json",
    "creditos_publicados": false
  },
  "psicologia-organizacional::unsa": {
    "total_cursos": 72,
    "plan_anio": "2025",
    "archivo": "/data/mallas/psicologia-organizacional__unsa.json",
    "creditos_publicados": true
  },
  "psicologia::ucv": {
    "total_cursos": 50,
    "plan_anio": "2026",
    "archivo": "/data/mallas/psicologia__ucv.json",
    "creditos_publicados": false
  },
  "psicologia::ulima": {
    "total_cursos": 84,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/psicologia__ulima.json",
    "creditos_publicados": false
  },
  "psicologia::unfv": {
    "total_cursos": 101,
    "plan_anio": "2025",
    "archivo": "/data/mallas/psicologia__unfv.json",
    "creditos_publicados": true
  },
  "psicologia::unsa": {
    "total_cursos": 72,
    "plan_anio": "2025",
    "archivo": "/data/mallas/psicologia__unsa.json",
    "creditos_publicados": true
  },
  "psicologia::upch": {
    "total_cursos": 87,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/psicologia__upch.json",
    "creditos_publicados": false
  },
  "psicologia::upn": {
    "total_cursos": 66,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/psicologia__upn.json",
    "creditos_publicados": false
  },
  "psicologia::urp": {
    "total_cursos": 47,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/psicologia__urp.json",
    "creditos_publicados": true
  },
  "psicologia::utp": {
    "total_cursos": 53,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/psicologia__utp.json",
    "creditos_publicados": false
  },
  "quimica::unfv": {
    "total_cursos": 73,
    "plan_anio": "2025",
    "archivo": "/data/mallas/quimica__unfv.json",
    "creditos_publicados": true
  },
  "quimica::uni": {
    "total_cursos": 83,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/quimica__uni.json",
    "creditos_publicados": true
  },
  "quimica::unsa": {
    "total_cursos": 65,
    "plan_anio": "2025",
    "archivo": "/data/mallas/quimica__unsa.json",
    "creditos_publicados": true
  },
  "quimica::upch": {
    "total_cursos": 54,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/quimica__upch.json",
    "creditos_publicados": false
  },
  "sociologia::unfv": {
    "total_cursos": 65,
    "plan_anio": "2025",
    "archivo": "/data/mallas/sociologia__unfv.json",
    "creditos_publicados": true
  },
  "sociologia::unsa": {
    "total_cursos": 75,
    "plan_anio": "2025",
    "archivo": "/data/mallas/sociologia__unsa.json",
    "creditos_publicados": true
  },
  "tecnologia-medica::ucv": {
    "total_cursos": 46,
    "plan_anio": "2026",
    "archivo": "/data/mallas/tecnologia-medica__ucv.json",
    "creditos_publicados": false
  },
  "tecnologia-medica::unfv": {
    "total_cursos": 71,
    "plan_anio": "2025",
    "archivo": "/data/mallas/tecnologia-medica__unfv.json",
    "creditos_publicados": true
  },
  "tecnologia-medica::upch": {
    "total_cursos": 60,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/tecnologia-medica__upch.json",
    "creditos_publicados": false
  },
  "tecnologia-medica::upn": {
    "total_cursos": 66,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/tecnologia-medica__upn.json",
    "creditos_publicados": false
  },
  "tecnologia-medica::utp": {
    "total_cursos": 54,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/tecnologia-medica__utp.json",
    "creditos_publicados": false
  }
};

export function tieneMallaExternaVerificada(carreraId: string, univId: string): boolean {
  return Boolean(MALLAS_EXTERNAS_INDEX[`${carreraId}::${univId}`]);
}

export function obtenerMetaMallaExterna(
  carreraId: string,
  univId: string
): MallaExternaMeta | null {
  return MALLAS_EXTERNAS_INDEX[`${carreraId}::${univId}`] ?? null;
}
