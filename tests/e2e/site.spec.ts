import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route(/https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/, (route) => route.abort());
});

const locales = [
  { lang: "en", dir: "ltr", prefix: "/en" },
  { lang: "ar", dir: "rtl", prefix: "/ar" },
] as const;

const pages = [
  "",
  "services",
  "pricing",
  "projects",
  "projects/pharmatech",
  "projects/pharmatech-pharmacy-management-pos",
] as const;

test("root redirects to the English home page", async ({ page }) => {
  await page.goto("/");
  await page.waitForURL(/\/en\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

for (const locale of locales) {
  for (const pageName of pages) {
    const url = `${locale.prefix}/${pageName ? `${pageName}/` : ""}`;

    test(`${url} renders with the right lang/dir and SEO tags`, async ({ page }) => {
      const pageErrors: string[] = [];
      page.on("pageerror", (error) => pageErrors.push(error.message));

      const response = await page.goto(url);
      expect(response?.status()).toBe(200);

      await expect(page.locator("html")).toHaveAttribute("lang", locale.lang);
      await expect(page.locator("html")).toHaveAttribute("dir", locale.dir);
      await expect(page.locator("h1").first()).toBeVisible();

      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        new RegExp(`${url}$`),
      );
      await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveCount(1);
      await expect(page.locator('link[rel="alternate"][hreflang="ar"]')).toHaveCount(1);

      expect(pageErrors).toEqual([]);
    });
  }
}

test("language switcher keeps you on the same page", async ({ page }) => {
  await page.goto("/en/services/");
  await page.getByRole("link", { name: "Language: العربية" }).click();
  await page.waitForURL("**/ar/services/");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
});

test("language switcher works in the other direction", async ({ page }) => {
  await page.goto("/ar/pricing/");
  await page.getByRole("link", { name: "اللغة: English" }).click();
  await page.waitForURL("**/en/pricing/");
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
});

test("Pharmatech showcase keeps the localized route and renders the product mockups", async ({ page }) => {
  await page.goto("/en/projects/pharmatech/");
  await expect(page.getByRole("heading", { name: "A clearer way to run every pharmacy day." })).toBeVisible();
  await expect(page.getByLabel("Pharmatech dashboard product mockup")).toBeVisible();
  await expect(page.getByRole("heading", { name: "The screens that carry the day." })).toBeVisible();
  await expect(page.getByLabel("Pharmatech inventory health screen")).toBeVisible();
  await expect(page.getByLabel("Pharmatech store performance screen")).toBeVisible();
  await expect(page.getByText("Amoxicillin 500mg")).toBeVisible();
  await page.getByRole("link", { name: "Language: العربية" }).click();
  await page.waitForURL("**/ar/projects/pharmatech/");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("h1")).toHaveText("إدارة يوم الصيدلية برؤية أوضح.");
  await expect(page.getByLabel("شاشة حالة المخزون في Pharmatech")).toBeVisible();
  await expect(page.getByRole("heading", { name: "الشاشات التي تحمل يوم العمل." })).toBeVisible();
});

test("PharmaTech POS case study follows the active locale and toggles EN/AR previews", async ({
  page,
}) => {
  await page.goto("/en/projects/pharmatech-pharmacy-management-pos/");

  await expect(
    page.getByRole("heading", { name: "Built for Zero-Downtime Pharmacy Counters" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Four operational pillars" }),
  ).toBeVisible();

  // English locale opens on the English POS screenshot; the AR preview is hidden.
  const heroEn = page.locator("#hero-pos-panel-en");
  const heroAr = page.locator("#hero-pos-panel-ar");
  await expect(heroEn).toBeVisible();
  await expect(heroAr).toBeHidden();
  await expect(page.locator("#hero-pos-tab-en")).toHaveAttribute("aria-selected", "true");

  // Toggle the hero preview to Arabic without leaving the English page.
  await page.locator("#hero-pos-tab-ar").click();
  await expect(heroAr).toBeVisible();
  await expect(heroEn).toBeHidden();
  await expect(page.locator("#hero-pos-tab-ar")).toHaveAttribute("aria-selected", "true");
  await expect(heroAr.locator("img")).toHaveAttribute("alt", /Arabic RTL/);

  // Every paired screen (hero POS, inventory, shift) offers the same toggle.
  await expect(page.locator('[role="tablist"]')).toHaveCount(3);

  // Optimized formats are served and decode at the expected size.
  const heroImage = page.locator("#hero-pos-panel-en img");
  await expect
    .poll(() => heroImage.evaluate((img: HTMLImageElement) => img.currentSrc))
    .toMatch(/\/images\/pharmatech-pos\/01-pos-counter-en-1440\.(avif|webp)$/);
  expect(await heroImage.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(
    true,
  );

  // The language switcher stays on the same case study.
  await page.getByRole("link", { name: "Language: العربية" }).click();
  await page.waitForURL("**/ar/projects/pharmatech-pharmacy-management-pos/");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(
    page.getByRole("heading", { name: "نظام صيدليات مُصمّم للعمل بلا توقف عند نقطة البيع" }),
  ).toBeVisible();

  // Arabic locale opens on the Arabic screenshot first.
  await expect(page.locator("#hero-pos-panel-ar")).toBeVisible();
  await expect(page.locator("#hero-pos-panel-en")).toBeHidden();
  await page.locator("#hero-pos-tab-en").click();
  await expect(page.locator("#hero-pos-panel-en")).toBeVisible();
});

test("unknown routes serve the 404 page", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});

test("serves the favicon package and web manifest", async ({ page, request }) => {
  await page.goto("/en/");

  await expect(page.locator('link[rel="icon"]')).toHaveCount(3);
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute(
    "href",
    "/favicon/apple-touch-icon.png",
  );
  await expect(page.locator('link[rel="manifest"]')).toHaveAttribute(
    "href",
    "/favicon/site.webmanifest",
  );

  const urls = await page
    .locator('link[rel="icon"], link[rel="apple-touch-icon"], link[rel="manifest"]')
    .evaluateAll((links) => links.map((link) => link.getAttribute("href") ?? ""));

  for (const url of urls) {
    const response = await request.get(url);
    expect(response.status(), url).toBe(200);
  }
});
