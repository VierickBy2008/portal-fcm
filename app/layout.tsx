import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Merriweather,
  Playfair_Display,
  Cormorant_Garamond,
  Outfit,
  Atkinson_Hyperlegible,
} from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/app/i18n/I18nProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const merriweatherSerif = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const outfitSans = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const atkinsonSans = Atkinson_Hyperlegible({
  variable: "--font-atkinson",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portal-fcm.vercel.app"),
  title: {
    default: "MATHUB | Comunidad Académica Universitaria — Campus Digital 2026",
    template: "%s | MATHUB",
  },
  description:
    "MATHUB — Ecosistema Académico Universitario: 5 Áreas Académicas (A, B, C, D y E), 20 Facultades, Escuelas Profesionales, Plana Docente, Repositorio Académico y Tesis IA.",
  keywords: [
    "MATHUB",
    "Portal Académico MATHUB",
    "Campus Digital MATHUB",
    "UNMSM",
    "Áreas Académicas",
    "Facultades y Escuelas Profesionales",
    "Mallas Curriculares",
    "Repositorio de Tesis IA",
  ],
  openGraph: {
    title: "MATHUB | Comunidad Académica Universitaria — Campus Digital 2026",
    description:
      "Ecosistema digital universitario con áreas académicas, facultades, escuelas profesionales, mallas curriculares, plana docente y búsqueda inteligente de tesis.",
    siteName: "MATHUB",
    locale: "es_PE",
    type: "website",
    images: [
      {
        url: "/icon.png?v=4",
        width: 512,
        height: 512,
        alt: "Logo Oficial MATHUB",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MATHUB | Comunidad Académica Universitaria",
    description:
      "MATHUB — Campus Digital: Áreas A–E, Facultades, Escuelas Profesionales, Plana Docente, Repositorio Académico y Tesis IA.",
    images: ["/icon.png?v=4"],
  },
  icons: {
    icon: [
      { url: "/icon.png?v=4", type: "image/png", sizes: "512x512" },
      { url: "/mathub-logo.svg?v=4", type: "image/svg+xml" },
      { url: "/favicon.ico?v=4", sizes: "any" },
    ],
    shortcut: "/icon.png?v=4",
    apple: "/apple-touch-icon.png?v=4",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} ${merriweatherSerif.variable} ${playfairDisplay.variable} ${cormorantGaramond.variable} ${outfitSans.variable} ${atkinsonSans.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" type="image/png" sizes="512x512" href="/icon.png?v=4" />
        <link rel="icon" type="image/svg+xml" href="/mathub-logo.svg?v=4" />
        <link rel="icon" sizes="any" href="/favicon.ico?v=4" />
        <link rel="shortcut icon" href="/icon.png?v=4" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=4" />
      </head>
      <body className="min-h-full flex flex-col">
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
