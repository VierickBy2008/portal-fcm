# Playbook de Respuesta a Incidentes — MATHUB (`portal-fcm`)

Guía operativa rápida ante alertas de seguridad, abuso o caídas.

## 1. Alerta crítica de Honeytoken (`HT-*`)
1. Revisar el evento en `/admin` (pestaña Firewall) o en Supabase `fcm_honeytoken_alerts` y `fcm_admin_audit_log`.
2. Descartar falsos positivos (crawlers benignos sobre `robots.txt` o pruebas internas).
3. Si se usó una contraseña señuelo (`HT-CRED-ADMIN-01`) o hay escaneo sostenido:
   - Cambiar modo del WAF en `/admin` a `strict` o `under_attack`.
   - Bloquear la IP/ASN en **Vercel Firewall** o **Cloudflare WAF**.
   - Si existe sospecha de compromiso de secretos, ejecutar rotación inmediata (Sección 2).

## 2. Sospecha de compromiso de sesión o secretos
1. **Invalidar sesiones activas:** rotar `ADMIN_SESSION_SECRET` en Vercel (`openssl rand -hex 32`) — esto invalida de golpe todas las cookies HMAC firmadas.
2. **Cambiar contraseña maestra:** generar nuevo hash `scrypt$<salt>$<hash>` y actualizar `ADMIN_MASTER_PASSWORD_HASH` (retirar `ADMIN_MASTER_PASSWORD` en texto plano).
3. **Rotar claves de servicio:**
   - `SUPABASE_SERVICE_ROLE_KEY` (si hubo fuga de backend/CI).
   - `GEMINI_API_KEY` (si hubo fuga o consumo anómalo).
   - `CRON_SECRET` y `UPSTASH_REDIS_REST_TOKEN`.
4. Redesplegar en Vercel y verificar `GET /api/health`.

## 3. Pico de gasto en Gemini / abuso de `/api/public/translate` o `/api/chat`
1. Revisar métricas de consumo en Google AI Studio / Cloud Console.
2. Activar modo WAF `under_attack` en `/admin`.
3. Reducir temporalmente `AI_DAILY_CHAT_LIMIT` o `AI_DAILY_TRANSLATE_CHUNKS_LIMIT` en Vercel (valor `1` desactiva consumo efectivo dejando fallback local/español).
4. Si la tabla `fcm_traducciones_cache` recibió entradas indeseadas, depurar filas recientes desde Supabase SQL Editor.

## 4. Incidente de datos personales (Ley N.° 29733 — Perú)
1. Contener el acceso afectado y preservar evidencia en `fcm_admin_audit_log` (no ejecutar `clear_events`).
2. Evaluar alcance: tablas afectadas (`fcm_tickets_soporte`, `fcm_solicitudes_tutoria`), cantidad de titulares y tipo de datos.
3. Notificar al responsable institucional y, cuando corresponda legalmente, a la Autoridad Nacional de Protección de Datos Personales y a los titulares afectados.

## 5. Respaldos y prueba de recuperación (DR)
- **Nota:** la descarga JSON desde `/admin` es solo una copia parcial de contenido editorial, **NO** un respaldo completo de BD ni Storage.
- Habilitar **Backups diarios / Point-in-Time Recovery (PITR)** en Supabase o ejecutar `pg_dump` cifrado (`age` / `gpg`) de forma semanal hacia almacenamiento externo inmutable.
- **RPO objetivo sugerido:** ≤ 24 h (≤ 5 min con PITR). **RTO objetivo sugerido:** ≤ 4 h.
- Probar restauración en un proyecto Supabase de staging al menos una vez por trimestre.
