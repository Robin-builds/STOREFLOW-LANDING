import { expect, test } from "@playwright/test";

test("SC-009 [FR-009] el recorrido avanza solo, se pausa y se reanuda con teclado", async ({ page }) => {
  await page.goto("/");
  const carousel = page.locator("[data-carousel]");
  await expect(carousel).not.toHaveAttribute("data-active", "0", { timeout: 6000 });

  const pause = page.getByRole("button", { name: "Pausar recorrido" });
  await pause.focus();
  await page.keyboard.press("Enter");
  const play = page.getByRole("button", { name: "Reanudar recorrido" });
  await expect(play).toBeFocused();
  // El foco también pausa: se quita para probar que manda el botón
  await play.blur();
  const stopped = await carousel.getAttribute("data-active");
  await page.waitForTimeout(3200); // más que los 2,5 s de una pantalla
  await expect(carousel).toHaveAttribute("data-active", stopped!);

  await play.focus();
  await page.keyboard.press("Enter");
  await expect(carousel).not.toHaveAttribute("data-active", stopped!, { timeout: 6000 });
});

test("SC-009 [FR-009] los indicadores cambian de pantalla con teclado", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /^Mostrar pantalla 3 de 5/ }).focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("[data-carousel]")).toHaveAttribute("data-active", "2");
  await expect(page.locator('[data-slide="2"]')).toBeVisible();
});

test("SC-009 [FR-009] el tema cambia con teclado y se recuerda", async ({ page }) => {
  await page.goto("/");
  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-theme", "light");
  const toggle = page.locator('[data-section="header"]').getByRole("button", { name: "Modo oscuro" });
  // aria-pressed aparece al hidratar: antes de eso el botón no responde
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await toggle.focus();
  await page.keyboard.press("Space");
  await expect(html).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "dark");
});

test("SC-009 [FR-009] el enlace de salto es el primer foco y lleva al contenido", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Saltar al contenido" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#contenido$/);
});

test("SC-009 [FR-009] las preguntas abren y cierran con teclado", async ({ page }) => {
  await page.goto("/");
  const first = page.locator("details").first();
  await first.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(first.locator("p")).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(first.locator("p")).toBeHidden();
});

test("SC-009 [FR-009] enfocar un botón con teclado resalta su tarjeta (spec 004)", async ({ page }) => {
  await page.goto("/");
  const card = page.locator('[data-section="accountants"] .card-hover');
  const shadow = () => card.evaluate((el) => getComputedStyle(el).boxShadow);
  const rest = await shadow();
  // Una tecla previa hace que el navegador trate el foco como de teclado (:focus-visible)
  await page.keyboard.press("Tab");
  await page.locator('[data-cta="accountant"]').focus();
  await expect.poll(shadow).not.toBe(rest);
});

test.describe("sin JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("SC-009 [FR-009] se ven la primera pantalla y las preguntas, que abren y cierran", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('[data-slide="0"]')).toBeVisible();
    await expect(page.locator('[data-slide="1"]')).toBeHidden();
    const first = page.locator("details").first();
    await first.locator("summary").click();
    await expect(first.locator("p")).toBeVisible();
    await first.locator("summary").click();
    await expect(first.locator("p")).toBeHidden();
  });
});
