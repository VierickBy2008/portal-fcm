import type { Metadata } from "next";
import PortalFCM from "../page";

export const metadata: Metadata = {
  title: "Directorio de Plana Docente e Investigadores",
  description:
    "Conoce a los catedráticos e investigadores de Matemática, Estadística, Investigación Operativa, Computación Científica y todas las facultades en MATHUB.",
  openGraph: {
    title: "Plana Docente e Investigadores | MATHUB",
    description:
      "Directorio oficial de profesores principales, asociados y auxiliares e investigadores en MATHUB.",
  },
};

export default function DocentesRoutePage() {
  return <PortalFCM />;
}
