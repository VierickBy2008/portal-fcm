import type { Metadata } from "next";
import PortalFCM from "../page";

export const metadata: Metadata = {
  title: "Orgullo Universitario • Galería de Excelencia Estudiantil | MATHUB",
  description:
    "Conoce los logros internacionales, becas, hackatones y publicaciones científicas de estudiantes destacados de las universidades del Perú en MATHUB.",
  openGraph: {
    title: "Orgullo Universitario | MATHUB",
    description:
      "Galería de reconocimientos y logros estudiantiles destacados de las universidades del Perú en MATHUB.",
  },
};

export default function OrgulloRoutePage() {
  return <PortalFCM />;
}
