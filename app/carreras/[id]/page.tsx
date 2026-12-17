import type { Metadata } from "next";
import PortalFCM from "../../page";
import { CARRERAS_INICIALES } from "../../data/portalInitialData";

export function generateStaticParams() {
  return CARRERAS_INICIALES.map((c) => ({ id: c.id }));
}

export const metadata: Metadata = {
  title: "Áreas Académicas, Facultades y Escuelas Profesionales | UNMSM",
  description:
    "Explora las 5 áreas académicas (A, B, C, D y E), las 20 facultades y las escuelas profesionales de la Universidad Nacional Mayor de San Marcos (UNMSM).",
  openGraph: {
    title: "Escuelas Profesionales y Planes de Estudio 2026 | UNMSM",
    description:
      "Plan de estudios 2026, malla curricular interactiva con resaltado de prerrequisitos, trípticos oficiales y perfil del graduado en la UNMSM.",
  },
};

export default function CarreraRoutePage() {
  return <PortalFCM />;
}
