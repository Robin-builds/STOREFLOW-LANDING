import { expect, test } from "@playwright/test";

// Spec 006: página comprimida y sin botón de tema

for (const [width, height] of [[360, 800], [390, 844], [768, 1024], [1366, 768], [1440, 900]]) {
  test(`SC-001 [006/FR-001] [007/FR-011] máximo 7 pantallas a ${width}×${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    expect(total / height).toBeLessThanOrEqual(7);
  });
}

test("[008/FR-016] máximo 600 palabras visibles con las preguntas cerradas", async ({ page }) => {
  await page.goto("/");
  const words = await page.evaluate(() => {
    const main = document.querySelector("main")!;
    // Los avisos para lector de pantalla no se ven: se quitan antes de contar
    main.querySelectorAll(".sr-only").forEach((n) => n.remove());
    return main.innerText.trim().split(/\s+/).length;
  });
  expect(words).toBeLessThanOrEqual(600);
});

for (const width of [390, 1366]) {
  test(`SC-005 [006/FR-005] nada escondido ni con desplazamiento lateral a ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    const { hidden, sideways } = await page.evaluate(() => {
      const visible = new Set<string>();
      const concealed: string[] = [];
      const lateral: string[] = [];
      for (const el of document.querySelectorAll<HTMLElement>("body *")) {
        if (el.scrollWidth > el.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(el).overflowX)) lateral.push(el.className);
        // Preguntas, rubros y recorrido pueden ocultar; .sr-only son avisos para lector de pantalla
        if (el.closest("details, [data-tabs], [data-carousel], .sr-only, script, style, noscript")) continue;
        const own = [...el.childNodes].filter((n) => n.nodeType === Node.TEXT_NODE).map((n) => n.textContent).join("").trim();
        if (!own) continue;
        if (el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) visible.add(own);
        else concealed.push(own);
      }
      // Se acepta lo oculto que está a la vista en otra parte ("Ingresar" del encabezado en celular)
      return { hidden: concealed.filter((t) => !visible.has(t)), sideways: lateral };
    });
    expect(hidden).toEqual([]);
    expect(sideways).toEqual([]);
  });

  test(`SC-006 [006/FR-006] texto de 14 px o más y botones de 44 px o más a ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    const bad = await page.evaluate(() => {
      const found: string[] = [];
      for (const el of document.querySelectorAll<HTMLElement>("body *")) {
        if (el.closest(".sr-only, script, style") || !el.checkVisibility()) continue;
        const own = [...el.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.textContent!.trim());
        const size = parseFloat(getComputedStyle(el).fontSize);
        if (own && size < 14) found.push(`${size}px: ${el.textContent}`);
        const tall = el.getBoundingClientRect().height;
        if (el.matches("button, summary, a.rounded-button") && tall < 44) found.push(`${tall}px de alto: ${el.getAttribute("aria-label") ?? el.textContent}`);
      }
      return found;
    });
    expect(bad).toEqual([]);
  });
}

const BACKGROUND = { light: "rgb(255, 255, 255)", dark: "rgb(19, 22, 32)" };
for (const scheme of ["light", "dark"] as const) {
  for (const mode of ["con JavaScript", "sin JavaScript", "con una elección anterior guardada"]) {
    test(`SC-009 [006/FR-010] dispositivo en ${scheme}, ${mode}`, async ({ browser, baseURL }) => {
      const context = await browser.newContext({ baseURL, colorScheme: scheme, javaScriptEnabled: mode !== "sin JavaScript" });
      if (mode.startsWith("con una")) {
        const opposite = scheme === "light" ? "dark" : "light";
        await context.addInitScript((value) => localStorage.setItem("almaceo-theme", value), opposite);
      }
      const page = await context.newPage();
      await page.goto("/");
      await expect(page.locator("body")).toHaveCSS("background-color", BACKGROUND[scheme]);
      await context.close();
    });
  }
}
