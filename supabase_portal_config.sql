-- ============================================================================
-- SQL DE ACTUALIZACIÓN PARA SUPABASE:
-- Columnas `docentes_data`, `resenas_docentes`, `materiales_data` y `hero_bg_url`
-- Ejecuta este comando en el SQL Editor de Supabase para habilitar la
-- persistencia completa del Repositorio, Fondo Hero, Docentes y Reseñas:
-- ============================================================================

ALTER TABLE public.portal_config
ADD COLUMN IF NOT EXISTS hero_bg_url text,
ADD COLUMN IF NOT EXISTS docentes_data jsonb DEFAULT '[]'::jsonb,
ADD COLUMN IF NOT EXISTS resenas_docentes jsonb DEFAULT '[]'::jsonb,
ADD COLUMN IF NOT EXISTS materiales_data jsonb DEFAULT '[]'::jsonb;

-- ============================================================================
-- (Opcional) Esquema completo de `portal_config` por si instalas desde cero:
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.portal_config (
  id integer PRIMARY KEY DEFAULT 1,
  logo_url text,
  hero_bg_url text,
  carreras_data jsonb DEFAULT '[]'::jsonb,
  noticias_data jsonb DEFAULT '[]'::jsonb,
  storage_data jsonb DEFAULT '[]'::jsonb,
  docentes_data jsonb DEFAULT '[]'::jsonb,
  resenas_docentes jsonb DEFAULT '[]'::jsonb,
  materiales_data jsonb DEFAULT '[]'::jsonb,
  updated_at timestamptz DEFAULT now()
);

-- ============================================================================
-- SEGURIDAD RLS: CERO ACCESO ANON / AUTHENTICATED EN portal_config
-- Todas las lecturas/escrituras pasan por los Route Handlers del servidor
-- usando SUPABASE_SERVICE_ROLE_KEY (/api/public/config y /api/admin/*).
-- Ejecuta también `supabase/rls_security_hardening.sql` para tablas privadas.
-- ============================================================================
ALTER TABLE public.portal_config ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Lectura publica portal_config" ON public.portal_config;
DROP POLICY IF EXISTS "Upsert publico portal_config" ON public.portal_config;
DROP POLICY IF EXISTS "Update publico portal_config" ON public.portal_config;
DROP POLICY IF EXISTS "Acceso exclusivo service_role en portal_config" ON public.portal_config;

CREATE POLICY "Acceso exclusivo service_role en portal_config"
ON public.portal_config
FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

REVOKE ALL ON public.portal_config FROM anon, authenticated;
GRANT ALL ON public.portal_config TO service_role;
