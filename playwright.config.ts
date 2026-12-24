import { defineConfig } from "@playwright/test";

// Pruebas de navegador de la spec 005 (SC-009 y SC-017). Necesitan un build hecho:
// `npm run verify` compila y las ejecuta; sueltas, `npm run build && npm run test:browser`.
const PORT = 3100;

export default defineConfig({
  testDir: "tests/browser",
  fullyParallel: true,
  workers: 4,
  reporter: "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    // Usa el Chrome instalado: no descarga otro navegador
    channel: "chrome",
    colorScheme: "light",
  },
  webServer: {
    command: `node node_modules/next/dist/bin/next start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    // Nunca reutiliza un servidor ajeno: podría estar sirviendo otra versión
    reuseExistingServer: false,
  },
});
