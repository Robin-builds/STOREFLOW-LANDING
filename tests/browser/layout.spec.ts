import { expect, test } from "@playwright/test";

for (const width of [360, 768, 1440]) {
  test(`SC-017 sin scroll horizontal a ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const { scroll, client } = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      client: document.documentElement.clientWidth,
    }));
    expect(scroll).toBeLessThanOrEqual(client);
  });
}

test("SC-017 [US-1] a 390×844 se ven H1, bajada y botón sin desplazarse", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const hero = page.locator('[data-section="hero"]');
  await expect(hero.locator("h1")).toBeInViewport({ ratio: 1 });
  await expect(hero.locator("h1 + p")).toBeInViewport({ ratio: 1 });
  await expect(hero.locator('[data-cta="install"]')).toBeInViewport({ ratio: 1 });
});
