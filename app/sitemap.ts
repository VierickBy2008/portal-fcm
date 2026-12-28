import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://portal-fcm.vercel.app").replace(
    /\/+$/,
    ""
  );
  const now = new Date();
  const routes = [
    "",
    "/noticias",
    "/orgullo",
    "/docentes",
    "/tesis",
    "/recursos",
    "/repositorio",
    "/tutorias",
    "/transparencia",
    "/contacto",
    "/privacidad",
    "/areas/area-a",
    "/areas/area-b",
    "/areas/area-c",
    "/areas/area-d",
    "/areas/area-e",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/noticias" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.7,
  }));
}
