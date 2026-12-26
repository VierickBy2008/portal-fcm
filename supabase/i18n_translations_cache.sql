-- ==========================================================================
-- Caché persistente de traducciones dinámicas (Noticias, Orgullo, CMS)
-- Acceso exclusivo desde el servidor vía service_role (RLS estricto).
-- ==========================================================================

CREATE TABLE IF NOT EXISTS public.fcm_traducciones_cache (
  cache_key TEXT PRIMARY KEY,
  locale TEXT NOT NULL,
  source_text TEXT NOT NULL,
  translated_text TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_fcm_traducciones_locale
  ON public.fcm_traducciones_cache (locale);

ALTER TABLE public.fcm_traducciones_cache ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.fcm_traducciones_cache FROM anon, authenticated;
GRANT ALL ON public.fcm_traducciones_cache TO service_role;

DROP POLICY IF EXISTS "Acceso exclusivo service_role en fcm_traducciones_cache"
  ON public.fcm_traducciones_cache;

CREATE POLICY "Acceso exclusivo service_role en fcm_traducciones_cache"
  ON public.fcm_traducciones_cache
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);
