# MATHUB (`portal-fcm`)

Plataforma académica universitaria del Perú construida con **Next.js 16 (App Router + Turbopack)**, **React 19**, **TypeScript**, **Supabase** y **Gemini 3.5 Flash-Lite**.

Incluye 5 áreas académicas (A–E), 75 carreras comparables entre universidades licenciadas por SUNEDU, mallas curriculares interactivas, pósters A3, directorio docente, repositorio de tesis y recursos, noticias y logros auto-actualizables, asistente virtual IA y soporte nativo en **16 idiomas** (incluyendo quechua y aimara).

## Requisitos

- **Node.js >= 22.0.0**
- Proyecto **Supabase** (con las migraciones SQL aplicadas)
- (Opcional recomendado) **Upstash Redis** para rate limiting, locks y circuit breakers distribuidos
- (Opcional) **`GEMINI_API_KEY`** para chat IA, traducción dinámica y curación automática

## Instalación y desarrollo

```bash
npm ci
cp .env.example .env.local   # Completa tus variables; nunca subas .env.local a Git
npm run dev
```

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo en `http://localhost:3000` |
| `npm run typecheck` | Verificación estricta de TypeScript (`tsc --noEmit`) |
| `npm run lint` | Análisis estático con ESLint |
| `npm test` | Pruebas automatizadas de seguridad e i18n (`node --test`) |
| `npm run build` | Compilación de producción |

## Base de datos (Supabase SQL)

Ejecuta las migraciones en este orden desde el SQL Editor:
1. `supabase_portal_config.sql`
2. `supabase/rls_security_hardening.sql`
3. `supabase/i18n_translations_cache.sql`
4. `supabase/security_hardening_v2.sql`

## Seguridad y cumplimiento

- Política de reporte responsable: [`SECURITY.md`](SECURITY.md) y `/.well-known/security.txt`
- Respuesta a incidentes y recuperación: [`docs/INCIDENT_RESPONSE.md`](docs/INCIDENT_RESPONSE.md)
- Endurecimiento externo (Cloudflare, Upstash, DNS, Node 22): [`docs/CLOUDFLARE_EDGE_HARDENING.md`](docs/CLOUDFLARE_EDGE_HARDENING.md)
- Política de privacidad (Ley N.° 29733 — Perú): `/privacidad`
- Salud del servicio: `GET /api/health`
