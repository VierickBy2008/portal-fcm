# Diseño: Ecosistema de Repositorios Separados y Agente IA de Tesis para MATHUB

**Fecha:** 2026-12-14  
**Proyecto:** Portal Web MATHUB (`portal-fcm`)  
**Estado:** Aprobado — En implementación

---

## 1. Intención y Propósito

Ampliar **MATHUB** más allá de los materiales de clase para ofrecer un **Repositorio de Tesis e Investigación impulsado por IA**, claramente separado de los apuntes/exámenes de carrera y de otros recursos académicos. El objetivo es que estudiantes, docentes, tesistas y la comunidad universitaria puedan descubrir tesis reales filtrando por **temas, autores, asesores, universidad, facultad, grado y año**, o buscando en lenguaje natural, sin que la facultad tenga que alojar archivos PDF pesados ni mantener el catálogo manualmente.

---

## 2. Objetivos, No-Objetivos y Anti-Objetivos

### Objetivos
- Separar conceptual y visualmente los repositorios por tipo de material:
  1. **Repositorio de Carreras** (existente en `/repositorio`): sílabos, PPTs, exámenes y apuntes organizados por Carrera → Ciclo → Curso.
  2. **Repositorio de Tesis** (nuevo en `/tesis`): tesis e investigaciones con ficha bibliográfica completa, resumen IA, temas normalizados y enlace directo a la universidad de origen.
  3. **Otros Materiales** (nueva pestaña/sección de biblioteca complementaria dentro del hub de repositorios): libros abiertos, datasets científicos, software y guías transversales que no pertenecen a un solo curso ni son tesis.
- Contar con un **Agente IA de Tesis** capaz de:
  - **Cosechar automáticamente** metadatos oficiales desde repositorios académicos abiertos (Cybertesis UNMSM, ALICIA CONCYTEC, OpenAlex y endpoints OAI-PMH de universidades).
  - **Ingestar tesis desde un enlace** pegado por un alumno, docente o administrador, extrayendo automáticamente autor, asesor, universidad, año, grado, temas y resumen.
  - **Asistir la búsqueda** interpretando consultas en lenguaje natural hacia filtros y palabras clave reales sobre el catálogo guardado.

### No-Objetivos
- **No alojar PDFs propios de tesis** en Supabase Storage ni replicar archivos con derechos de autor: siempre se guarda la ficha enriquecida + enlace directo oficial al repositorio de la universidad de origen.
- No reemplazar los sistemas oficiales de trámite de grados ni construir un motor de plagio.
- No hacer scraping evasivo contra portales protegidos por CAPTCHA o anti-bot; solo fuentes académicas abiertas (APIs/OAI-PMH) y metadatos públicos de enlaces aportados.

### Anti-Objetivos (Qué sería un fracaso)
- **Tesis inventadas (alucinaciones):** La IA jamás debe inventar títulos, autores o enlaces de tesis. Solo puede recomendar o resumir tesis verificadas existentes en la base de datos o devueltas por una fuente oficial con URL comprobada.
- **Mezclar tesis con exámenes de curso:** Arruinaría los filtros y confundiría al estudiante.
- **Inflar `portal_config` (JSONB único):** Guardar cientos o miles de tesis en un solo registro JSONB degradaría la carga inicial del portal.

---

## 3. Restricciones del Proyecto

- **Stack existente:** Next.js 16 (App Router), React 19, TypeScript estricto, Tailwind CSS v4, Supabase PostgreSQL (con RLS estricto), Google Gemini (`/api/chat` usa `GEMINI_API_KEY` vía cabecera `x-goog-api-key`) y Zod.
- **Seguridad obligatoria:**
  - Toda escritura pública pasa por Zod, honeypot anti-bots, rate limiting distribuido (`checkDistributedRateLimit`) y queda en estado `"pendiente"` hasta aprobación en `/admin`.
  - Toda extracción de URL externa desde servidor debe incluir **protección anti-SSRF** (solo `https:`, bloqueo de IPs privadas/loopback/link-local/metadata cloud, límite de tamaño de descarga y timeout estricto).
  - Endpoints administrativos protegidos por `verifyAdminToken` + `isSameOriginRequest`.
- **Resiliencia sin API Key:** Si `GEMINI_API_KEY` no está configurada o excede cuota, la búsqueda por filtros/texto y la cosecha de metadatos oficiales deben seguir funcionando con fallback determinístico (extracción por etiquetas Dublin Core / `citation_*` y búsqueda Full-Text en PostgreSQL).

---

## 4. Enfoques Evaluados y Decisión

1. **Opción 1 — Cosechador Oficial + Clasificador IA:** Conecta fuentes académicas abiertas (OpenAlex, Cybertesis UNMSM / OAI-PMH, ALICIA CONCYTEC) y enriquece cada ficha con temas y resumen IA. *Trade-off:* Llena el catálogo rápido con datos verificados, pero no cubre universidades sin API abierta.
2. **Opción 2 — Ingesta Asistida por IA desde Enlace:** Usuarios/admin pegan el enlace de una tesis y la IA extrae la ficha completa. *Trade-off:* Cubre cualquier repositorio con metadatos web públicos, pero crece lento al inicio.
3. **Opción 3 — Agente Buscador "Bajo Demanda":** Busca afuera en vivo cuando un usuario pregunta y guarda en caché. *Trade-off:* Alta latencia en la primera consulta y experiencia inconsistente si las APIs externas fallan.

**Enfoque elegido (aprobado en lluvia de ideas): Híbrido 1 + 2**, guardando únicamente metadatos enriquecidos + enlace directo oficial (sin alojar PDFs).

---

## 5. Diseño de la Arquitectura y Experiencia

### 5.1 Separación de Repositorios en la Navegación
Un selector superior unificado ("Hub de Repositorios") compartido entre vistas, manteniendo rutas propias e independientes:

```text
[ 📚 Carreras (/repositorio) ]   [ 🎓 Tesis e Investigación (/tesis) ]   [ 🗂️ Otros Recursos (/recursos) ]
```

- **`/repositorio`:** Se mantiene intacto para materiales de clase (`Carrera → Ciclo → Curso → Formato`).
- **`/tesis`:** Nueva vista dedicada (`TesisRepositorioView.tsx`) con buscador inteligente (búsqueda tradicional + botón "Búsqueda con IA"), barra lateral de filtros acumulativos (**Universidad, Área/Tema, Autor o Asesor, Año, Grado Académico**) y tarjetas bibliográficas limpias con resumen IA, badges de temas y botón **"Ver tesis en repositorio oficial ↗"**.
- **`/recursos` (Otros Materiales):** Espacio separado para libros de libre acceso, datasets científicos, software/notebooks y guías transversales (mismo patrón ligero de ficha + enlace externo, sin mezclar con cursos ni tesis). *(Decisión propuesta: implementarlo sobre su propia tabla `fcm_otros_recursos` y vista ligera para cerrar la separación en 3 mundos desde el inicio).*

### 5.2 Modelo de Datos en Supabase (Tablas Dedicadas)

Se crean dos tablas nuevas en `supabase/rls_security_hardening.sql` (independientes de `portal_config`):

#### Tabla `public.fcm_tesis`
| Columna | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | `text PRIMARY KEY` | Identificador único (`tes-...`) |
| `titulo` | `text NOT NULL` | Título oficial de la tesis |
| `autores` | `text[] NOT NULL` | Lista de autores normalizados |
| `asesores` | `text[] DEFAULT '{}'` | Lista de asesores |
| `universidad` | `text NOT NULL` | Ej. `"Universidad Nacional Mayor de San Marcos"`, `"UNI"`, `"PUCP"` |
| `facultad_escuela` | `text` | Facultad, escuela o programa |
| `grado` | `text NOT NULL` | `'Bachiller' \| 'Título Profesional' \| 'Maestría' \| 'Doctorado' \| 'Otro'` |
| `anio` | `int NOT NULL` | Año de publicación |
| `area_conocimiento` | `text NOT NULL` | Ej. `"Computación Científica"`, `"Matemática"`, `"Estadística"`, `"Investigación Operativa"`, `"Ciencia de Datos"`, `"General"` |
| `temas` | `text[] NOT NULL` | Etiquetas temáticas normalizadas por la IA (ej. `["Machine Learning", "Series Temporales"]`) |
| `resumen_original` | `text` | Abstract original de la fuente |
| `resumen_ia` | `text` | Síntesis clara en 2–3 líneas generada por el Agente IA |
| `url_oficial` | `text NOT NULL UNIQUE` | Enlace directo a la ficha/PDF oficial en la universidad (clave de deduplicación) |
| `doi_o_handle` | `text` | Handle/URI/DOI si existe |
| `fuente` | `text NOT NULL` | `'cybertesis_unmsm' \| 'alicia_concytec' \| 'openalex' \| 'oai_pmh' \| 'comunidad'` |
| `estado` | `text NOT NULL DEFAULT 'pendiente'` | `'pendiente' \| 'aprobado' \| 'rechazado'` |
| `aportado_por` | `text` | Alias o `"Agente IA Cosechador"` |
| `created_at` | `timestamptz DEFAULT now()` | Fecha de registro |

- **Índices:** Índice GIN de búsqueda de texto completo en español (`to_tsvector('spanish', ...)`) sobre título, resumen, autores, universidad y temas + índices B-tree en `estado`, `universidad`, `anio`, `grado`.
- **RLS:** `REVOKE ALL` para `anon`/`authenticated`; acceso exclusivo `service_role` a través de los Route Handlers de Next.js (el endpoint público solo devuelve `estado = 'aprobado'`).

#### Tabla `public.fcm_otros_recursos`
Campos ligeros: `id`, `titulo`, `categoria` (`Libro`, `Dataset`, `Software / Código`, `Guía / Manual`, `Artículo`), `autores`, `institucion`, `anio`, `temas[]`, `descripcion`, `url_externa` (unique), `estado` (`pendiente` | `aprobado`), `created_at`.

### 5.3 Flujos del Agente IA de Tesis

#### Flujo A: Cosechador Automático (`/api/admin/tesis/harvest`) — Solo Admin
1. Desde `/admin` → pestaña **`🎓 Tesis IA`**, el administrador selecciona:
   - **Fuente:** `OpenAlex (Universidades Perú / Global)`, `Cybertesis UNMSM (OAI-PMH)`, `ALICIA CONCYTEC / OAI-PMH Personalizado`.
   - **Filtros de cosecha:** Palabra clave / tema (ej. `"computación científica"`, `"estadística"`, `"matemática"`), universidad (opcional) y límite por lote (ej. 10 a 30 tesis por ejecución para respetar límites de tiempo serverless en Vercel).
2. El servidor consulta la API / feed OAI-PMH oficial, extrae metadatos limpios (título, autores, año, universidad, abstract, URL oficial) y filtra duplicados contra `fcm_tesis.url_oficial`.
3. Para cada tesis nueva, el **Clasificador IA (Gemini)** genera en lote un JSON validado con Zod: `temas[]` (3 a 6 etiquetas en español), `area_conocimiento` y `resumen_ia` conciso. Si no hay `GEMINI_API_KEY`, usa extracción determinística de palabras clave + recorte del abstract.
4. Guarda las tesis cosechadas (el admin puede elegir guardarlas como `"aprobado"` directo si vienen de fuente oficial o `"pendiente"` para revisión previa).

#### Flujo B: Aporte Inteligente por Enlace (`/api/public/tesis/extract` + `/api/public/tesis/submit`)
1. Cualquier estudiante, docente o visitante hace clic en **"+ Sugerir Tesis con IA"** y pega la URL oficial de la tesis (ej. enlace de Cybertesis UNMSM, repositorio PUCP, UNI, ALICIA, etc.).
2. El backend valida la URL con reglas **anti-SSRF** (HTTPS obligatorio, bloqueo de hosts/IPs privadas, timeout 6s, máx. 512 KB de HTML), lee las meta-etiquetas académicas estándar (`citation_title`, `citation_author`, `citation_date`, `DC.creator`, `DC.contributor`, `DC.publisher`, `DC.subject`, `DC.description`) y envía ese texto compacto al Agente IA para estructurar y autocompletar el formulario.
3. El usuario revisa/corrige la ficha prellenada y la envía; el servidor valida con Zod y guarda en `fcm_tesis` con `estado = "pendiente"` (nunca auto-aprobado).

#### Flujo C: Buscador Híbrido + Lenguaje Natural (`/api/public/tesis/search`)
- **Búsqueda instantánea (por defecto):** Filtros exactos (`universidad`, `tema`, `autor`, `asesor`, `grado`, `anioMin`, `anioMax`) + búsqueda Full-Text en PostgreSQL sobre `fcm_tesis` (`estado = 'aprobado'`).
- **Modo "Preguntar al Agente IA" (opcional con un clic):** Cuando el usuario escribe una consulta compleja (*"tesis de estadística aplicada a salud pública en UNMSM o Cayetano desde 2020"*), Gemini interpreta la intención y devuelve un JSON estructurado (`{ queryTerms, universidad, area, grado, anioMin, anioMax, temas }`) que el backend ejecuta contra `fcm_tesis` para devolver **únicamente tesis reales del catálogo** junto con una explicación breve de por qué coinciden.

### 5.4 Panel de Administración (`/admin`)
Se agrega la pestaña **`🎓 Tesis IA`** en `AdminNavbar` con:
- **Cosechador IA:** Selector de fuente, universidad/tema, tamaño de lote y log de resultado (importadas, duplicadas omitidas, errores).
- **Cola de Moderación de Tesis:** Ver sugerencias en estado `"pendiente"`, editar ficha, aprobar o rechazar.
- **Gestor de Otros Recursos:** Aprobar/crear elementos de `/recursos`.

---

## 6. Decisiones Confirmadas y Llamadas de Ingeniería

### Decisiones confirmadas por el propietario
1. **Enrutamiento de papers vs. tesis:** `/tesis` guarda estrictamente tesis académicas (`dissertation` / repositorios de tesis universitarios); cuando el cosechador OpenAlex devuelve artículos científicos (*papers*), libros o datasets, los enruta automáticamente a `fcm_otros_recursos` (`/recursos`).
2. **Aportes comunitarios moderados en ambos espacios:** Estudiantes y docentes pueden sugerir enlaces tanto en `/tesis` (con extracción automática IA) como en `/recursos`; todo aporte público entra en `estado = "pendiente"` hasta aprobación en `/admin`.
3. **Alineación con `modoAvance1`:** `/tesis` y `/recursos` quedan ocultos en la navegación principal cuando `modoAvance1` está activo (al igual que `/repositorio`) y aparecen juntos al desactivarlo.

### Decisiones técnicas adoptadas
1. **Cosecha mediante APIs REST académicas + OAI-PMH:** Para búsqueda instantánea por palabra clave sin timeouts serverless, se priorizan APIs REST de búsqueda (**DSpace 7/8 REST** para Cybertesis UNMSM / PUCP / UNI y **OpenAlex REST**) más soporte **OAI-PMH** (`ListRecords`) por colección/fecha.
2. **Integración en `app/page.tsx` (`VistaPortal`):** `/tesis` y `/recursos` siguen el patrón de `app/repositorio/page.tsx`, heredando los 3 temas visuales, Dark/Light mode, accesibilidad y barra institucional sin refactor destructivo.
3. **Política anti-SSRF y lista blanca académica en `/api/public/tesis/extract`:** Permite dominios académicos globales (`*.edu*`, `*.ac.*`, `*.gob.pe`, `hdl.handle.net`, `doi.org`, `arxiv.org`, `scielo.*`, `redalyc.org`, `cybertesis.*`, `repositorio.*`, `tesis.*`, `openalex.org`), bloquea IPs privadas vía `dns.lookup` y aplica rate limiting estricto en `proxy.ts`.
