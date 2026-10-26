// @vitest-environment happy-dom
// Printing calc.html gives the paper form: only the key exchange, no interactive controls.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { de } from "../src/calc/de";
import { mountCalc } from "../src/calc/form";

const css = readFileSync("src/calc/page.css", "utf8").replace(
  /\/\*[\s\S]*?\*\//g,
  "",
);

/** The rules inside `@media print { ... }`, with nested braces. */
function printRules(source: string): string {
  const start = source.indexOf("@media print");
  if (start < 0) return "";
  let depth = 0;
  for (let i = source.indexOf("{", start); i < source.length; i++) {
    if (source[i] === "{") depth++;
    if (source[i] === "}" && --depth === 0) return source.slice(start, i + 1);
  }
  return "";
}

const print = printRules(css);
const hidden = (selector: string) =>
  new RegExp(
    `${selector.replace(/[[\]"]/g, "\\$&")}[^{]*\\{[^}]*display:\\s*none`,
  ).test(print);

describe("print view of the calculator", () => {
  it("marks each section so print styles can pick them", () => {
    const root = document.createElement("div");
    mountCalc(root, de, "p");
    const sections = [...root.querySelectorAll("[data-section]")].map(
      (s) => (s as HTMLElement).dataset.section,
    );
    expect(sections).toEqual(["exchange", "cipher"]);
  });

  it("has a print block", () => {
    expect(print).not.toBe("");
  });

  it("hides the naive encryption, the dice and the theme switch", () => {
    expect(hidden('[data-section="cipher"]')).toBe(true);
    expect(hidden(".calc-dice")).toBe(true);
    expect(hidden(".calc-theme")).toBe(true);
  });

  it("always prints in the light colours and keeps the field colours", () => {
    expect(print).toMatch(/color-scheme:\s*light/);
    expect(print).toMatch(/print-color-adjust:\s*exact/);
  });
});
