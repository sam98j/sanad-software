import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { almeenu, type AlmeenuMedia } from "../../src/data/almeenu";
import { meta, routes } from "../../src/data/site";

const allMedia = (lang: "en" | "ar"): AlmeenuMedia[] => {
  const copy = almeenu[lang];
  return [
    ...copy.hero.steps.map((step) => step.screen),
    ...copy.customers.mobile,
    ...copy.customers.wide,
    ...copy.operations.management,
    ...copy.operations.roles,
  ];
};

const expectedIds = [
  "01-step-1-menu",
  "02-step-2-identity",
  "03-step-3-qr",
  "04-svc-telegram",
  "05-svc-brand",
  "06-svc-mylist",
  "07-svc-offers",
  "08-svc-qr-print",
  "09-svc-search",
  "10-svc-delivery",
  "11-svc-security",
  "12-svc-screens",
  "13-role-owner",
  "14-role-manager",
  "15-role-staff",
].sort();

describe("Almeenu case study", () => {
  it("maps to the localized case-study route and SEO metadata", () => {
    expect(routes.almeenu).toBe("projects/almeenu-digital-qr-menu");
    expect(meta.en.almeenu.title).toBe(
      "Almeenu — Bilingual QR Digital Menu & Telegram Restaurant Management | Case Study",
    );
    expect(meta.en.almeenu.description).toContain("WhatsApp");
    expect(meta.ar.almeenu.title).toContain("المنيو");
    expect(meta.ar.almeenu.description).toContain("واتساب");
  });

  it("ships the complete case-study structure in both languages", () => {
    for (const lang of ["en", "ar"] as const) {
      const copy = almeenu[lang];
      expect(copy.hero.steps).toHaveLength(3);
      expect(copy.facts).toHaveLength(4);
      expect(copy.challenge.items).toHaveLength(4);
      expect(copy.pillars).toHaveLength(4);
      expect(copy.pillars.flatMap((pillar) => pillar.points)).toHaveLength(15);
      expect(copy.impact.items).toHaveLength(4);
      expect(copy.highlights.items).toHaveLength(5);
      expect(copy.highlights.tags).toHaveLength(6);
    }
  });

  it("uses all 15 landscape and portrait screenshots across the narrative groups", () => {
    const copy = almeenu.en;
    expect(
      copy.hero.steps.map((step) => step.screen.id),
    ).toEqual(["01-step-1-menu", "02-step-2-identity", "03-step-3-qr"]);
    expect(copy.customers.mobile.map((screen) => screen.id)).toEqual([
      "06-svc-mylist",
      "09-svc-search",
      "10-svc-delivery",
    ]);
    expect(copy.customers.wide.map((screen) => screen.id)).toEqual([
      "07-svc-offers",
      "12-svc-screens",
    ]);
    expect(copy.operations.management.map((screen) => screen.id)).toEqual([
      "04-svc-telegram",
      "05-svc-brand",
      "08-svc-qr-print",
      "11-svc-security",
    ]);
    expect(copy.operations.roles.map((screen) => screen.id)).toEqual([
      "13-role-owner",
      "14-role-manager",
      "15-role-staff",
    ]);

    const ids = allMedia("en").map((item) => item.id);
    expect(new Set(ids).size).toBe(15);
    expect([...new Set(ids)].sort()).toEqual(expectedIds);
  });

  it("keeps localized alt text and the same manifest across EN/AR", () => {
    const en = allMedia("en");
    const ar = allMedia("ar");
    expect(ar.map((item) => item.id)).toEqual(en.map((item) => item.id));
    expect(ar.map((item) => item.landscape)).toEqual(en.map((item) => item.landscape));
    expect(ar.map((item) => item.portrait)).toEqual(en.map((item) => item.portrait));
    expect(en.every((item) => item.alt.trim().length > 0)).toBe(true);
    expect(ar.every((item) => item.alt.trim().length > 0)).toBe(true);
    expect(ar.map((item) => item.alt)).not.toEqual(en.map((item) => item.alt));
  });

  it("has optimized AVIF and WebP files at both widths for every screenshot", () => {
    for (const item of allMedia("en")) {
      for (const suffix of ["-800.avif", "-800.webp", "-1600.avif", "-1600.webp"]) {
        const asset = `../../public${item.landscape}${suffix}`;
        expect(existsSync(new URL(asset, import.meta.url)), asset).toBe(true);
      }
      for (const suffix of ["-540.avif", "-540.webp", "-1080.avif", "-1080.webp"]) {
        const asset = `../../public${item.portrait}${suffix}`;
        expect(existsSync(new URL(asset, import.meta.url)), asset).toBe(true);
      }
    }
  });

  it("ships localized cover art for project cards", () => {
    for (const file of ["cover-en.webp", "cover-ar.webp"]) {
      const asset = `../../public/images/almeenu/${file}`;
      expect(existsSync(new URL(asset, import.meta.url)), asset).toBe(true);
    }
  });
});
