import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { pharmatechPos } from "../../src/data/pharmatechPos";
import { meta, routes, type Lang } from "../../src/data/site";

const groups = (lang: Lang) => [
  pharmatechPos[lang].hero.screen,
  ...pharmatechPos[lang].pillars.flatMap((pillar) => pillar.screens),
];

const variants = groups("en").flatMap((group) => group.variants);

describe("PharmaTech POS case study", () => {
  it("maps to the localized case-study route", () => {
    expect(routes["pharmatech-pos"]).toBe("projects/pharmatech-pharmacy-management-pos");
    expect(meta.en["pharmatech-pos"].title).toBe(
      "PharmaTech — Offline-First Pharmacy POS & Operations System | Case Study",
    );
    expect(meta.ar["pharmatech-pos"].title).toContain("فارماتك");
  });

  it("uses all 16 imported screenshots", () => {
    expect(new Set(variants.map((variant) => variant.src)).size).toBe(16);
  });

  it("ships EN/AR pairs for the POS, inventory, and shift screens", () => {
    const pairs = groups("en").filter((group) => group.variants.length > 1);
    expect(pairs).toHaveLength(3);
    for (const group of pairs) {
      expect(group.variants.map((variant) => variant.lang).sort()).toEqual(["ar", "en"]);
    }
  });

  it("keeps the Arabic page defaulting to Arabic pairs", () => {
    const arabic = groups("ar");
    expect(arabic).toHaveLength(groups("en").length);
    expect(arabic.map((group) => group.id)).toEqual(groups("en").map((group) => group.id));
  });

  it("has optimized AVIF and WebP files at both widths for every screenshot", () => {
    for (const variant of variants) {
      for (const suffix of ["-1440.avif", "-1440.webp", "-2880.avif", "-2880.webp"]) {
        const file = `../../public${variant.src}${suffix}`;
        expect(existsSync(new URL(file, import.meta.url)), file).toBe(true);
      }
    }
  });

  it("ships localized cover art for project cards", () => {
    for (const file of ["cover-en.webp", "cover-ar.webp"]) {
      const path = `../../public/images/pharmatech-pos/${file}`;
      expect(existsSync(new URL(path, import.meta.url)), path).toBe(true);
    }
  });
});
