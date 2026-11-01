// Design tokens: every colour token has a light and a dark value, and the pairs that are
// read together have enough contrast (WCAG 2). Values are read from tokens.css itself.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("src/theme/tokens.css", "utf8").replace(
  /\/\*[\s\S]*?\*\//g,
  "",
);

type Theme = "light" | "dark";

function tokens(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of css.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g))
    out[m[1] as string] = (m[2] as string).trim();
  return out;
}

const raw = tokens();

/** Resolves a token to a hex colour for one theme. Follows var() aliases. */
function colour(name: string, theme: Theme, depth = 0): string {
  const v = raw[name];
  if (v === undefined || depth > 5) throw new Error(`unknown token ${name}`);
  const alias = /^var\((--[\w-]+)\)$/.exec(v);
  if (alias) return colour(alias[1] as string, theme, depth + 1);
  const pair =
    /^light-dark\(\s*(#[0-9a-f]{6})\s*,\s*(#[0-9a-f]{6})\s*\)$/i.exec(v);
  if (!pair) throw new Error(`${name} is not light-dark(#hex, #hex): ${v}`);
  return (theme === "light" ? pair[1] : pair[2]) as string;
}

function luminance(hex: string): number {
  const c = [1, 3, 5]
    .map((i) => Number.parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return (
    0.2126 * (c[0] as number) +
    0.7152 * (c[1] as number) +
    0.0722 * (c[2] as number)
  );
}

function contrast(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p) as [
    number,
    number,
  ];
  return (x + 0.05) / (y + 0.05);
}

/** A token is a colour if it is light-dark(), or an alias that ends in one. */
function isColour(name: string, depth = 0): boolean {
  const v = raw[name] ?? "";
  if (/^light-dark\(/.test(v)) return true;
  const alias = /^var\((--[\w-]+)\)$/.exec(v);
  return alias !== null && depth < 5 && isColour(alias[1] as string, depth + 1);
}

const colourTokens = Object.keys(raw).filter((k) => isColour(k));

/** [foreground, background, minimum]. 7 for text, 4.5 for coloured text, 3 for graphics. */
const PAIRS: [string, string, number][] = [
  ["--text", "--bg", 7],
  ["--text", "--surface", 7],
  ["--text-muted", "--bg", 4.5],
  ["--text-muted", "--surface", 4.5],
  ["--accent-a", "--bg", 4.5],
  ["--accent-b", "--bg", 4.5],
  ["--accent-a", "--surface", 4.5],
  ["--accent-b", "--surface", 4.5],
  ["--bg", "--accent-a", 4.5],
  ["--line", "--bg", 3],
  ["--plot-dot", "--bg", 3],
  ["--plot-probe", "--bg", 3],
  ["--plot-axis", "--bg", 3],
  ["--plot-curve", "--bg", 3],
  ["--pq-1", "--bg", 4.5],
  ["--pq-2", "--bg", 4.5],
  ["--pq-1", "--surface", 4.5],
  ["--pq-2", "--surface", 4.5],
  ["--text", "--field-public-bg", 7],
  ["--text", "--field-secret-bg", 7],
  ["--field-public-edge", "--bg", 3],
  ["--field-secret-edge", "--bg", 3],
  ["--slide-divider", "--bg", 3],
  ["--slide-divider", "--surface", 3],
];

describe("design tokens", () => {
  it("defines every colour token with a light and a dark value (or as an alias)", () => {
    expect(colourTokens.length).toBeGreaterThan(10);
    for (const name of colourTokens) {
      for (const theme of ["light", "dark"] as const)
        expect(() => colour(name, theme)).not.toThrow();
    }
  });

  for (const theme of ["light", "dark"] as const) {
    it(`has enough contrast in the ${theme} theme`, () => {
      for (const [fg, bg, min] of PAIRS) {
        const ratio = contrast(colour(fg, theme), colour(bg, theme));
        expect(
          ratio,
          `${fg} on ${bg} (${theme}): ${ratio.toFixed(2)}`,
        ).toBeGreaterThanOrEqual(min);
      }
    });
  }

  it("defines a type scale and the font", () => {
    for (const name of [
      "--font-sans",
      "--text-small",
      "--text-body",
      "--text-lead",
      "--text-h2",
      "--text-h1",
      "--text-formula",
      "--text-display",
      "--leading",
    ]) {
      expect(raw[name], name).toBeTruthy();
    }
    expect(raw["--font-sans"]).toContain("Atkinson Hyperlegible Next");
  });
});
