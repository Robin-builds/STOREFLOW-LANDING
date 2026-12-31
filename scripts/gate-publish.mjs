/*
 * Guarda de publicación (spec 005, FR-013 y FR-017). Corre antes de `next build`.
 * En producción detiene el build si el destino de "Prueba un mes gratis", la política de privacidad o la
 * dirección nueva no responden 200. Un build fallido deja en pie la versión publicada.
 * En local y en las vistas previas no consulta nada.
 */
if (process.env.VERCEL_ENV !== "production") process.exit(0);

// Node >= 22.18 importa TypeScript directamente: las URLs salen de la única fuente
const { URLS } = await import("../src/content/landing.ts");

const targets = [
  // gl=CL: el servidor de build está fuera de Chile y la ficha de Google Play podría depender del país
  ["Prueba un mes gratis", URLS.install.includes("play.google.com") ? `${URLS.install}&hl=es_CL&gl=CL` : URLS.install],
  ["Política de privacidad", URLS.privacyPolicy],
  // La dirección antigua redirige aquí con un 308 que los navegadores guardan
  ["Dirección nueva", URLS.site],
];

const failures = [];
for (const [name, url] of targets) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(20_000) });
    if (res.status !== 200) failures.push(`${name}: respondió ${res.status} (${url})`);
  } catch (error) {
    failures.push(`${name}: sin respuesta, ${error.message} (${url})`);
  }
}

if (failures.length > 0) {
  console.error("\nPublicación bloqueada (spec 005, FR-013 y FR-017):");
  for (const failure of failures) console.error(`  - ${failure}`);
  // exitCode y no exit(): en Windows, exit() con conexiones de fetch abiertas puede abortar Node
  process.exitCode = 1;
} else {
  console.log("Guarda de publicación: los destinos responden.");
}
