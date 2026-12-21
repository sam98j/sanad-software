import { expect, test } from "@playwright/test";

// Keep most of the suite fast and deterministic: the Arabic font tests live in
// fonts.spec.ts and are the only ones that load Google Fonts.
test.beforeEach(async ({ page }) => {
  await page.route(/https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/, (route) => route.abort());
});

test.describe("mobile navigation", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("drawer opens and closes", async ({ page }) => {
    await page.goto("/en/");
    const toggle = page.locator("#mobile-menu-toggle");
    const drawer = page.locator("#mobile-nav-drawer");

    await expect(toggle).toBeVisible();
    await expect(drawer).toBeHidden();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");

    await toggle.click();
    await expect(drawer).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(drawer.getByRole("link", { name: "Services" })).toBeVisible();

    await toggle.click();
    await expect(drawer).toBeHidden();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  });
});

test.describe("services tabs", () => {
  test("switching tabs updates selection and visible panel", async ({ page }) => {
    await page.goto("/en/services/");
    const tabs = page.getByRole("tab");

    await expect(tabs).toHaveCount(3);
    await expect(page.locator("#svc-panel-0")).toBeVisible();

    await tabs.nth(2).click();

    await expect(tabs.nth(2)).toHaveAttribute("aria-selected", "true");
    await expect(tabs.nth(0)).toHaveAttribute("aria-selected", "false");
    await expect(page.locator("#svc-panel-2")).toBeVisible();
    await expect(page.locator("#svc-panel-0")).toBeHidden();
  });
});

test.describe("project filters", () => {
  test("filters cards by category and restores all", async ({ page }) => {
    await page.goto("/en/projects/");
    const cards = page.locator("[data-category]");
    const healthcare = page.locator('[data-filter="healthcare"]');
    const hospitality = page.locator('[data-filter="hospitality"]');

    await expect(cards).toHaveCount(2);
    await expect(page.locator("[data-category]:visible")).toHaveCount(2);
    await expect(page.locator('[data-filter="fintech"], [data-filter="mobile"]')).toHaveCount(0);

    await healthcare.click();
    await expect(healthcare).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator('[data-category="healthcare"]')).toBeVisible();
    await expect(page.locator("[data-category]:visible")).toHaveCount(1);

    await hospitality.click();
    await expect(hospitality).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator('[data-category="hospitality"]')).toBeVisible();
    await expect(page.locator("[data-category]:visible")).toHaveCount(1);

    await page.locator('[data-filter="all"]').click();
    await expect(page.locator('[data-filter="all"]')).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("[data-category]:visible")).toHaveCount(2);
  });

  test("VaultPay and FleetPulse are removed from projects and home", async ({ page, request }) => {
    for (const prefix of ["en", "ar"]) {
      for (const path of [`/${prefix}/projects/`, `/${prefix}/`]) {
        await page.goto(path);
        await expect(page.locator('img[src*="vaultpay"], img[src*="fleetpulse"]')).toHaveCount(0);
        await expect(page.getByText(/VaultPay|FleetPulse/)).toHaveCount(0);
      }
    }

    for (const asset of ["/images/vaultpay.jpg", "/images/fleetpulse.jpg"]) {
      const response = await request.get(asset);
      expect(response.status(), asset).toBe(404);
    }
  });

  test("PharmaTech uses localized cover art on projects and home", async ({ page }) => {
    for (const locale of [
      { prefix: "en", cover: "cover-en.webp" },
      { prefix: "ar", cover: "cover-ar.webp" },
    ]) {
      const cover = `img[src="/images/pharmatech-pos/${locale.cover}"]`;
      await page.goto(`/${locale.prefix}/projects/`);
      await expect(page.locator(cover)).toHaveCount(1);
      await page.goto(`/${locale.prefix}/`);
      await expect(page.locator(cover)).toHaveCount(2);
    }
  });

  test("Almeenu uses localized cover art and links to its case study on projects", async ({
    page,
  }) => {
    for (const locale of [
      { prefix: "en", cover: "cover-en.webp" },
      { prefix: "ar", cover: "cover-ar.webp" },
    ]) {
      const cover = `img[src="/images/almeenu/${locale.cover}"]`;
      await page.goto(`/${locale.prefix}/projects/`);
      await expect(page.locator(cover)).toHaveCount(1);
      await expect(
        page.locator(`a[href="/${locale.prefix}/projects/almeenu-digital-qr-menu/"]`),
      ).toHaveCount(2);
    }
  });

  test("Almeenu appears in the home Featured Projects tab with localized cover art", async ({
    page,
  }) => {
    for (const locale of [
      { prefix: "en", cover: "cover-en.webp", name: /Almeenu — QR Digital Menu/ },
      { prefix: "ar", cover: "cover-ar.webp", name: /المنيو \(Almeenu\)/ },
    ]) {
      await page.goto(`/${locale.prefix}/`);
      await expect(
        page.getByRole("tab", { name: locale.prefix === "ar" ? "مشاريع مميّزة" : "Featured Projects" }),
      ).toHaveAttribute("aria-selected", "true");
      await expect(page.locator(`#home-panel-0 img[src="/images/almeenu/${locale.cover}"]`)).toHaveCount(
        1,
      );
      await expect(page.locator("#home-panel-0").getByRole("heading", { name: locale.name })).toBeVisible();
      await expect(
        page.locator(
          `#home-panel-0 a[href="/${locale.prefix}/projects/almeenu-digital-qr-menu/"]`,
        ),
      ).toHaveCount(1);
    }
  });
});

test.describe("pricing", () => {
  test("billing toggle swaps quarterly and monthly prices", async ({ page }) => {
    await page.goto("/en/pricing/");
    const prices = page.locator("[data-price-monthly]");
    const quarterlyButton = page.locator('[data-billing="quarterly"]');
    const monthlyButton = page.locator('[data-billing="monthly"]');

    await expect(prices).toHaveCount(3);
    await expect(quarterlyButton).toHaveAttribute("aria-pressed", "true");
    await expect(prices.nth(0)).toHaveText("$4,900");

    await monthlyButton.click();

    await expect(monthlyButton).toHaveAttribute("aria-pressed", "true");
    await expect(quarterlyButton).toHaveAttribute("aria-pressed", "false");
    await expect(prices.nth(0)).toHaveText("$5,800");
    await expect(prices.nth(1)).toHaveText("$11,500");
    await expect(prices.nth(2)).toHaveText("Custom");
  });
});
