# Checklist de Endurecimiento Externo (Cloudflare, Vercel, Supabase, DNS)

Pasos que viven **fuera del repositorio** y completan las protecciones implementadas en código:

## 1. Vercel (Obligatorio / Prioridad Alta)
- [ ] Verificar **Node.js Version = 22.x** (`@supabase/supabase-js@2.118.0` exige Node ≥ 22).
- [ ] Configurar **Upstash Redis** (`UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN`) para que rate limiting, lockout de 5 intentos, revocación de sesiones, deduplicación de honeytokens y circuit breaker diario de IA funcionen de forma distribuida.
- [ ] Usar **`ADMIN_MASTER_PASSWORD_HASH`** (`scrypt$...`) en vez de `ADMIN_MASTER_PASSWORD` en texto plano.
- [ ] Confirmar `ADMIN_SESSION_SECRET` (≥ 32 chars aleatorios) y `CRON_SECRET` (≥ 32 chars).
- [ ] Activar **Log Drains** (Axiom / Datadog / Better Stack) y monitor de uptime apuntando a `GET /api/health` cada 5 min.

## 2. Supabase (Prioridad Alta)
- [ ] Confirmar ejecución en orden de:
  1. `supabase_portal_config.sql`
  2. `supabase/rls_security_hardening.sql`
  3. `supabase/i18n_translations_cache.sql`
  4. `supabase/security_hardening_v2.sql`
- [ ] Activar **Backups automáticos diarios** (y **PITR** si el plan lo permite) + prueba trimestral de restauración.
- [ ] Verificar que el bucket `fcm-assets` tenga límite `5 MB` y MIME allowlist sin `image/svg+xml` ni `text/html`.

## 3. Cloudflare / Edge delante de dominio propio (Recomendado)
Si conectas un dominio propio (`mathub.pe` o similar) a través de Cloudflare:
- [ ] Proxy DNS activo (nube naranja) en todos los registros `A`/`AAAA`/`CNAME`.
- [ ] **HTTP DDoS Managed Ruleset** + **WAF Managed Rules (OWASP)** activos.
- [ ] **Rate Limiting Rules** en edge:
  - `/api/admin/auth`: máx. 5 req/min/IP → `block` 10 min.
  - `/api/public/translate` y `/api/chat`: máx. 30 req/min/IP → `managed_challenge`.
- [ ] **Cloudflare Access (Zero Trust)** delante de `/admin` (añade MFA/SSO sin reescribir la auth interna).
- [ ] **Cloudflare Turnstile** en formularios públicos (`/contacto`, `/tutorias`, `/tesis`).
- [ ] Activar `TRUST_CLOUDFLARE_PROXY=1` en Vercel **únicamente** si el tráfico pasa siempre por Cloudflare.

## 4. Correo Electrónico (SPF / DKIM / DMARC)
- [ ] Sustituir el remitente sandbox `onboarding@resend.dev` por un dominio verificado (`RESEND_FROM_EMAIL`).
- [ ] Publicar registros DNS en el dominio emisor:
  - **SPF** (`v=spf1 include:... ~all` o `-all`)
  - **DKIM** (selector del proveedor Resend/SMTP)
  - **DMARC** (iniciar en `p=none` para monitoreo, migrar a `p=quarantine` / `p=reject`).

## 5. GitHub Repository Settings
- [ ] Activar **Branch protection** en `main` (PR obligatorio + check `Typecheck, Lint, Tests & Build` requerido).
- [ ] Activar **Dependabot alerts**, **Secret scanning** y **Push protection**.
- [ ] Activar **GitHub Actions** y confirmar que `keep_alive.yml` y `ci.yml` pasen en verde.

## 6. Evolución futura de Autenticación
- Si se incorporan múltiples administradores, migrar la contraseña maestra compartida a **Supabase Auth con MFA (TOTP/WebAuthn)** y roles (`superadmin`, `editor`, `moderador`) sobre `fcm_admin_audit_log`.
