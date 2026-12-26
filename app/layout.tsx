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

const TRANSLATION_SPLASH_BOOTSTRAP = `(function(){try{var p=(location.pathname||'').toLowerCase();var h=(location.hash||'').toLowerCase();if(p.indexOf('/admin')===0||p.indexOf('/tutorias')===0||h.indexOf('#/admin')===0||h.indexOf('#/tutorias')===0){return;}var m=document.cookie.match(/(?:^|;\\s*)googtrans=\\/[^\\/;]+\\/([^;\\s]+)/);if(!m||!m[1])return;var lang=decodeURIComponent(m[1]);if(lang&&lang!=='es'){document.documentElement.setAttribute('data-mathub-translating','1');document.documentElement.setAttribute('data-mathub-target-lang',lang);window.setTimeout(function(){document.documentElement.removeAttribute('data-mathub-translating');},7000);}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${merriweatherSerif.variable} ${playfairDisplay.variable} ${cormorantGaramond.variable} ${outfitSans.variable} ${atkinsonSans.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" type="image/png" sizes="512x512" href="/icon.png?v=4" />
        <link rel="icon" type="image/svg+xml" href="/mathub-logo.svg?v=4" />
        <link rel="icon" sizes="any" href="/favicon.ico?v=4" />
        <link rel="shortcut icon" href="/icon.png?v=4" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=4" />
        <script dangerouslySetInnerHTML={{ __html: TRANSLATION_SPLASH_BOOTSTRAP }} />
      </head>
      <body className="min-h-full flex flex-col">
        {/* Pantalla oficial pre-hidratación: evita destello en español al recargar con otro idioma */}
        <div
          id="mathub-pre-translate-splash"
          aria-hidden="true"
          translate="no"
          className="notranslate fixed inset-0 z-[9998] items-center justify-center p-6"
          style={{
            background:
              "radial-gradient(circle at 20% 20%, rgba(176,21,26,0.22), transparent 46%), radial-gradient(circle at 82% 78%, rgba(217,119,6,0.16), transparent 42%), linear-gradient(145deg, #001126 0%, #00234d 52%, #021836 100%)",
          }}
        >
          <div className="relative w-full max-w-md rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-xl shadow-2xl px-8 py-9 text-center text-white">
            <div
              className="absolute inset-x-10 top-0 h-[2px] rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, #fbbf24 35%, #d11d22 65%, transparent 100%)",
              }}
            />
            <div className="relative mx-auto w-24 h-24 flex items-center justify-center mb-5">
              <div className="mathub-tr-spinner absolute inset-0 rounded-full border-2 border-white/15 border-t-amber-300 border-r-red-400" />
              <div className="w-[74px] h-[74px] rounded-2xl bg-[#001a3a]/85 border border-white/15 shadow-lg flex items-center justify-center p-2.5">
                <img
                  src="/mathub-logo.svg"
                  alt="Logo Oficial MATHUB"
                  width={54}
                  height={54}
                  className="w-full h-full object-contain select-none"
                />
              </div>
            </div>
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="text-xl font-extrabold tracking-[0.2em] text-white leading-none">
                MATHUB
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#9e1419] border border-red-300/30 text-white">
                Campus 2026
              </span>
            </div>
            <p className="text-sm text-blue-100/90 font-medium leading-relaxed mb-5">
              Aplicando idioma del portal…
            </p>
            <div className="relative h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="mathub-tr-bar-fill h-full w-full rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, #b0151a 0%, #fbbf24 55%, #ffffff 100%)",
                }}
              />
            </div>
            <p className="mt-4 text-[11px] text-blue-200/70">
              Comunidad Académica Universitaria
            </p>
          </div>
        </div>
        {children}
      </body>
    </html>
  );
}
