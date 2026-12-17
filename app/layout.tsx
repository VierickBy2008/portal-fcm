import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Merriweather,
  Playfair_Display,
  Outfit,
  Atkinson_Hyperlegible,
} from "next/font/google";
import "./globals.css";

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
    default: "UNMSM | Universidad Nacional Mayor de San Marcos — Campus Digital 2026",
    template: "%s | UNMSM",
  },
  description:
    "Campus Digital Universitario de la Universidad Nacional Mayor de San Marcos (UNMSM): 5 Áreas Académicas (A, B, C, D y E), 20 Facultades, Escuelas Profesionales, Plana Docente y Repositorio de Tesis IA.",
  keywords: [
    "UNMSM",
    "Universidad Nacional Mayor de San Marcos",
    "Decana de América",
    "Áreas Académicas UNMSM",
    "Facultades UNMSM",
    "Mallas Curriculares UNMSM",
    "Repositorio de Tesis IA",
    "San Marcos",
  ],
  openGraph: {
    title: "UNMSM | Universidad Nacional Mayor de San Marcos — Campus Digital 2026",
    description:
      "Ecosistema digital de la Decana de América con las 5 áreas académicas, 20 facultades, escuelas profesionales, plana docente e investigación científica.",
    siteName: "Universidad Nacional Mayor de San Marcos - UNMSM",
    locale: "es_PE",
    type: "website",
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        alt: "Escudo Universidad Nacional Mayor de San Marcos - UNMSM",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "UNMSM | Universidad Nacional Mayor de San Marcos",
    description:
      "Campus Digital UNMSM: Áreas A–E, 20 Facultades, Escuelas Profesionales, Plana Docente, Repositorio Académico y Tesis IA.",
    images: ["/icon.png"],
  },
  icons: {
    icon: [
      { url: "/icon.png?v=3", type: "image/png", sizes: "512x512" },
      { url: "/favicon.ico?v=3", sizes: "any" },
    ],
    shortcut: "/icon.png?v=3",
    apple: "/apple-touch-icon.png?v=3",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} ${merriweatherSerif.variable} ${playfairDisplay.variable} ${outfitSans.variable} ${atkinsonSans.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" type="image/png" sizes="512x512" href="/icon.png?v=3" />
        <link rel="icon" sizes="any" href="/favicon.ico?v=3" />
        <link rel="shortcut icon" href="/icon.png?v=3" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=3" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
