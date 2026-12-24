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
  "administracion-negocios-internacionales::esan": {
    "total_cursos": 72,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/administracion-negocios-internacionales__esan.json",
    "creditos_publicados": true
  },
  "administracion-negocios-internacionales::upn": {
    "total_cursos": 69,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/administracion-negocios-internacionales__upn.json",
    "creditos_publicados": false
  },
  "administracion::esan": {
    "total_cursos": 51,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/administracion__esan.json",
    "creditos_publicados": true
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
  "antropologia::unsa": {
    "total_cursos": 73,
    "plan_anio": "2025",
    "archivo": "/data/mallas/antropologia__unsa.json",
    "creditos_publicados": true
  },
  "arquitectura-y-urbanismo::ulima": {
    "total_cursos": 73,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/arquitectura-y-urbanismo__ulima.json",
    "creditos_publicados": false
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
  "ciencia-de-los-alimentos::unsa": {
    "total_cursos": 72,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ciencia-de-los-alimentos__unsa.json",
    "creditos_publicados": true
  },
  "ciencias-biologicas::unsa": {
    "total_cursos": 86,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ciencias-biologicas__unsa.json",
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
  "comunicacion-social::ulima": {
    "total_cursos": 118,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/comunicacion-social__ulima.json",
    "creditos_publicados": false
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
  "contabilidad::esan": {
    "total_cursos": 65,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/contabilidad__esan.json",
    "creditos_publicados": false
  },
  "contabilidad::unac": {
    "total_cursos": 58,
    "plan_anio": "2026",
    "archivo": "/data/mallas/contabilidad__unac.json",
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
  "derecho::esan": {
    "total_cursos": 78,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/derecho__esan.json",
    "creditos_publicados": false
  },
  "derecho::ulima": {
    "total_cursos": 122,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/derecho__ulima.json",
    "creditos_publicados": false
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
  "derecho::upn": {
    "total_cursos": 69,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/derecho__upn.json",
    "creditos_publicados": false
  },
  "derecho::utp": {
    "total_cursos": 50,
    "plan_anio": "02-2025",
    "archivo": "/data/mallas/derecho__utp.json",
    "creditos_publicados": true
  },
  "economia::unac": {
    "total_cursos": 44,
    "plan_anio": "2023",
    "archivo": "/data/mallas/economia__unac.json",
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
  "enfermeria::upn": {
    "total_cursos": 64,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/enfermeria__upn.json",
    "creditos_publicados": false
  },
  "farmacia-y-bioquimica::upn": {
    "total_cursos": 64,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/farmacia-y-bioquimica__upn.json",
    "creditos_publicados": false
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
  "historia::unsa": {
    "total_cursos": 71,
    "plan_anio": "2025",
    "archivo": "/data/mallas/historia__unsa.json",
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
  "ingenieria-ambiental::unsa": {
    "total_cursos": 67,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-ambiental__unsa.json",
    "creditos_publicados": true
  },
  "ingenieria-ambiental::upn": {
    "total_cursos": 70,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-ambiental__upn.json",
    "creditos_publicados": false
  },
  "ingenieria-ambiental::utec": {
    "total_cursos": 58,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-ambiental__utec.json",
    "creditos_publicados": true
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
  "ingenieria-civil::pucp": {
    "total_cursos": 176,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-civil__pucp.json",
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
  "ingenieria-de-sistemas::ulima": {
    "total_cursos": 74,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-de-sistemas__ulima.json",
    "creditos_publicados": false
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
  "ingenieria-de-telecomunicaciones::unsa": {
    "total_cursos": 88,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-de-telecomunicaciones__unsa.json",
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
  "ingenieria-geologica::pucp": {
    "total_cursos": 47,
    "plan_anio": "2024",
    "archivo": "/data/mallas/ingenieria-geologica__pucp.json",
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
  "ingenieria-industrial::ulima": {
    "total_cursos": 86,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-industrial__ulima.json",
    "creditos_publicados": false
  },
  "ingenieria-industrial::unsa": {
    "total_cursos": 71,
    "plan_anio": "2025",
    "archivo": "/data/mallas/ingenieria-industrial__unsa.json",
    "creditos_publicados": true
  },
  "ingenieria-industrial::upn": {
    "total_cursos": 68,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-industrial__upn.json",
    "creditos_publicados": false
  },
  "ingenieria-industrial::utec": {
    "total_cursos": 59,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-industrial__utec.json",
    "creditos_publicados": true
  },
  "ingenieria-mecanica-de-fluidos::utec": {
    "total_cursos": 57,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/ingenieria-mecanica-de-fluidos__utec.json",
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
  "linguistica::unsa": {
    "total_cursos": 100,
    "plan_anio": "2025",
    "archivo": "/data/mallas/linguistica__unsa.json",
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
  "matematica::pucp": {
    "total_cursos": 36,
    "plan_anio": "2022-2",
    "archivo": "/data/mallas/matematica__pucp.json",
    "creditos_publicados": true
  },
  "matematica::unsa": {
    "total_cursos": 65,
    "plan_anio": "2025",
    "archivo": "/data/mallas/matematica__unsa.json",
    "creditos_publicados": true
  },
  "medicina-humana::unsa": {
    "total_cursos": 73,
    "plan_anio": "2026",
    "archivo": "/data/mallas/medicina-humana__unsa.json",
    "creditos_publicados": true
  },
  "medicina-humana::upn": {
    "total_cursos": 80,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/medicina-humana__upn.json",
    "creditos_publicados": false
  },
  "nutricion::unsa": {
    "total_cursos": 64,
    "plan_anio": "2025",
    "archivo": "/data/mallas/nutricion__unsa.json",
    "creditos_publicados": true
  },
  "nutricion::upn": {
    "total_cursos": 65,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/nutricion__upn.json",
    "creditos_publicados": false
  },
  "obstetricia::upn": {
    "total_cursos": 63,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/obstetricia__upn.json",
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
  "psicologia::ulima": {
    "total_cursos": 84,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/psicologia__ulima.json",
    "creditos_publicados": false
  },
  "psicologia::unsa": {
    "total_cursos": 72,
    "plan_anio": "2025",
    "archivo": "/data/mallas/psicologia__unsa.json",
    "creditos_publicados": true
  },
  "psicologia::upn": {
    "total_cursos": 66,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/psicologia__upn.json",
    "creditos_publicados": false
  },
  "quimica::unsa": {
    "total_cursos": 65,
    "plan_anio": "2025",
    "archivo": "/data/mallas/quimica__unsa.json",
    "creditos_publicados": true
  },
  "sociologia::unsa": {
    "total_cursos": 75,
    "plan_anio": "2025",
    "archivo": "/data/mallas/sociologia__unsa.json",
    "creditos_publicados": true
  },
  "tecnologia-medica::upn": {
    "total_cursos": 66,
    "plan_anio": "Vigente",
    "archivo": "/data/mallas/tecnologia-medica__upn.json",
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
