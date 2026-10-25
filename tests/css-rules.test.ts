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
});
