import { describe, expect, it } from "vitest";
import { computeKeys, parseNumber } from "../src/math/calculator";

describe("parseNumber", () => {
  it("parses digit strings", () => {
    expect(parseNumber("123")).toBe(123n);
    expect(parseNumber(" 42 ")).toBe(42n);
    expect(parseNumber("123456789012345678901234567890")).toBe(
      123456789012345678901234567890n,
    );
  });
  it("accepts digits grouped with spaces", () => {
    expect(parseNumber("12 345 678")).toBe(12345678n);
    expect(parseNumber("1\u202f234")).toBe(1234n);
  });

  it("returns null for empty or invalid input", () => {
    for (const s of ["", " ", "abc", "1.5", "-3", "1e5", "0x10"]) {
      expect(parseNumber(s)).toBeNull();
    }
  });
});

describe("computeKeys", () => {
  it("computes A = g^a mod p", () => {
    expect(computeKeys({ g: "3", p: "7", a: "4", B: "" }).A).toBe("4");
  });

  it("computes K = B^a mod p when B is given", () => {
    expect(computeKeys({ g: "3", p: "7", a: "4", B: "5" }).K).toBe("2");
  });

  it("gives empty results for missing or invalid input, never throws", () => {
    expect(computeKeys({ g: "", p: "7", a: "4", B: "" })).toEqual({
      A: "",
      K: "",
    });
    expect(computeKeys({ g: "3", p: "0", a: "4", B: "5" })).toEqual({
      A: "",
      K: "",
    });
    // K does not depend on g
    expect(computeKeys({ g: "x", p: "7", a: "4", B: "5" })).toEqual({
      A: "",
      K: "2",
    });
  });

  it("two partners agree, including a non-prime p", () => {
    const g = "7";
    const p = "1000000";
    const alice = computeKeys({ g, p, a: "12345", B: "" });
    const bob = computeKeys({ g, p, a: "67890", B: "" });
    const ka = computeKeys({ g, p, a: "12345", B: bob.A });
    const kb = computeKeys({ g, p, a: "67890", B: alice.A });
    expect(ka.K).toBe(kb.K);
    expect(ka.K).not.toBe("");
  });
});
