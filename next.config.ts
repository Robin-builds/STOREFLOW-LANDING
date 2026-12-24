import path from "node:path";
import type { NextConfig } from "next";
import { URLS } from "./src/content/landing";

// Dirección anterior de la landing. Vive aquí y no en landing.ts porque ese archivo llega al
// JS del navegador y publicaría la marca antigua (spec 005, FR-018).
const LEGACY_HOST = "storeflow-landing-eight.vercel.app";

const nextConfig: NextConfig = {
  // FR-021: quien abra la dirección anterior llega a la nueva, con la misma ruta y parámetros.
  // permanent = 308. Requiere que el dominio anterior siga asignado al proyecto en Vercel.
  redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: LEGACY_HOST }],
        destination: `${URLS.site}/:path*`,
        permanent: true,
      },
    ];
  },
  turbopack: {
    // Fija la raíz al proyecto: hay un package-lock.json suelto en una carpeta superior
    // que Next tomaría como raíz y genera un warning en el build.
    root: path.resolve(process.cwd()),
    // Tailwind v4 se procesa con su loader de Turbopack (configurado por create-next-app 16)
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
