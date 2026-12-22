import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const readSource = (relativePath: string) =>
  readFileSync(new URL(`../../${relativePath}`, import.meta.url), "utf8");

const globalCss = readSource("src/styles/global.css");
const baseLayout = readSource("src/layouts/Base.astro");

const stacks = [...globalCss.matchAll(/^\s*--font-([a-z-]+):\s*([^;]+);/gm)].map(
  ([, name, value]) => ({ name: `font-${name}`, value: value.trim() }),
);

describe("typography stacks", () => {
  it("defines all typography roles", () => {
    expect(stacks.map((stack) => stack.name).sort()).toEqual([
      "font-body",
      "font-display",
      "font-headline",
      "font-label",
      "font-mono",
      "font-title",
    ]);
  });

  it.each(stacks)("$name uses Thmanyah Sans as the primary family", ({ value }) => {
    // The brand font leads every stack so Latin and Arabic both render in it.
    // The other families remain as fallbacks.
    expect(value.startsWith('"Thmanyah Sans"')).toBe(true);
  });

  it.each(stacks)("$name includes the Arabic fallback", ({ value }) => {
    // Every stack must be able to render Arabic without falling back to a
    // system font. This specifically guards --font-mono.
    expect(value).toContain('"Thmanyah Sans"');
  });

  it("uses the Latin families in their intended roles", () => {
    const byName = Object.fromEntries(stacks.map((stack) => [stack.name, stack.value]));
    expect(byName["font-display"]).toContain('"Outfit"');
    expect(byName["font-headline"]).toContain('"Outfit"');
    for (const role of ["font-title", "font-body", "font-label"]) {
      expect(byName[role]).toContain('"Instrument Sans"');
    }
    expect(byName["font-mono"]).toContain('"Source Code Pro"');
  });
});

describe("font loading", () => {
  const fontStack = baseLayout.match(/const fontStack\s*=\s*"([^"]+)"/)?.[1] ?? "";

  it("requests every Google-hosted family used by the design tokens", () => {
    for (const family of ["Outfit", "Instrument+Sans", "Source+Code+Pro"]) {
      expect(fontStack, family).toContain(`family=${family}`);
    }
  });

  it("does not request the self-hosted Arabic family from Google", () => {
    expect(fontStack).not.toContain("family=IBM+Plex+Sans+Arabic");
    expect(fontStack).not.toContain("family=Thmanyah+Sans");
  });

  it("declares the self-hosted Arabic font faces", () => {
    const faceCount = [...globalCss.matchAll(/@font-face\s*{[\s\S]*?}/g)].length;
    expect(faceCount).toBeGreaterThanOrEqual(5);
    expect(globalCss).toContain('font-family: "Thmanyah Sans"');
    for (const weight of ["Light", "Regular", "Medium", "Bold", "Black"]) {
      expect(globalCss).toContain(`/fonts/thmanyahsans/woff2/thmanyahsans-${weight}.woff2`);
    }
  });

  it("loads the Material Symbols icon font", () => {
    expect(baseLayout).toContain("Material+Symbols+Outlined");
  });

  it("loads Material Symbols in a low-priority cascade layer", () => {
    // Google's icon stylesheet is unlayered and sets display/font-size on
    // .material-symbols-outlined. Importing it into a layer keeps Tailwind's
    // `hidden`, `dark:*` and text-size utilities able to override it.
    expect(baseLayout).toMatch(
      /@import\s+url\("https:\/\/fonts\.googleapis\.com\/css2\?family=Material\+Symbols\+Outlined[^"]*"\)\s+layer\([^)]+\)/,
    );
    expect(baseLayout).not.toMatch(/<link[^>]+family=Material\+Symbols\+Outlined/);
  });
});
