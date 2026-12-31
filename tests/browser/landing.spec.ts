import http from "node:http";
import { expect, test, type Page } from "@playwright/test";

// Spec 008. Los valores esperados se copian del contrato de mensaje, no se leen de landing.ts.
const PLAY = "https://play.google.com/store/apps/details?id=cl.almaceo.app";
const BAJADA =
  "Almaceo es una app Android para controlar el stock de tu pyme. Anota lo que entra y lo que sale, con o sin internet.";

/** Texto de cada elemento, sin los avisos para lector de pantalla y con espacios normalizados. */
const texts = (page: Page, selector: string) =>
  page.locator(selector).evaluateAll((els) =>
    els.map((el) => {
      const copy = el.cloneNode(true) as HTMLElement;
      copy.querySelectorAll(".sr-only").forEach((n) => n.remove());
      return copy.textContent!.replace(/\s+/g, " ").trim();
    }),
  );
const section = (name: string) => `[data-section="${name}"]`;

test("[FR-001] [FR-002] a 360×800 se lee qué es y se ve el botón, sin deslizar", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  const hero = page.locator(section("hero"));
  await expect(hero.locator("h1")).toBeInViewport({ ratio: 1 });
  await expect(hero.locator("h1 + p")).toBeInViewport({ ratio: 1 });
  await expect(hero.locator('[data-cta="install"]')).toBeInViewport({ ratio: 1 });
  await expect(hero.locator("h1 + p")).toHaveText(BAJADA);
  await expect(page).toHaveTitle("Almaceo · App Android para controlar el stock de tu pyme");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", BAJADA);
});

test("[FR-003] [FR-005] las secciones van en orden y la prueba no tiene campos ni botones", async ({ page }) => {
  await page.goto("/");
  const order = await page.locator("[data-section]").evaluateAll((els) => els.map((e) => e.getAttribute("data-section")));
  expect(order).toEqual(["header", "hero", "try", "problems", "attributes", "how", "month", "founder", "usecases", "faq", "final", "footer"]);
  await expect(page.locator(`${section("try")} :is(input, button, a)`)).toHaveCount(0);
});

test("[FR-003] [FR-005] [FR-006] [FR-010] [FR-012] los textos son los del contrato", async ({ page }) => {
  await page.goto("/");
  expect(await texts(page, `${section("hero")} [data-hero-note]`)).toEqual(["Sin tarjeta. Después sigues gratis con 1 bodega."]);
  expect(await texts(page, `${section("try")} h2, ${section("try")} li p, ${section("try")} p.font-bold`)).toEqual([
    "¿Tienes claro tu stock? Haz la prueba",
    "Elige un producto que vendas harto.",
    "Anota cuántos crees que quedan.",
    "Ahora anda a contarlos.",
    "¿No calzó? Imagina el resto.",
  ]);
  expect(await texts(page, `${section("problems")} h2, ${section("problems")} h2 + p`)).toEqual(["¿Por qué no calza?", "Con Almaceo lo sabes"]);
  expect(await texts(page, `${section("problems")} [data-pain], ${section("problems")} [data-result]`)).toEqual([
    "«¿Queda?» Y hay que ir a la bodega a mirar.",
    "Cuánto tienes. Cada entrada suma y cada salida resta.",
    "Se acabó y no sabías. Te enteras cuando el cliente ya se fue.",
    "Qué reponer. Pones un mínimo y ves qué quedó por debajo.",
    "Falta mercadería. Nadie recuerda cuándo salió ni por qué.",
    "Qué pasó. Cada salida queda con fecha y motivo.",
  ]);
  expect(await texts(page, `${section("attributes")} h2, ${section("attributes")} li h3, ${section("attributes")} li p`)).toEqual([
    "Hecha para trabajar en bodega",
    "Funciona sin internet", "Se respalda cuando vuelve la señal.",
    "Escanea a oscuras", "El lector de códigos tiene linterna.",
    "Suma a tu equipo", "Tus operadores registran, tú ves todo lo que entra y sale. Gratis para 2 usuarios.",
    "Tu celular es el lector", "Lee códigos de barras y QR.",
  ]);
  expect(await texts(page, `${section("month")} h2, ${section("month")} li, ${section("month")} p`)).toEqual([
    "Tu primer mes, con todo lo de Standard",
    "Varias bodegas",
    "Hasta 10 usuarios, administradores u operadores",
    "Panel web: carga masiva con planilla y descarga para Excel",
    "30 días, sin tarjeta. Después sigues gratis con 1 bodega y 2 usuarios, o eliges un plan.",
  ]);
  expect(await texts(page, `${section("founder")} h2, ${section("founder")} li, ${section("founder")} p, [data-cta="founder"]`)).toEqual([
    "Sé Fundador: paga Standard, usa Premium",
    "Bodegas y usuarios sin límite",
    "Historial completo",
    "Lotes con fecha de vencimiento",
    "Para los primeros 100 que contraten Standard, mientras sigan suscritos.",
    "Quiero ser Fundador",
  ]);
  expect(await texts(page, `${section("final")} h2, ${section("final")} p`)).toEqual([
    "Parte hoy con tu primer producto",
    "App para Android. Sin tarjeta.",
  ]);
});

test("[FR-021] [009/FR-020] 9 rubros, cada uno con su situación y su historia", async ({ page }) => {
  await page.goto("/");
  expect(await texts(page, "[data-rubro] h3, [data-rubro] [data-situation]")).toEqual([
    "Minimarket", "Repones productos todos los días.", "Ferretería", "Cientos de códigos en la lista.",
    "Distribuidora", "Despachos que salen todo el día.", "Bodega", "El celular pierde señal adentro.",
    "Tienda de ropa", "Un modelo en muchas tallas.", "Repuestos", "Piezas casi iguales entre sí.",
    "Pastelería", "Se acaba la harina a medio pedido.", "Verdulería", "Llegan cajas y sacos cada día.",
    "Heladería", "En verano un sabor vuela.",
  ]);
  const stories = await texts(page, "[data-rubro] p:not([data-situation])");
  expect(stories).toHaveLength(9);
  for (const story of stories) expect(story.length).toBeGreaterThan(180);
});

test("[FR-011] 7 preguntas, con la del mes gratis y sin la del lector", async ({ page }) => {
  await page.goto("/");
  const questions = await texts(page, "details summary");
  expect(questions).toHaveLength(7);
  expect(questions.at(-1)).toBe("¿Qué pasa cuando termina el mes gratis?");
  expect(questions.join()).not.toContain("lector de códigos");
  expect((await texts(page, "details p")).at(-1)).toBe(
    "Pasas al plan gratis, sin cobros: 1 bodega, hasta dos usuarios y los últimos 90 días del historial. Si usaste más bodegas, las adicionales quedan solo para consulta. Para seguir con todo, eliges un plan pagado.",
  );
});

test("[FR-009] [FR-014] los botones y enlaces van donde corresponde", async ({ page }) => {
  await page.goto("/");
  const install = page.locator('[data-cta="install"]');
  await expect(install).toHaveCount(4);
  for (const name of ["header", "hero", "month", "final"]) {
    const button = page.locator(`${section(name)} [data-cta="install"]`);
    await expect(button).toHaveAttribute("href", PLAY);
    await expect(button).toContainText("Prueba un mes gratis");
  }
  await expect(page.locator('[data-cta="founder"]')).toHaveAttribute("href", "https://almaceo.cl/planes");

  const links = await page.locator("a").evaluateAll((els) => els.map((a) => [a.textContent!.trim(), a.getAttribute("href")!]));
  const hrefs = (label: string) => links.filter(([text]) => text.startsWith(label)).map(([, href]) => href);
  expect(hrefs("Ingresar")).toEqual(Array(3).fill("https://almaceo.cl"));
  expect(hrefs("Contacto")[0]).toContain("https://wa.me/56957596588");
  expect(hrefs("Política de privacidad")).toEqual(["https://robin-builds.github.io/almaceo-legal/"]);
  expect(links.filter(([, href]) => href.includes("cl.storeflow.app"))).toEqual([]);
});

test("[FR-004] [FR-007] [FR-013] sin montos, porcentajes, autoría de movimientos ni marca antigua", async ({ page }) => {
  await page.goto("/");
  // textContent incluye las respuestas cerradas; los scripts llevan datos internos de Next
  const text = await page.evaluate(() => {
    const copy = document.body.cloneNode(true) as HTMLElement;
    copy.querySelectorAll("script, style").forEach((n) => n.remove());
    return copy.textContent!;
  });
  for (const banned of [/\$|%/, /incomparable/i, /qui[eé]n (lo|registr|hizo|sac)/i, /quedan \d+ cupos/i, /store\s?flow|stock\s?flow/i, /\.xlsx/i])
    expect(text).not.toMatch(banned);
});

test("[FR-019] la dirección antigua redirige a la nueva", async ({ baseURL }) => {
  // node:http y no fetch: fetch no permite fijar la cabecera Host
  const { status, location } = await new Promise<{ status?: number; location?: string }>((resolve, reject) => {
    const url = new URL("/ruta?x=1", baseURL);
    http
      .get(url, { headers: { Host: "storeflow-landing-eight.vercel.app" } }, (res) => {
        res.resume();
        resolve({ status: res.statusCode, location: res.headers.location });
      })
      .on("error", reject);
  });
  expect(status).toBe(308);
  expect(location).toBe("https://conoce.almaceo.cl/ruta?x=1");
});

// Spec 009: marca, prueba animada, tarjetas completas y realce de Fundador

test("[009/FR-001] Almaceo lleva en la bajada los colores de su logo, en ambos temas", async ({ page }) => {
  for (const colorScheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme });
    await page.goto("/");
    const color = (selector: string) => page.locator(selector).first().evaluate((el) => getComputedStyle(el).color);
    const logo = `${section("header")} a span[aria-hidden="true"] > span`;
    expect(await color('[data-brand="first"]')).toBe(await color(`${logo}:nth-child(1)`));
    expect(await color('[data-brand="second"]')).toBe(await color(`${logo}:nth-child(2)`));
  }
});

test("[009/FR-002] [009/FR-003] a 360 px la prueba se activa sola al llegar", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  const list = page.locator(`${section("try")} ol`);
  await expect(list).not.toHaveAttribute("data-seen", /.*/);
  await list.scrollIntoViewIfNeeded();
  await expect(list).toHaveAttribute("data-seen", "true");
  await expect(list.locator(".try-art").last()).toHaveCSS("animation-name", "try-pop");
});

test("[009/FR-003] con mouse cada paso reacciona", async ({ page }) => {
  await page.goto("/");
  const step = page.locator(".try-card").nth(1);
  await step.hover();
  await expect(step.locator(".try-art")).toHaveCSS("animation-name", "try-shake");
});

test("[009/FR-004] [009/FR-005] con movimiento reducido nada se mueve y no hay controles", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.locator(`${section("try")} ol`).scrollIntoViewIfNeeded();
  await page.locator(".try-card").first().hover();
  for (const art of await page.locator(".try-art").all()) await expect(art).toHaveCSS("animation-name", "none");
  await expect(page.locator(`${section("try")} :is(input, button, a)`)).toHaveCount(0);
});

test("[009/FR-006] la tarjeta de dolor reacciona completa desde arriba", async ({ page }) => {
  await page.goto("/");
  const card = page.locator(`${section("problems")} li`).first();
  const background = (part: string) => card.locator(`[${part}]`).evaluate((el) => getComputedStyle(el).backgroundColor);
  const rest = [await background("data-pain"), await background("data-result")];
  await card.locator("[data-pain]").hover();
  await expect.poll(() => background("data-pain")).not.toBe(rest[0]);
  await expect.poll(() => background("data-result")).not.toBe(rest[1]);
});

test("[009/FR-007] a 1366 px los rubros forman 3 filas de 3", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/");
  const tops = await page.locator(`${section("usecases")} li`).evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)));
  expect(tops).toHaveLength(9);
  expect([...new Set(tops)].map((top) => tops.filter((t) => t === top).length)).toEqual([3, 3, 3]);
});

test("[009/FR-009] el botón de Fundador sigue siendo secundario", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('[data-cta="founder"]')).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
});

test("[009/FR-011] el punto de la etiqueta alerta: en bucle, y rojo sin movimiento", async ({ page }) => {
  const dot = page.locator(".alert-dot");
  await page.goto("/");
  await expect(dot).toHaveCSS("animation-name", "alert-dot");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(dot).toHaveCSS("animation-name", "none");
  await expect(dot).toHaveCSS("background-color", /rgb\((239, 68, 68|220, 38, 38)\)/);
});

test("[009/FR-012] [009/FR-013] [009/FR-014] a 360 px las tarjetas se animan al verse", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  for (const card of [".pain-card", ".art-card"]) {
    const first = page.locator(card).first();
    await first.scrollIntoViewIfNeeded();
    await expect(first).toHaveAttribute("data-seen", "true");
  }
  await expect(page.locator(".pain-card .result-row").first()).toHaveCSS("animation-name", "light-up");
  await expect(page.locator(".art-card .art")).toHaveCount(4);
});

test("[009/FR-016] al tocar un rubro se muestra solo su texto", async ({ page }) => {
  await page.goto("/");
  const picker = page.locator("[data-tabs]");
  await expect(picker.locator("button svg")).toHaveCount(9);
  await expect(picker.locator("[data-rubro]:visible")).toHaveCount(1);
  await picker.getByRole("button", { name: "Heladería" }).click();
  // Ningún rubro pasa las 600 palabras ni las 7 pantallas a 360 px
  await page.setViewportSize({ width: 360, height: 800 });
  for (const button of await picker.locator("button").all()) {
    await button.click();
    const { words, screens } = await page.evaluate(() => ({
      words: document.querySelector("main")!.innerText.trim().split(/\s+/).length,
      screens: document.documentElement.scrollHeight / innerHeight,
    }));
    expect(words).toBeLessThanOrEqual(600);
    expect(screens).toBeLessThanOrEqual(7);
  }
  await picker.getByRole("button", { name: "Heladería" }).click();
  await expect(picker.locator("[data-rubro]:visible p").last()).toContainText("pero hay pistacho");
});

test("[009/FR-017] [009/FR-019] dolores sin íconos y el botón del encabezado en una línea", async ({ page }) => {
  await page.setViewportSize({ width: 345, height: 800 });
  await page.goto("/");
  await expect(page.locator(`${section("problems")} li svg`)).toHaveCount(0);
  const box = await page.locator(`${section("header")} [data-cta="install"]`).boundingBox();
  expect(box!.height).toBeLessThanOrEqual(46);
});
