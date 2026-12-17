import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { publicPaths } from "../../src/lib/routes";

const locales = [
  { code: "en", dir: "ltr" },
  { code: "ar", dir: "rtl" },
] as const;

for (const { code, dir } of locales) {
  test.describe(`${code} pages`, () => {
    for (const path of publicPaths) {
      const url = `/${code}${path === "/" ? "" : path}`;

      test(`${url} loads, has the right language and no sideways scroll`, async ({ page }) => {
        const errors: string[] = [];
        page.on("pageerror", (e) => errors.push(e.message));
        const res = await page.goto(url);
        expect(res?.status()).toBe(200);
        await expect(page.locator("html")).toHaveAttribute("lang", code);
        await expect(page.locator("html")).toHaveAttribute("dir", dir);
        await expect(page.locator("h1")).toHaveCount(1);
        await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
        await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveCount(1);
        const scrolled = await page.evaluate(() => {
          let moved = false;
          for (const dx of [500, -500]) {
            window.scrollTo(dx, 0);
            if (window.scrollX !== 0) moved = true;
          }
          return moved;
        });
        expect(scrolled, "page scrolls sideways").toBe(false);
        expect(errors).toEqual([]);
      });
    }

    test(`${code}: no serious accessibility problems on key pages`, async ({ page }) => {
      for (const path of ["", "/pricing", "/features/van-sales", "/e-invoicing/readiness-check", "/start"]) {
        await page.goto(`/${code}${path}`);
        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
        expect(serious.map((v) => `${path}: ${v.id} (${v.nodes.length})`)).toEqual([]);
      }
    });
  });
}

test("unknown pages show the not-found page with links home, to pricing and WhatsApp", async ({ page }) => {
  const res = await page.goto("/ar/no-such-page");
  expect(res?.status()).toBe(404);
  await expect(page.locator('main a[href="/ar"]')).toHaveCount(1);
  await expect(page.locator('main a[href="/ar/pricing"]')).toHaveCount(1);
  await expect(page.locator('main a[href^="https://wa.me/971582783369"]')).toHaveCount(1);
});

test("the root redirects by browser language", async ({ browser }) => {
  const ctx = await browser.newContext({ locale: "ar-AE" });
  const page = await ctx.newPage();
  await page.goto("/");
  await expect(page).toHaveURL(/\/ar$/);
  await ctx.close();
});

test("switching language keeps the page and flips direction", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/en/pricing");
  await page.locator('header a[data-track="language_switch"]').first().click();
  await expect(page).toHaveURL(/\/ar\/pricing$/);
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
});
