# Política de Seguridad — MATHUB (`portal-fcm`)

Gracias por ayudar a mantener segura la comunidad académica de MATHUB.

## Reporte responsable de vulnerabilidades

Si encuentras una vulnerabilidad de seguridad (XSS, CSRF, SSRF, fuga de datos, bypass de autenticación, inyección o exposición de credenciales):

1. **No la publiques públicamente** ni accedas a datos de terceros.
2. Envía un reporte privado con:
   - Descripción clara del impacto y los pasos mínimos para reproducirla.
   - Archivo(s), ruta(s) o cabecera(s) involucradas.
   - Evidencia acotada (sin exfiltrar datos ni afectar disponibilidad).
3. Canales de reporte:
   - **GitHub Security Advisories** (privado) en el repositorio `VierickBy2008/portal-fcm`.
   - Correo de contacto institucional: `decanato.matematicas@unmsm.edu.pe` (o el canal publicado en `/.well-known/security.txt`).

## Alcance

- **Incluido:** código de `portal-fcm`, rutas `/api/*`, reglas RLS en `supabase/`, políticas CSP/WAF y flujos de IA.
- **Fuera de alcance:** pruebas DoS/DDoS, ingeniería social, escaneo agresivo contra infraestructura compartida de terceros (Vercel, Supabase, Google Gemini) o rutas señuelo `honeytoken`.

## Tiempos objetivo de respuesta

- **Acuse de recibo:** hasta 72 horas.
- **Evaluación / triaje:** hasta 7 días calendario.
- **Mitigación de hallazgos críticos:** prioritaria tan pronto se confirme el defecto.

## Prácticas de seguridad en el proyecto

- Node.js **>= 22.0.0** requerido.
- RLS estricto (`service_role` exclusivo) en todas las tablas y almacenamiento `fcm-assets`.
- Ningún secreto debe subirse al repositorio (`.env.local` está ignorado; `gitleaks` corre en CI).
- Ver [docs/INCIDENT_RESPONSE.md](docs/INCIDENT_RESPONSE.md) y [docs/CLOUDFLARE_EDGE_HARDENING.md](docs/CLOUDFLARE_EDGE_HARDENING.md).
