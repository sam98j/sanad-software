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

  it.each(stacks)("$name includes the Arabic fallback", ({ value }) => {
    // Every stack must be able to render Arabic without falling back to a
    // system font. This specifically guards --font-mono.
    expect(value).toContain('"IBM Plex Sans Arabic"');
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

  it("requests every family used by the design tokens", () => {
    for (const family of [
      "Outfit",
      "Instrument+Sans",
      "Source+Code+Pro",
      "IBM+Plex+Sans+Arabic",
    ]) {
      expect(fontStack, family).toContain(`family=${family}`);
    }
  });

  it("loads the Material Symbols icon font", () => {
    expect(baseLayout).toContain("Material+Symbols+Outlined");
  });
});
