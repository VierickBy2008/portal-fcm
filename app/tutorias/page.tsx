import type { Metadata } from "next";
import PortalFCM from "../page";

export const metadata: Metadata = {
  title: "Sistema Automatizado de Tutorías Académicas con IA",
  description:
    "Plataforma de emparejamiento algorítmico de horarios y asignación de profesores consejeros para estudiantes en MATHUB.",
  openGraph: {
    title: "Sistema de Tutorías con IA | MATHUB",
    description:
      "Organización inteligente de tutorías académicas mediante IA en MATHUB.",
  },
};

export default function TutoriasRoutePage() {
  return <PortalFCM />;
}
