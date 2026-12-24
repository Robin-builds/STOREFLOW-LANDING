import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { URLS, landing } from "@/content/landing";
import "./globals.css";

// Tipografía de la app (Type.kt). next/font la autoaloja: sin peticiones a Google en runtime.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL(URLS.site),
  title: landing.meta.title,
  description: landing.meta.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: landing.brand.wordmark.accessibleName,
    title: landing.meta.title,
    description: landing.meta.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: landing.meta.title,
    description: landing.meta.description,
  },
};

// Color de la barra del navegador móvil según el tema del sistema (fondos de cada tema)
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#131620" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL" className={jakarta.variable}>
      <body>{children}</body>
    </html>
  );
}
