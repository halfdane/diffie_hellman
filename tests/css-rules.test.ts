import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

function cssFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory()
      ? cssFiles(path)
      : path.endsWith(".css")
        ? [path]
        : [];
  });
}

describe("slide css (stage rule)", () => {
  // Slides are laid out in the stage's design size, which is scaled as a whole.
  // Window-relative units and width queries would break that.
  const files = cssFiles("src/slides");

  it("finds slide css files", () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it("uses no viewport units", () => {
    for (const f of files) {
      const css = readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
      expect(css, f).not.toMatch(/\d(vh|vw|vmin|vmax|svh|dvh|lvh)\b/);
    }
  });

  it("uses no width or height media queries", () => {
    for (const f of files) {
      const css = readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
      expect(css, f).not.toMatch(/@media[^{]*(width|height)/);
    }
  });

  it("takes colours from tokens: no hex values and no system colour keywords", () => {
    for (const f of files) {
      const css = readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
      expect(css, f).not.toMatch(/#[0-9a-f]{3,8}\b/i);
      expect(css, f).not.toMatch(
        /\b(Canvas|CanvasText|GrayText|Mark|MarkText|LinkText)\b/,
      );
    }
  });

  it("takes font sizes from the type scale (or relative em values)", () => {
    for (const f of files) {
      const css = readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
      for (const m of css.matchAll(/font-size\s*:\s*([^;]+);/g)) {
        const value = (m[1] as string).trim();
        expect(
          /^var\(--text-[\w-]+\)$|^[\d.]+em$/.test(value),
          `${f}: font-size ${value}`,
        ).toBe(true);
      }
    }
  });
});

describe("app css (deck, calculator)", () => {
  const files = [
    "src/theme/base.css",
    "src/calc/page.css",
    "src/calc/form.css",
  ];

  it("takes colours from tokens: no hex values and no system colour keywords", () => {
    for (const f of files) {
      const css = readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
      expect(css, f).not.toMatch(/#[0-9a-f]{3,8}\b/i);
      expect(css, f).not.toMatch(
        /\b(Canvas|CanvasText|GrayText|Mark|MarkText|LinkText)\b/,
      );
    }
  });
});

describe("slide code", () => {
  // Colours in TypeScript would bypass the themes.
  const ts = (dir: string): string[] =>
    readdirSync(dir).flatMap((name) => {
      const path = join(dir, name);
      return statSync(path).isDirectory()
        ? ts(path)
        : path.endsWith(".ts")
          ? [path]
          : [];
    });

  it("contains no colour literals", () => {
    for (const f of ts("src/slides")) {
      expect(readFileSync(f, "utf8"), f).not.toMatch(/["'`]#[0-9a-f]{3,8}\b/i);
      expect(readFileSync(f, "utf8"), f).not.toMatch(/\\textcolor/);
    }
  });
});
