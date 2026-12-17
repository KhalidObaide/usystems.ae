import { expect, test } from "@playwright/test";

test.describe("forms", () => {
  test("trial form shows translated errors, then submits a UAE number", async ({ page }) => {
    await page.goto("/ar/start");
    await page.locator("form button[type=submit]").click();
    await expect(page.locator("#trial-name-error")).toHaveText("يرجى كتابة اسمك.");
    await expect(page.locator("#trial-mobile-error")).toBeVisible();
    await page.fill("#trial-name", "سالم");
    await page.fill("#trial-company", "مؤسسة اختبار");
    await page.fill("#trial-mobile", "050 123 4567");
    await page.selectOption("#trial-language", "ar");
    await page.check('input[name="consent"]');
    await Promise.all([page.waitForURL("**/ar/thank-you/trial"), page.locator("form button[type=submit]").click()]);
    await expect(page.locator('a[data-position="thank-you"]')).toHaveAttribute("href", /%D8%B3%D8%A7%D9%84%D9%85/);
  });

  test("demo form rejects a landline", async ({ page }) => {
    await page.goto("/en/demo");
    await page.fill("#demo-mobile", "04 123 4567");
    await page.locator("form button[type=submit]").click();
    await expect(page.locator("#demo-mobile-error")).toBeVisible();
  });

  test("contact form accepts an email address", async ({ page }) => {
    await page.goto("/en/contact");
    await page.fill("#contact-name", "Test");
    await page.fill("#contact-contact", "owner@example.com");
    await page.fill("#contact-message", "Hello");
    await page.check('input[name="consent"]');
    await Promise.all([page.waitForURL("**/en/thank-you/contact"), page.locator("form button[type=submit]").click()]);
  });

  test("readiness check gives a result without contact details", async ({ page }) => {
    await page.goto("/en/e-invoicing/readiness-check");
    for (const i of [0, 1, 0, 2, 1, 1]) await page.locator('[role="group"] button').nth(i).click();
    await expect(page.getByText("Start now", { exact: true })).toBeVisible();
    await expect(page.getByText("Appoint an Accredited Service Provider by", { exact: false }).first()).toBeVisible();
  });
});
