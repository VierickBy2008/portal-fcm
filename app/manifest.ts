import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MATHUB — Ecosistema Académico Universitario del Perú",
    short_name: "MATHUB",
    description:
      "Plataforma universitaria con 75 carreras, mallas interactivas, pósters A3, docentes, tesis y noticias de universidades licenciadas del Perú.",
    start_url: "/",
    display: "standalone",
    background_color: "#020B18",
    theme_color: "#002855",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
