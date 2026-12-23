import type { Metadata } from "next";
import PortalFCM from "../page";

export const metadata: Metadata = {
  title: "Orgullo San Marquino • Galería de Excelencia Estudiantil",
  description:
    "Conoce los logros internacionales, becas, hackatones y publicaciones científicas de la comunidad estudiantil en MATHUB.",
  openGraph: {
    title: "Orgullo San Marquino | MATHUB",
    description:
      "Galería oficial de reconocimientos y logros estudiantiles en MATHUB.",
  },
};

export default function OrgulloRoutePage() {
  return <PortalFCM />;
}
