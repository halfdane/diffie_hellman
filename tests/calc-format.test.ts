import { describe, expect, it } from "vitest";
import { formatDigits, regroupDigits } from "../src/calc/format";

const digitsOf = (s: string) => s.replace(/\D/g, "");

describe("formatDigits", () => {
  it("groups digits in threes from the right", () => {
    expect(formatDigits("")).toBe("");
    expect(formatDigits("7")).toBe("7");
    expect(formatDigits("123")).toBe("123");
    expect(formatDigits("1234")).toBe("1 234");
    expect(formatDigits("12345678")).toBe("12 345 678");
  });

  it("is stable: formatting a formatted value changes nothing", () => {
    for (const s of ["1", "1234", "1234567890123"]) {
      expect(formatDigits(formatDigits(s))).toBe(formatDigits(s));
    }
  });

  it("leaves anything that is not only digits and spaces untouched", () => {
    expect(formatDigits("12a34")).toBe("12a34");
    expect(formatDigits("-123")).toBe("-123");
  });
});

describe("regroupDigits", () => {
  it("regroups while typing and keeps the caret after the same digit", () => {
    expect(regroupDigits("1234", 4)).toEqual({ value: "1 234", caret: 5 });
    expect(regroupDigits("1 2345", 6)).toEqual({ value: "12 345", caret: 6 });
    expect(regroupDigits("12345", 2)).toEqual({ value: "12 345", caret: 2 });
  });

  it("leaves invalid input and its caret alone, so the user sees what was typed", () => {
    expect(regroupDigits("12x", 3)).toEqual({ value: "12x", caret: 3 });
  });

  it("never loses or reorders digits, and never moves the caret across a digit", () => {
    let seed = 99;
    const rnd = (n: number) => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      return seed % n;
    };
    for (let i = 0; i < 2000; i++) {
      const len = rnd(15);
      let s = "";
      for (let k = 0; k < len; k++) s += rnd(4) === 0 ? " " : String(rnd(10));
      const caret = rnd(s.length + 1);
      const out = regroupDigits(s, caret);
      expect(digitsOf(out.value)).toBe(digitsOf(s));
      expect(digitsOf(out.value.slice(0, out.caret))).toBe(
        digitsOf(s.slice(0, caret)),
      );
      expect(out.caret).toBeGreaterThanOrEqual(0);
      expect(out.caret).toBeLessThanOrEqual(out.value.length);
    }
  });
});
