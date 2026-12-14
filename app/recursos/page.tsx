import type { Metadata } from "next";
import PortalFCM from "../page";

export const metadata: Metadata = {
  title: "Otros Recursos Académicos | MATHUB",
  description:
    "Papers científicos, libros de acceso abierto, datasets, software y guías transversales para la comunidad universitaria.",
};

export default function RecursosRoutePage() {
  return <PortalFCM />;
}
