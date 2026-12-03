import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  brand,
  dir,
  languages,
  meta,
  otherLang,
  path,
  site,
} from "../../src/data/site";

const astroConfig = readFileSync(
  new URL("../../astro.config.mjs", import.meta.url),
  "utf8",
);

describe("locale helpers", () => {
  it("lists both supported languages", () => {
    expect(Object.keys(languages).sort()).toEqual(["ar", "en"]);
  });

  it("swaps between en and ar", () => {
    expect(otherLang("en")).toBe("ar");
    expect(otherLang("ar")).toBe("en");
  });

  it("maps languages to text direction", () => {
    expect(dir("en")).toBe("ltr");
    expect(dir("ar")).toBe("rtl");
  });

  it("builds trailing-slash paths with a default page", () => {
    expect(path("en")).toBe("/en/");
    expect(path("ar")).toBe("/ar/");
    expect(path("en", "services")).toBe("/en/services/");
    expect(path("ar", "pricing")).toBe("/ar/pricing/");
  });
});

describe("site metadata", () => {
  it("keeps the English brand aligned with the legal site name", () => {
    expect(brand.en).toBe(site.name);
    expect(brand.ar).toMatch(/[\u0600-\u06FF]/);
    expect(site.email.endsWith(`@${new URL(site.url).hostname}`)).toBe(true);
  });

  it("uses a clean https origin without a trailing slash", () => {
    expect(site.url).toMatch(/^https:\/\/[^/]+$/);
    expect(site.name).toBeTruthy();
    expect(site.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
    expect(site.phoneHref).toMatch(/^tel:\+?\d+$/);
  });

  it("has complete SEO metadata for every page in both languages", () => {
    const pages = ["home", "services", "pricing", "projects"] as const;
    for (const lang of ["en", "ar"] as const) {
      for (const page of pages) {
        const entry = meta[lang][page];
        expect(entry.title, `${lang}.${page}.title`).toContain(brand[lang]);
        expect(entry.description.length, `${lang}.${page}.description`).toBeGreaterThanOrEqual(60);
        expect(entry.description.length, `${lang}.${page}.description`).toBeLessThanOrEqual(200);
      }
    }
  });
});

describe("Astro configuration", () => {
  it("keeps the canonical URL in sync with site.url", () => {
    expect(astroConfig).toContain(`site: "${site.url}"`);
  });

  it("redirects the root to /en/ and enables both locales", () => {
    expect(astroConfig).toMatch(/"\/":\s*"\/en\/"/);
    expect(astroConfig).toMatch(/locales:\s*\[[^\]]*"en"[^\]]*"ar"[^\]]*\]/);
    expect(astroConfig).toMatch(/prefixDefaultLocale:\s*true/);
  });
});

describe("favicons", () => {
  const baseLayout = readFileSync(
    new URL("../../src/layouts/Base.astro", import.meta.url),
    "utf8",
  );
  const hrefs = [
    ...baseLayout.matchAll(
      /<link rel="(?:icon|apple-touch-icon|manifest)"[^>]*href="([^"]+)"/g,
    ),
  ].map((match) => match[1]);

  it("links the generated favicon package instead of the old SVG", () => {
    expect(hrefs).toEqual(
      expect.arrayContaining([
        "/favicon/favicon.ico",
        "/favicon/favicon-32x32.png",
        "/favicon/favicon-16x16.png",
        "/favicon/apple-touch-icon.png",
        "/favicon/site.webmanifest",
      ]),
    );
    expect(hrefs).not.toContain("/favicon.svg");
  });

  it("every linked icon exists in public/", () => {
    for (const href of hrefs) {
      expect(existsSync(new URL(`../../public${href}`, import.meta.url)), href).toBe(true);
    }
  });

  it("the web manifest is branded and its icons resolve", () => {
    const manifest = JSON.parse(
      readFileSync(new URL("../../public/favicon/site.webmanifest", import.meta.url), "utf8"),
    ) as { name: string; short_name: string; icons: { src: string }[] };

    expect(manifest.name).toBe(brand.en);
    expect(manifest.short_name).toBe("Sanad");
    for (const icon of manifest.icons) {
      expect(existsSync(new URL(`../../public${icon.src}`, import.meta.url)), icon.src).toBe(
        true,
      );
    }
  });
});
