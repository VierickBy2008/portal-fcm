import type { Metadata } from "next";
import PortalFCM from "../page";

export const metadata: Metadata = {
  title: "Portal de Transparencia y Documentos Oficiales",
  description:
    "Consulta Resoluciones Decanales, Resoluciones Rectorales, Plan Operativo Institucional (POI), Memorias de Gestión y Actas de Consejo en MATHUB.",
  openGraph: {
    title: "Portal de Transparencia Institucional | MATHUB",
    description:
      "Repositorio normativo de Resoluciones, POI, Memorias y Presupuesto en MATHUB.",
  },
};

export default function TransparenciaRoutePage() {
  return <PortalFCM />;
}
