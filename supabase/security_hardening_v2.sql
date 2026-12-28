-- ============================================================================
-- MATHUB (portal-fcm) — Endurecimiento de Seguridad v2 (Aditivo / Idempotente)
-- Ejecutar en Supabase SQL Editor después de rls_security_hardening.sql e
-- i18n_translations_cache.sql.
-- ============================================================================

-- 1. Tabla de auditoría administrativa (solo service_role)
CREATE TABLE IF NOT EXISTS public.fcm_admin_audit_log (
  id BIGSERIAL PRIMARY KEY,
  action TEXT NOT NULL,
  actor_ip TEXT NOT NULL DEFAULT 'unknown',
  details JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_fcm_admin_audit_log_created_at
  ON public.fcm_admin_audit_log (created_at DESC);

ALTER TABLE public.fcm_admin_audit_log ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.fcm_admin_audit_log FROM anon, authenticated;
GRANT ALL ON public.fcm_admin_audit_log TO service_role;

DROP POLICY IF EXISTS "Acceso exclusivo service_role en fcm_admin_audit_log"
  ON public.fcm_admin_audit_log;
CREATE POLICY "Acceso exclusivo service_role en fcm_admin_audit_log"
  ON public.fcm_admin_audit_log
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- 2. Índices temporales para retención, limpieza y consultas eficientes
CREATE INDEX IF NOT EXISTS idx_fcm_revoked_tokens_expires_at
  ON public.fcm_admin_revoked_tokens (expires_at);

CREATE INDEX IF NOT EXISTS idx_fcm_honeytoken_alerts_triggered_at
  ON public.fcm_honeytoken_alerts (triggered_at DESC);

CREATE INDEX IF NOT EXISTS idx_fcm_traducciones_cache_created_at
  ON public.fcm_traducciones_cache (created_at);

CREATE INDEX IF NOT EXISTS idx_fcm_tickets_soporte_created_at
  ON public.fcm_tickets_soporte (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_fcm_solicitudes_tutoria_created_at
  ON public.fcm_solicitudes_tutoria (created_at DESC);

-- 3. Restricción CHECK para estados de tutorías (seguro e idempotente)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'fcm_solicitudes_tutoria_estado_chk'
  ) THEN
    ALTER TABLE public.fcm_solicitudes_tutoria
      ADD CONSTRAINT fcm_solicitudes_tutoria_estado_chk
      CHECK (estado IN ('pendiente', 'confirmada', 'en_proceso', 'atendida', 'cancelada', 'archivada'))
      NOT VALID;
  END IF;
END $$;

-- 4. Intentar validar restricciones HTTPS previas marcadas como NOT VALID
DO $$
BEGIN
  BEGIN
    ALTER TABLE public.fcm_tesis VALIDATE CONSTRAINT fcm_tesis_url_oficial_https_chk;
  EXCEPTION WHEN OTHERS THEN
    RAISE NOTICE 'Omitida validación de fcm_tesis_url_oficial_https_chk: %', SQLERRM;
  END;
  BEGIN
    ALTER TABLE public.fcm_otros_recursos VALIDATE CONSTRAINT fcm_otros_recursos_url_externa_https_chk;
  EXCEPTION WHEN OTHERS THEN
    RAISE NOTICE 'Omitida validación de fcm_otros_recursos_url_externa_https_chk: %', SQLERRM;
  END;
END $$;

-- 5. Endurecer límites de tamaño (5 MB) y tipos MIME en bucket fcm-assets
UPDATE storage.buckets
SET
  file_size_limit = 5242880,
  allowed_mime_types = ARRAY[
    'image/png',
    'image/jpeg',
    'image/webp',
    'image/avif',
    'application/pdf'
  ]::text[]
WHERE id = 'fcm-assets';

-- 6. Función de limpieza / retención de datos (ejecutar manualmente o vía pg_cron)
CREATE OR REPLACE FUNCTION public.fcm_cleanup_expired_security_data()
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_tokens INT := 0;
  v_alerts INT := 0;
  v_cache  INT := 0;
  v_tickets INT := 0;
BEGIN
  DELETE FROM public.fcm_admin_revoked_tokens
  WHERE expires_at < NOW() - INTERVAL '1 day';
  GET DIAGNOSTICS v_tokens = ROW_COUNT;

  DELETE FROM public.fcm_honeytoken_alerts
  WHERE triggered_at < NOW() - INTERVAL '90 days';
  GET DIAGNOSTICS v_alerts = ROW_COUNT;

  DELETE FROM public.fcm_traducciones_cache
  WHERE created_at < NOW() - INTERVAL '180 days';
  GET DIAGNOSTICS v_cache = ROW_COUNT;

  DELETE FROM public.fcm_tickets_soporte
  WHERE estado_atencion = 'atendido'
    AND created_at < NOW() - INTERVAL '365 days';
  GET DIAGNOSTICS v_tickets = ROW_COUNT;

  RETURN jsonb_build_object(
    'revoked_tokens_deleted', v_tokens,
    'honeytoken_alerts_deleted', v_alerts,
    'translation_cache_deleted', v_cache,
    'old_tickets_deleted', v_tickets,
    'executed_at', NOW()
  );
END;
$$;

REVOKE ALL ON FUNCTION public.fcm_cleanup_expired_security_data() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.fcm_cleanup_expired_security_data() TO service_role;

-- Ejemplo opcional si tienes pg_cron habilitado en Supabase:
-- SELECT cron.schedule('fcm-security-cleanup', '0 4 * * 0', $$SELECT public.fcm_cleanup_expired_security_data();$$);
