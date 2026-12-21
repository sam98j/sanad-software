import { describe, expect, it } from "vitest";
import { home } from "../../src/data/home";
import { pricing } from "../../src/data/pricing";
import { projects } from "../../src/data/projects";
import { pharmatech } from "../../src/data/pharmatech";
import { pharmatechPos } from "../../src/data/pharmatechPos";
import { services } from "../../src/data/services";
import { brand, footer, meta, nav } from "../../src/data/site";

type Shape = "string" | "number" | "boolean" | "undefined" | Shape[] | { [key: string]: Shape };

/** Structural fingerprint: same keys, types and array lengths in any order. */
function shape(value: unknown): Shape {
  if (Array.isArray(value)) return value.map(shape);
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([key, child]) => [key, shape(child)]),
    );
  }
  return typeof value as Shape;
}

function leafStrings(value: unknown, path = ""): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value)) {
    return value.flatMap((child, index) => leafStrings(child, `${path}[${index}]`));
  }
  if (value !== null && typeof value === "object") {
    return Object.entries(value).flatMap(([key, child]) =>
      leafStrings(child, path ? `${path}.${key}` : key),
    );
  }
  return [];
}

const collections = {
  brand,
  nav,
  footer,
  meta,
  home,
  services,
  pricing,
  projects,
  pharmatech,
  pharmatechPos,
} as const;

describe.each(Object.entries(collections))("%s content", (name, records) => {
  it("has identical en/ar structure", () => {
    expect(shape(records.ar), name).toEqual(shape(records.en));
  });

  it("has no empty copy strings", () => {
    for (const [lang, value] of Object.entries(records)) {
      for (const [path, text] of leafStrings(value)) {
        // `href: ""` is legitimate (it links to the current language's home).
        if (path.endsWith(".href")) continue;
        expect(text.trim(), `${name}.${lang}.${path}`).not.toBe("");
      }
    }
  });
});

describe("pricing content", () => {
  const numericPrice = (value: string) => {
    const digits = value.match(/\d[\d,]*/);
    return digits ? Number(digits[0].replace(/,/g, "")) : null;
  };

  it.each(["en", "ar"] as const)("%s has three tiers with both intervals", (lang) => {
    expect(pricing[lang].tiers).toHaveLength(3);
    for (const tier of pricing[lang].tiers) {
      expect(tier.monthly).toBeTruthy();
      expect(tier.quarterly).toBeTruthy();
      expect(tier.priceSuffix).toBeTruthy();
      expect(tier.features.length).toBeGreaterThan(0);
    }
  });

  it.each(["en", "ar"] as const)("%s marks exactly one featured tier", (lang) => {
    const featured = pricing[lang].tiers.filter((tier) => tier.featured);
    expect(featured).toHaveLength(1);
    expect(featured[0].badge).toBeTruthy();
  });

  it.each(["en", "ar"] as const)("%s charges less for quarterly billing", (lang) => {
    for (const tier of pricing[lang].tiers) {
      const monthly = numericPrice(tier.monthly);
      const quarterly = numericPrice(tier.quarterly);
      if (monthly === null || quarterly === null) continue;
      expect(quarterly).toBeLessThan(monthly);
    }
  });

  it.each(["en", "ar"] as const)("%s comparison rows match the header count", (lang) => {
    const { headers, rows } = pricing[lang].comparison;
    expect(rows.length).toBeGreaterThan(0);
    for (const row of rows) {
      expect(row.values).toHaveLength(headers.length - 1);
    }
  });
});
