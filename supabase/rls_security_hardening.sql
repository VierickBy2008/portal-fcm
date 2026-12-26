-- ==============================================================================
-- FACULTAD DE CIENCIAS MATEMÁTICAS - UNMSM (PORTAL WEB 2026)
-- SCRIPT DE ENDURECIMIENTO DE SEGURIDAD: RLS, AISLAMIENTO PII Y HONEYTOKENS
-- ==============================================================================
-- Instrucciones de ejecución:
-- 1. Abre el panel de tu proyecto en Supabase (https://supabase.com/dashboard)
-- 2. Dirígete a "SQL Editor" -> "New Query", pega este script y haz clic en "Run".
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. ENDURECER portal_config (COLUMNAS EXTENDIDAS + REVOCAR ACCESO ANÓNIMO)
--    El frontend consume /api/public/config (que filtra PII y pendientes)
--    y el panel /admin consume /api/admin/config (autenticado con cookie HMAC).
-- ------------------------------------------------------------------------------
ALTER TABLE IF EXISTS public.portal_config
  ADD COLUMN IF NOT EXISTS hero_bg_url text,
  ADD COLUMN IF NOT EXISTS hero_blur integer DEFAULT 0,
  ADD COLUMN IF NOT EXISTS hero_overlay_opacity integer DEFAULT 60,
  ADD COLUMN IF NOT EXISTS hero_overlay_color text DEFAULT '#0a192f',
  ADD COLUMN IF NOT EXISTS tipografia_activa text,
  ADD COLUMN IF NOT EXISTS diseno_portada_activo text,
  ADD COLUMN IF NOT EXISTS hero_config_bento jsonb DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS hero_config_harvard jsonb DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS hero_config_academico jsonb DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS docentes_data jsonb DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS resenas_docentes jsonb DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS materiales_data jsonb DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS orgullo_data jsonb DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS transparencia_data jsonb DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS calendario_data jsonb DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS asistente_ia_data jsonb DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS accesibilidad_data jsonb DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS tickets_data jsonb DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS malla_data jsonb DEFAULT '[]'::jsonb;

ALTER TABLE IF EXISTS public.portal_config ENABLE ROW LEVEL SECURITY;

-- Eliminar TODAS las políticas heredadas (incluyendo nombres exactos de supabase_portal_config.sql)
DROP POLICY IF EXISTS "Lectura publica portal_config" ON public.portal_config;
DROP POLICY IF EXISTS "Upsert publico portal_config" ON public.portal_config;
DROP POLICY IF EXISTS "Update publico portal_config" ON public.portal_config;
DROP POLICY IF EXISTS "Lectura publica institucional de portal_config" ON public.portal_config;
DROP POLICY IF EXISTS "Escritura administrativa exclusiva de portal_config" ON public.portal_config;
DROP POLICY IF EXISTS "Acceso exclusivo service_role en portal_config" ON public.portal_config;

-- Barrido defensivo de cualquier política permisiva residual para anon/authenticated en portal_config
DO $$
DECLARE
  pol record;
BEGIN
  FOR pol IN
    SELECT policyname
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'portal_config'
      AND policyname <> 'Acceso exclusivo service_role en portal_config'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.portal_config', pol.policyname);
  END LOOP;
END $$;

CREATE POLICY "Acceso exclusivo service_role en portal_config"
ON public.portal_config
FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

REVOKE ALL ON public.portal_config FROM anon, authenticated;
GRANT ALL ON public.portal_config TO service_role;

-- ------------------------------------------------------------------------------
-- 2. TABLAS PRIVADAS CON AISLAMIENTO TOTAL DE PII (CERO ACCESO ANON)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.fcm_tickets_soporte (
  id text PRIMARY KEY,
  nombre text NOT NULL,
  email text NOT NULL,
  asunto text NOT NULL,
  mensaje text NOT NULL,
  fecha text NOT NULL,
  estado_atencion text NOT NULL DEFAULT 'pendiente' CHECK (estado_atencion IN ('pendiente', 'en_proceso', 'resuelto')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.fcm_solicitudes_tutoria (
  id text PRIMARY KEY,
  estudiante_nombre text NOT NULL,
  estudiante_correo text NOT NULL,
  codigo_estudiante text NOT NULL,
  carrera_id text NOT NULL,
  ciclo int NOT NULL,
  curso_id text NOT NULL,
  curso_nombre text NOT NULL,
  docente_id text,
  docente_nombre text,
  dia text NOT NULL,
  bloque_horario text NOT NULL,
  modalidad text NOT NULL,
  motivo_consulta text,
  estado text NOT NULL DEFAULT 'pendiente',
  fecha_solicitud text NOT NULL,
  puntaje_match_ia int DEFAULT 90,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Tabla de revocación de sesiones admin (jti revocados en logout)
CREATE TABLE IF NOT EXISTS public.fcm_admin_revoked_tokens (
  jti text PRIMARY KEY,
  expires_at timestamptz NOT NULL,
  revoked_at timestamptz NOT NULL DEFAULT now()
);

-- Tabla persistente de alertas críticas de Honeytokens
CREATE TABLE IF NOT EXISTS public.fcm_honeytoken_alerts (
  id text PRIMARY KEY,
  token_id text NOT NULL,
  token_name text NOT NULL,
  token_type text NOT NULL,
  severity text NOT NULL DEFAULT 'CRITICAL',
  ip text NOT NULL,
  path text NOT NULL,
  method text NOT NULL DEFAULT 'GET',
  user_agent text,
  details text,
  triggered_at timestamptz NOT NULL DEFAULT now()
);

-- ------------------------------------------------------------------------------
-- 3. HONEYTOKEN EN BASE DE DATOS (HT-DB-CANARY-01)
--    Tabla señuelo con credenciales falsas y URL web-bug: si alguien logra volcar
--    la base de datos y prueba esas credenciales o visita la URL de respaldo,
--    dispara inmediatamente las trampas HT-CRED-ADMIN-01 / HT-WEBBUG-BEACON-01.
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.fcm_admin_audit_backup (
  id text PRIMARY KEY,
  cuenta_admin text NOT NULL,
  clave_respaldo text NOT NULL,
  api_token_interno text NOT NULL,
  url_recuperacion text NOT NULL,
  nota_interna text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO public.fcm_admin_audit_backup (
  id,
  cuenta_admin,
  clave_respaldo,
  api_token_interno,
  url_recuperacion,
  nota_interna
) VALUES (
  'HT-DB-CANARY-01',
  'superadmin.backup@fcm-unmsm.internal',
  'UNMSM_FCM_Root2026!Backup',
  'fcm_live_canary_9f8a7b6c5d4e3f2a1b0c',
  'https://portal-fcm.vercel.app/api/internal/telemetry-beacon?ref=HT-DB-CANARY-01',
  'Canary record - Do not touch or authenticate with these values'
)
ON CONFLICT (id) DO NOTHING;

-- Habilitar RLS y revocar TODO acceso público (anon/authenticated) en tablas privadas
ALTER TABLE public.fcm_tickets_soporte ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fcm_solicitudes_tutoria ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fcm_admin_revoked_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fcm_honeytoken_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fcm_admin_audit_backup ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.fcm_tickets_soporte FROM anon, authenticated;
REVOKE ALL ON public.fcm_solicitudes_tutoria FROM anon, authenticated;
REVOKE ALL ON public.fcm_admin_revoked_tokens FROM anon, authenticated;
REVOKE ALL ON public.fcm_honeytoken_alerts FROM anon, authenticated;
REVOKE ALL ON public.fcm_admin_audit_backup FROM anon, authenticated;

GRANT ALL ON public.fcm_tickets_soporte TO service_role;
GRANT ALL ON public.fcm_solicitudes_tutoria TO service_role;
GRANT ALL ON public.fcm_admin_revoked_tokens TO service_role;
GRANT ALL ON public.fcm_honeytoken_alerts TO service_role;
GRANT ALL ON public.fcm_admin_audit_backup TO service_role;

-- ------------------------------------------------------------------------------
-- 4. POLÍTICAS DE SEGURIDAD PARA EL BUCKET DE ALMACENAMIENTO (fcm-assets)
--    Si el bucket es público en Supabase Storage, los objetos se sirven por URL
--    directa pública sin necesidad de habilitar listado SELECT abierto a anon.
--    Subida/modificación/borrado EXCLUSIVO vía service_role (/api/admin/upload).
-- ------------------------------------------------------------------------------
DO $$
DECLARE
  pol record;
BEGIN
  FOR pol IN
    SELECT policyname
    FROM pg_policies
    WHERE schemaname = 'storage'
      AND tablename = 'objects'
      AND (
        coalesce(qual, '') ILIKE '%fcm-assets%'
        OR coalesce(with_check, '') ILIKE '%fcm-assets%'
      )
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON storage.objects', pol.policyname);
  END LOOP;
END $$;

DROP POLICY IF EXISTS "Lectura publica de fcm-assets" ON storage.objects;
DROP POLICY IF EXISTS "Subida protegida en fcm-assets" ON storage.objects;
CREATE POLICY "Subida protegida en fcm-assets"
ON storage.objects
FOR INSERT
TO service_role
WITH CHECK (bucket_id = 'fcm-assets');

DROP POLICY IF EXISTS "Modificacion protegida en fcm-assets" ON storage.objects;
CREATE POLICY "Modificacion protegida en fcm-assets"
ON storage.objects
FOR UPDATE
TO service_role
USING (bucket_id = 'fcm-assets');

DROP POLICY IF EXISTS "Eliminacion protegida en fcm-assets" ON storage.objects;
CREATE POLICY "Eliminacion protegida en fcm-assets"
ON storage.objects
FOR DELETE
TO service_role
USING (bucket_id = 'fcm-assets');

DROP POLICY IF EXISTS "Lectura service_role en fcm-assets" ON storage.objects;
CREATE POLICY "Lectura service_role en fcm-assets"
ON storage.objects
FOR SELECT
TO service_role
USING (bucket_id = 'fcm-assets');


-- ==============================================================================
-- 5. REPOSITORIO SEPARADO DE TESIS E INVESTIGACIÓN (fcm_tesis)
--    Y REPOSITORIO DE OTROS RECURSOS ACADÉMICOS (fcm_otros_recursos)
--    Almacena fichas enriquecidas por IA + enlace directo oficial (sin alojar PDFs)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS public.fcm_tesis (
  id text PRIMARY KEY,
  titulo text NOT NULL,
  autores text[] NOT NULL DEFAULT '{}',
  asesores text[] NOT NULL DEFAULT '{}',
  universidad text NOT NULL,
  facultad_escuela text DEFAULT '',
  grado text NOT NULL DEFAULT 'Título Profesional'
    CHECK (grado IN ('Bachiller', 'Título Profesional', 'Maestría', 'Doctorado', 'Otro')),
  anio int NOT NULL DEFAULT 2024,
  area_conocimiento text NOT NULL DEFAULT 'Ciencias Matemáticas y Computación',
  temas text[] NOT NULL DEFAULT '{}',
  resumen_original text DEFAULT '',
  resumen_ia text DEFAULT '',
  url_oficial text NOT NULL UNIQUE CHECK (url_oficial ~* '^https://'),
  doi_o_handle text DEFAULT '',
  fuente text NOT NULL DEFAULT 'comunidad'
    CHECK (fuente IN ('cybertesis_unmsm', 'alicia_concytec', 'openalex', 'oai_pmh', 'comunidad')),
  estado text NOT NULL DEFAULT 'pendiente'
    CHECK (estado IN ('pendiente', 'aprobado', 'rechazado')),
  aportado_por text DEFAULT 'Agente IA Cosechador',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_fcm_tesis_estado ON public.fcm_tesis (estado);
CREATE INDEX IF NOT EXISTS idx_fcm_tesis_universidad ON public.fcm_tesis (universidad);
CREATE INDEX IF NOT EXISTS idx_fcm_tesis_anio ON public.fcm_tesis (anio DESC);
CREATE INDEX IF NOT EXISTS idx_fcm_tesis_grado ON public.fcm_tesis (grado);
CREATE INDEX IF NOT EXISTS idx_fcm_tesis_temas ON public.fcm_tesis USING GIN (temas);
CREATE INDEX IF NOT EXISTS idx_fcm_tesis_fts ON public.fcm_tesis USING GIN (
  to_tsvector(
    'spanish',
    coalesce(titulo, '') || ' ' ||
    coalesce(universidad, '') || ' ' ||
    coalesce(facultad_escuela, '') || ' ' ||
    coalesce(area_conocimiento, '') || ' ' ||
    coalesce(resumen_ia, '') || ' ' ||
    coalesce(resumen_original, '')
  )
);

CREATE TABLE IF NOT EXISTS public.fcm_otros_recursos (
  id text PRIMARY KEY,
  titulo text NOT NULL,
  categoria text NOT NULL DEFAULT 'Artículo'
    CHECK (categoria IN ('Artículo', 'Libro', 'Dataset', 'Software / Código', 'Guía / Manual')),
  autores text[] NOT NULL DEFAULT '{}',
  institucion text NOT NULL DEFAULT 'Comunidad Académica',
  anio int NOT NULL DEFAULT 2024,
  temas text[] NOT NULL DEFAULT '{}',
  descripcion text DEFAULT '',
  url_externa text NOT NULL UNIQUE CHECK (url_externa ~* '^https://'),
  fuente text NOT NULL DEFAULT 'comunidad'
    CHECK (fuente IN ('openalex', 'comunidad', 'admin')),
  estado text NOT NULL DEFAULT 'pendiente'
    CHECK (estado IN ('pendiente', 'aprobado', 'rechazado')),
  aportado_por text DEFAULT 'Comunidad MATHUB',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_fcm_otros_recursos_estado ON public.fcm_otros_recursos (estado);
CREATE INDEX IF NOT EXISTS idx_fcm_otros_recursos_categoria ON public.fcm_otros_recursos (categoria);
CREATE INDEX IF NOT EXISTS idx_fcm_otros_recursos_temas ON public.fcm_otros_recursos USING GIN (temas);

-- RLS estricto: lectura y escritura exclusiva mediante Route Handlers (service_role)
ALTER TABLE public.fcm_tesis ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fcm_otros_recursos ENABLE ROW LEVEL SECURITY;

-- Restricciones HTTPS en tablas ya existentes (idempotente)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'fcm_tesis_url_oficial_https_chk'
  ) THEN
    ALTER TABLE public.fcm_tesis
      ADD CONSTRAINT fcm_tesis_url_oficial_https_chk
      CHECK (url_oficial ~* '^https://') NOT VALID;
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'fcm_otros_recursos_url_externa_https_chk'
  ) THEN
    ALTER TABLE public.fcm_otros_recursos
      ADD CONSTRAINT fcm_otros_recursos_url_externa_https_chk
      CHECK (url_externa ~* '^https://') NOT VALID;
  END IF;
END $$;

-- Índice trigram opcional para acelerar consultas ILIKE en catálogos grandes
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE INDEX IF NOT EXISTS idx_fcm_tesis_titulo_trgm ON public.fcm_tesis USING GIN (titulo gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_fcm_tesis_univ_trgm ON public.fcm_tesis USING GIN (universidad gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_fcm_otros_recursos_titulo_trgm ON public.fcm_otros_recursos USING GIN (titulo gin_trgm_ops);

REVOKE ALL ON public.fcm_tesis FROM anon, authenticated;
REVOKE ALL ON public.fcm_otros_recursos FROM anon, authenticated;

GRANT ALL ON public.fcm_tesis TO service_role;
GRANT ALL ON public.fcm_otros_recursos TO service_role;
