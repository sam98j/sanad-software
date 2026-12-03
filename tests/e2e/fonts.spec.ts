import { expect, test } from "@playwright/test";

// These specs verify the rendered font stacks. The actual Google Fonts request
// is covered by unit tests (tests/unit/fonts.test.ts) so this suite stays
// deterministic and does not depend on external network access.
test.beforeEach(async ({ page }) => {
  await page.route(/https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/, (route) => route.abort());
});

test.describe("Arabic typography", () => {
  test("every Arabic text stack includes IBM Plex Sans Arabic", async ({ page }) => {
    await page.goto("/ar/", { waitUntil: "domcontentloaded" });

    const arabicNodes = await page.evaluate(() => {
      const hasArabic = /[\u0600-\u06FF]/;
      return Array.from(document.querySelectorAll<HTMLElement>("h1, h2, h3, p, span, a, td"))
        .filter((el) => hasArabic.test(el.textContent ?? ""))
        .map((el) => ({
          text: (el.textContent ?? "").trim().slice(0, 40),
          font: getComputedStyle(el).fontFamily,
        }));
    });

    expect(arabicNodes.length).toBeGreaterThan(50);
    for (const node of arabicNodes) {
      expect(node.font, `"${node.text}"`).toContain("IBM Plex Sans Arabic");
    }
  });

  test("monospace Arabic content uses the Arabic fallback", async ({ page }) => {
    await page.goto("/ar/", { waitUntil: "domcontentloaded" });

    const monoNodes = await page.evaluate(() => {
      const hasArabic = /[\u0600-\u06FF]/;
      return Array.from(document.querySelectorAll<HTMLElement>(".font-mono"))
        .filter((el) => hasArabic.test(el.textContent ?? ""))
        .map((el) => ({
          text: (el.textContent ?? "").trim().slice(0, 40),
          font: getComputedStyle(el).fontFamily,
        }));
    });

    expect(monoNodes.length).toBeGreaterThan(0);
    for (const node of monoNodes) {
      expect(node.font, `"${node.text}"`).toContain("IBM Plex Sans Arabic");
    }
  });
});
