import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidad y Protección de Datos | MATHUB",
  description:
    "Información sobre tratamiento de datos personales, cookies, inteligencia artificial y derechos ARCO conforme a la Ley N.° 29733 (Perú).",
};

export default function PrivacidadPage() {
  return (
    <main className="min-h-screen bg-[#020B18] text-slate-100 py-14 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="space-y-3 border-b border-white/10 pb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-300 hover:text-amber-200"
          >
            ← Volver a MATHUB
          </Link>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            Política de Privacidad y Protección de Datos
          </h1>
          <p className="text-sm text-slate-400">
            Última actualización: diciembre de 2026 • Referencia normativa: Ley N.° 29733 (Ley de
            Protección de Datos Personales del Perú) y su reglamento.
          </p>
        </div>

        <section className="space-y-3 text-sm leading-relaxed text-slate-300">
          <h2 className="text-lg font-bold text-white">1. Datos que recopilamos</h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Mesa de ayuda / Contacto:</strong> nombre, correo electrónico, asunto y mensaje
              enviado voluntariamente.
            </li>
            <li>
              <strong>Solicitudes de tutoría:</strong> nombre, correo institucional, código de
              estudiante, curso y motivo de consulta.
            </li>
            <li>
              <strong>Aportes comunitarios (materiales, tesis, reseñas docentes):</strong> datos
              enviados para moderación académica antes de su publicación.
            </li>
            <li>
              <strong>Seguridad técnica:</strong> registros técnicos temporales de solicitudes
              bloqueadas por el cortafuegos (WAF) y trampas honeytoken para prevenir abuso.
            </li>
          </ul>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-slate-300">
          <h2 className="text-lg font-bold text-white">2. Cookies y almacenamiento local</h2>
          <p>
            MATHUB utiliza únicamente cookies y almacenamiento local estrictamente necesarios:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <code>mathub_lang</code>: recuerda tu idioma preferido entre los 16 disponibles.
            </li>
            <li>
              <code>mathub_i18n_dyn_v3_*</code>: caché local de traducciones de contenido público
              para evitar llamadas repetidas.
            </li>
            <li>
              <code>fcm_admin_session</code>: cookie <code>HttpOnly</code>,{" "}
              <code>SameSite=Strict</code> y <code>Secure</code> exclusiva para administradores.
            </li>
          </ul>
          <p>No utilizamos cookies publicitarias ni rastreadores de terceros.</p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-slate-300">
          <h2 className="text-lg font-bold text-white">3. Uso de Inteligencia Artificial</h2>
          <p>
            El Asistente Virtual, la traducción dinámica y la indexación bibliográfica procesan
            consultas públicas y textos académicos con proveedores de IA en la nube. No ingreses
            contraseñas, documentos de identidad ni datos sensibles en el chat o en formularios
            públicos.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-slate-300">
          <h2 className="text-lg font-bold text-white">4. Retención y seguridad</h2>
          <p>
            Los datos privados de soporte y tutorías se almacenan en tablas con{" "}
            <strong>Row Level Security (RLS)</strong> restringidas al servidor. Los registros de
            seguridad, tokens revocados y cachés temporales cuentan con políticas de depuración
            periódica.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-slate-300">
          <h2 className="text-lg font-bold text-white">5. Derechos ARCO y rectificación</h2>
          <p>
            Puedes solicitar el acceso, rectificación, cancelación u oposición (ARCO) sobre tus
            datos personales, así como reportar contenido inexacto en reseñas docentes o fichas
            públicas, a través de la sección de{" "}
            <Link href="/contacto" className="text-amber-300 underline hover:text-amber-200">
              Contacto
            </Link>{" "}
            o del canal de reporte de seguridad descrito en <code>/.well-known/security.txt</code>.
          </p>
        </section>
      </div>
    </main>
  );
}
