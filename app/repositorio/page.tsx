import type { Metadata } from "next";
import PortalFCM from "../page";

export const metadata: Metadata = {
  title: "Repositorio Académico Comunitario",
  description:
    "Repositorio estudiantil y académico de sílabos, exámenes pasados, apuntes de clase, libros y código fuente por escuela y ciclo en MATHUB.",
  openGraph: {
    title: "Repositorio Académico Comunitario | MATHUB",
    description:
      "Descarga y comparte material académico verificado para las escuelas profesionales en MATHUB.",
  },
};

export default function RepositorioRoutePage() {
  return <PortalFCM />;
}
