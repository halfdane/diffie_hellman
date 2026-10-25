import { describe, expect, it } from "vitest";
import { modPow, plusMod, powerMod, timesMod } from "../src/math/modpow";

function naive(base: bigint, exp: bigint, mod: bigint): bigint {
  let r = 1n % mod;
  for (let i = 0n; i < exp; i++) r = (r * base) % mod;
  return r;
}

describe("modPow", () => {
  it("matches a naive loop (M1)", () => {
    for (const p of [7n, 11n, 97n]) {
      for (let g = 0n; g < 20n; g++) {
        for (let x = 0n; x <= 200n; x++) {
          expect(modPow(g, x, p)).toBe(naive(g, x, p));
        }
      }
    }
  });

  it("handles edge cases", () => {
    expect(modPow(5n, 0n, 7n)).toBe(1n);
    expect(modPow(5n, 3n, 1n)).toBe(0n);
    expect(modPow(-2n, 3n, 7n)).toBe(6n);
    expect(modPow(100n, 2n, 7n)).toBe(4n);
  });

  it("rejects bad input", () => {
    expect(() => modPow(2n, 3n, 0n)).toThrow(RangeError);
    expect(() => modPow(2n, 3n, -5n)).toThrow(RangeError);
    expect(() => modPow(2n, -1n, 7n)).toThrow(RangeError);
  });

  it("handles huge exponents quickly", () => {
    expect(modPow(3n, 10n ** 200n, 1_000_003n)).toBeGreaterThanOrEqual(0n);
  });

  it("agrees on a shared key for prime and non-prime p (M2)", () => {
    let seed = 12345n;
    const rnd = (n: bigint) => {
      seed = (seed * 6364136223846793005n + 1442695040888963407n) % 2n ** 64n;
      return (seed >> 16n) % n;
    };
    for (let i = 0; i < 1000; i++) {
      const p = rnd(10n ** 9n) + 2n;
      const g = rnd(p);
      const a = rnd(10n ** 9n);
      const b = rnd(10n ** 9n);
      const A = modPow(g, a, p);
      const B = modPow(g, b, p);
      expect(modPow(B, a, p)).toBe(modPow(A, b, p));
    }
  });
});

describe("slide 8 functions", () => {
  it("plusMod stays in 0..96 (M3)", () => {
    for (let x = 0n; x < 1000n; x++) {
      const v = plusMod(x);
      expect(v >= 0n && v <= 96n).toBe(true);
    }
  });

  it("plusMod fixes the old precedence bug", () => {
    expect(plusMod(80n)).toBe(0n); // (17 + 80) % 97
  });

  it("timesMod is the product modulo 97", () => {
    expect(timesMod(6n)).toBe((17n * 6n) % 97n);
  });

  it("powerMod has period 96 (M4)", () => {
    for (let x = 0n; x < 200n; x++) {
      expect(powerMod(x)).toBe(powerMod(x + 96n));
    }
  });
});
