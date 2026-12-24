import type { Metadata } from "next";
import PortalFCM from "../page";

export const metadata: Metadata = {
  title: "Repositorio de Tesis e Investigación | MATHUB",
  description:
    "Buscador de tesis universitarias por tema, autor, asesor, universidad y año con enlaces directos a repositorios oficiales.",
};

export default function TesisRoutePage() {
  return <PortalFCM />;
}
