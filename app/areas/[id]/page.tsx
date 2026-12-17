import type { Metadata } from "next";
import PortalFCM from "../../page";
import { AREAS_UNMSM_INICIALES } from "../../data/unmsmEstructuraData";

export function generateStaticParams() {
  return AREAS_UNMSM_INICIALES.map((a) => ({ id: a.id }));
}

export const metadata: Metadata = {
  title: "Áreas Académicas y Facultades | Universidad Nacional Mayor de San Marcos",
  description:
    "Explora las facultades y escuelas profesionales de cada Área Académica de la Universidad Nacional Mayor de San Marcos (UNMSM).",
};

export default function AreaRoutePage() {
  return <PortalFCM />;
}
