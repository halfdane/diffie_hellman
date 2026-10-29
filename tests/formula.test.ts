// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";
import {
  formula,
  renderFormula,
  spokenFormula,
} from "../src/slides/formula-markup";

const html = (src: string) => {
  const span = document.createElement("span");
  span.append(...renderFormula(src));
  return span;
};

describe("formula markup", () => {
  it("raises what follows ^ and lowers what follows _", () => {
    const f = html("g^a mod p");
    expect(f.querySelectorAll("sup").length).toBe(1);
    expect(f.querySelector("sup")?.textContent).toBe("a");
    expect(html("ZZ_{/11}").querySelector("sub")?.textContent).toBe("/11");
  });

  it("takes a whole number or a {group} as exponent", () => {
    expect(html("17^x").querySelector("sup")?.textContent).toBe("x");
    expect(html("2^10").querySelector("sup")?.textContent).toBe("10");
    expect(html("3^{4 * 5}").querySelector("sup")?.textContent).toBe("4 · 5");
  });

  it("chains exponents on brackets", () => {
    const f = html("(8^2)^4");
    expect(f.textContent).toBe("(82)4");
    expect([...f.querySelectorAll("sup")].map((s) => s.textContent)).toEqual([
      "2",
      "4",
    ]);
    expect(f.querySelector("sup sup")).toBeNull();
  });

  it("nests a chain of unbracketed exponents from right to left", () => {
    const f = html("8^2^4");
    const outer = f.querySelector("sup");
    expect(f.innerHTML).toBe("8<sup>2<sup>4</sup></sup>");
    expect(outer?.firstChild?.textContent).toBe("2");
    expect(outer?.querySelector("sup")?.textContent).toBe("4");
    expect(html("8^2^4^5").innerHTML).toBe(
      "8<sup>2<sup>4<sup>5</sup></sup></sup>",
    );
  });

  it("writes * as a centred dot", () => {
    expect(html("8 * 8 * 8").textContent).toBe("8 · 8 · 8");
  });

  it("sets letters upright like the text, keeps mod as an operator word", () => {
    const f = html("f(x) = 17 + ax mod 97");
    expect(f.querySelector("i, em")).toBeNull();
    expect(f.textContent).toBe("f(x) = 17 + ax mod 97");
    expect(f.querySelector(".formula-op")?.textContent).toBe("mod");
  });

  it("writes ZZ as the set of integers", () => {
    const f = html("ZZ_{/11}");
    expect(f.querySelector(".formula-set")?.textContent).toBe("Z");
  });

  it("marks the two parties with [a:...] and [b:...]", () => {
    const f = html("(3^{[a:4]})^{[b:5]}");
    expect(f.querySelector(".formula-a")?.textContent).toBe("4");
    expect(f.querySelector(".formula-b")?.textContent).toBe("5");
    expect(f.querySelector(".formula-a")?.closest("sup")).not.toBeNull();
  });

  it("never throws and never loses text on broken markup", () => {
    for (const src of [
      "g^",
      "^",
      "{a",
      "a}",
      "[a:4",
      "[x:4]",
      "3^{",
      "_",
      "**",
      "",
    ]) {
      expect(() => html(src)).not.toThrow();
    }
    expect(html("{a").textContent).toContain("a");
    expect(html("[x:4]").textContent).toContain("4");
  });

  it("renders text, never markup", () => {
    expect(html("<b>x</b>").querySelector("b")).toBeNull();
  });

  it("reads aloud in words for screen readers", () => {
    expect(spokenFormula("f(a) = g^a mod p")).toBe(
      "f(a) gleich g hoch a mod p",
    );
    expect(spokenFormula("8 * 8")).toBe("8 mal 8");
    expect(spokenFormula("(3^{[a:4]})^{[b:5]}")).toBe("(3 hoch 4) hoch 5");
  });

  it("wraps the formula in a labelled element", () => {
    const box = formula("g^a mod p", "reveal-line");
    expect(box.className).toBe("reveal-line");
    const f = box.querySelector(".formula") as HTMLElement;
    expect(f.getAttribute("role")).toBe("img");
    expect(f.getAttribute("aria-label")).toBe("g hoch a mod p");
  });
});
