import type { Metadata } from "next";
import PortalFCM from "../page";

export const metadata: Metadata = {
  title: "Hemeroteca y Archivo Oficial de Noticias",
  description:
    "Consulta todos los comunicados oficiales, eventos académicos, seminarios y convocatorias de MATHUB.",
  openGraph: {
    title: "Hemeroteca y Archivo Oficial de Noticias | MATHUB",
    description:
      "Archivo histórico de noticias, eventos, congresos y comunicados académicos en MATHUB.",
  },
};

export default function NoticiasRoutePage() {
  return <PortalFCM />;
}
