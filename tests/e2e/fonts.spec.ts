import { expect, test } from "@playwright/test";

// These specs verify the rendered font stacks. The actual Google Fonts request
// is covered by unit tests (tests/unit/fonts.test.ts) so this suite stays
// deterministic and does not depend on external network access.
test.beforeEach(async ({ page }) => {
  await page.route(/https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/, (route) => route.abort());
});

test.describe("Arabic typography", () => {
  test("every Arabic text stack includes Thmanyah Sans", async ({ page }) => {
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
      expect(node.font, `"${node.text}"`).toContain("Thmanyah Sans");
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
      expect(node.font, `"${node.text}"`).toContain("Thmanyah Sans");
    }
  });
});

test.describe("Latin typography", () => {
  test("English text renders in Thmanyah Sans", async ({ page }) => {
    await page.goto("/en/", { waitUntil: "domcontentloaded" });

    const englishNodes = await page.evaluate(() => {
      const hasArabic = /[\u0600-\u06FF]/;
      return Array.from(document.querySelectorAll<HTMLElement>("h1, h2, h3, p, span, a, td"))
        .filter((el) => {
          const text = (el.textContent ?? "").trim();
          return text.length > 0 && !hasArabic.test(text);
        })
        .map((el) => ({
          text: (el.textContent ?? "").trim().slice(0, 40),
          font: getComputedStyle(el).fontFamily,
        }));
    });

    expect(englishNodes.length).toBeGreaterThan(50);
    for (const node of englishNodes) {
      expect(node.font, `"${node.text}"`).toContain("Thmanyah Sans");
    }
  });

  test("the self-hosted font loads without Google Fonts", async ({ page }) => {
    await page.goto("/en/", { waitUntil: "domcontentloaded" });

    const loaded = await page.evaluate(async () => {
      await document.fonts.ready;
      return document.fonts.check('16px "Thmanyah Sans"');
    });

    expect(loaded).toBe(true);
  });
});
