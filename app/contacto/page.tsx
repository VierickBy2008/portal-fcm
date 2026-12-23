import type { Metadata } from "next";
import PortalFCM from "../page";

export const metadata: Metadata = {
  title: "Mesa de Partes y Contacto Institucional",
  description:
    "Canales de atención estudiantil, teléfonos y anexos por escuela profesional, ubicación y formulario de consultas en MATHUB.",
  openGraph: {
    title: "Contacto y Atención Estudiantil | MATHUB",
    description:
      "Directorio telefónico, anexos y canal de atención en línea de la comunidad académica MATHUB.",
  },
};

export default function ContactoRoutePage() {
  return <PortalFCM />;
}
