import { describe, expect, it } from "vitest";
import {
  bitOf,
  bobWork,
  combine,
  errorOf,
  HALF,
  hide,
  KEY,
  leftSide,
  MAX_ERROR,
  mod,
  pairCount,
  parseResidue,
  publicOf,
  Q,
  REAL_EQUATIONS,
  ROUNDS,
  ROWS,
  read,
  readTyped,
  ringDistance,
  SECRET,
  STRIPE_ORDER,
  sentIn,
  solutionsMod,
  solutionsReal,
  stripeValue,
  sumRaw,
  survivors,
} from "../src/math/lwe";
import { modPow } from "../src/math/modpow";

describe("ring of residues", () => {
  it("wraps negative numbers", () => {
    expect(mod(-1)).toBe(96);
    expect(mod(97)).toBe(0);
    expect(mod(-97 * 5 - 2)).toBe(95);
  });

  it("closes the ring: 96 and 0 are neighbours", () => {
    expect(ringDistance(96, 0)).toBe(1);
    expect(ringDistance(0, 96)).toBe(1);
    expect(ringDistance(95, 2)).toBe(4);
    expect(ringDistance(10, 10)).toBe(0);
  });

  it("reads a residue as a bit: nearer to 48 means 1, a tie goes to 0", () => {
    expect(bitOf(0)).toBe(0);
    expect(bitOf(2)).toBe(0);
    expect(bitOf(96)).toBe(0);
    expect(bitOf(24)).toBe(0);
    expect(bitOf(25)).toBe(1);
    expect(bitOf(48)).toBe(1);
    expect(bitOf(72)).toBe(1);
    expect(bitOf(73)).toBe(0);
  });

  it("covers every residue with exactly one bit and keeps 24 values on each side of the middle", () => {
    const ones = Array.from({ length: Q }, (_, d) => d).filter(
      (d) => bitOf(d) === 1,
    );
    expect(ones.length).toBe(48);
    expect(Math.min(...ones)).toBe(25);
    expect(Math.max(...ones)).toBe(72);
  });
});

describe("the public equations", () => {
  it("have the right side that the secret gives, shifted by an error of at most 1", () => {
    for (const row of ROWS) {
      expect(row.exact).toBe(leftSide(row));
      expect(Math.abs(row.error)).toBeLessThanOrEqual(MAX_ERROR);
      expect(row.rhs).toBe(mod(row.exact + row.error));
    }
  });

  it("use small numbers that are all below the modulo number", () => {
    for (const row of ROWS) {
      for (const n of [row.cx, row.cy, row.rhs, row.exact]) {
        expect(Number.isInteger(n)).toBe(true);
        expect(n).toBeGreaterThanOrEqual(0);
        expect(n).toBeLessThan(Q);
      }
    }
  });
});

describe("adding equations", () => {
  it("gives a true equation again, up to the added errors", () => {
    const sum = combine(ROWS, [0, 2, 3]);
    expect(sum).toEqual({ cx: 84, cy: 17, rhs: 76 });
    const left = leftSide(sum);
    expect(mod(sum.rhs - left)).toBe(mod(errorOf([0, 2, 3])));
  });

  it("keeps the raw sums that the slide shows before reducing", () => {
    expect(sumRaw(ROWS, [0, 2, 3])).toEqual({ cx: 84, cy: 211, rhs: 173 });
  });

  it("adds exact equations without any error", () => {
    const exact = ROWS.map((r) => ({ cx: r.cx, cy: r.cy, rhs: r.exact }));
    const sum = combine(exact, [0, 1]);
    expect(sum).toEqual({ cx: 11, cy: 70, rhs: 49 });
    expect(leftSide(sum)).toBe(sum.rhs);
  });
});

describe("hiding and reading a bit", () => {
  it("reads the worked example: bit 1 gives d = 57, bit 0 gives d = 9", () => {
    const sum = combine(ROWS, [0, 2, 3]);
    expect(hide(sum, 1).rhs).toBe(27);
    expect(read(hide(sum, 1))).toEqual({ left: 67, d: 57, bit: 1 });
    expect(hide(sum, 0).rhs).toBe(76);
    expect(read(hide(sum, 0))).toEqual({ left: 67, d: 9, bit: 0 });
  });

  it("reads every possible choice of rows and both bits correctly", () => {
    for (let mask = 1; mask < 16; mask++) {
      const pick = [0, 1, 2, 3].filter((i) => (mask >> i) & 1);
      const eq = combine(ROWS, pick);
      for (const bit of [0, 1] as const) {
        const got = read(hide(eq, bit));
        expect(got.bit, `rows ${pick} bit ${bit}`).toBe(bit);
        expect(ringDistance(got.d, bit * HALF)).toBe(Math.abs(errorOf(pick)));
      }
    }
  });

  it("keeps the error far below the limit of a quarter of the ring", () => {
    for (let mask = 1; mask < 16; mask++) {
      const pick = [0, 1, 2, 3].filter((i) => (mask >> i) & 1);
      expect(Math.abs(errorOf(pick))).toBeLessThan(Q / 4);
    }
  });
});

describe("the eight rounds", () => {
  it("start with the worked example", () => {
    expect(ROUNDS[0]).toEqual({ pick: [0, 2, 3], bit: 1 });
  });

  it("are eight, with two or three rows each and no repeated choice", () => {
    expect(ROUNDS.length).toBe(8);
    const seen = new Set<string>();
    for (const r of ROUNDS) {
      expect(r.pick.length).toBeGreaterThanOrEqual(2);
      expect(r.pick.length).toBeLessThanOrEqual(3);
      seen.add(r.pick.join());
    }
    expect(seen.size).toBe(8);
  });

  it("give the differences that the slides quote", () => {
    expect(ROUNDS.map((r) => read(sentIn(r)).d)).toEqual([
      57, 1, 50, 55, 6, 96, 52, 5,
    ]);
    expect(ROUNDS.slice(0, 3).map((r) => r.pick.map((i) => i + 1))).toEqual([
      [1, 3, 4],
      [2, 4],
      [1, 2, 3],
    ]);
  });

  it("give Alice the same key that Bob chose", () => {
    const alice = ROUNDS.map((r) => read(sentIn(r)).bit).join("");
    expect(alice).toBe(KEY);
    expect(KEY).toMatch(/^[01]{8}$/);
  });
});

describe("solutions of one equation", () => {
  it("are 97 pairs modulo 97 and all of them fit", () => {
    for (const row of ROWS) {
      const eq = { cx: row.cx, cy: row.cy, rhs: row.exact };
      const sols = solutionsMod(eq);
      expect(sols.length).toBe(97);
      for (const [x, y] of sols) expect(leftSide(eq, { x, y })).toBe(eq.rhs);
    }
  });

  it("meet in exactly one pair for two exact equations: the secret", () => {
    const [a, b] = ROWS.slice(0, 2).map((r) => ({
      cx: r.cx,
      cy: r.cy,
      rhs: r.exact,
    })) as [
      { cx: number; cy: number; rhs: number },
      { cx: number; cy: number; rhs: number },
    ];
    const both = solutionsMod(a).filter(([x, y]) =>
      solutionsMod(b).some(([u, v]) => u === x && v === y),
    );
    expect(both).toEqual([[SECRET.x, SECRET.y]]);
  });

  it("is a line of whole numbers for the school example, and the lines meet in (4, 7)", () => {
    const [a, b] = REAL_EQUATIONS.map((e) => solutionsReal(e)) as [
      [number, number][],
      [number, number][],
    ];
    expect(a.length).toBe(8);
    expect(b.length).toBe(12);
    const both = a.filter(([x, y]) => b.some(([u, v]) => u === x && v === y));
    expect(both).toEqual([[SECRET.x, SECRET.y]]);
  });
});

describe("candidates that survive", () => {
  it("shrink with every equation and always keep the secret", () => {
    const counts = [0, 1, 2, 3, 4].map((k) => survivors(k).length);
    expect(counts).toEqual([9409, 1067, 121, 14, 4]);
    for (let k = 0; k <= 4; k++) {
      expect(
        survivors(k).some(([x, y]) => x === SECRET.x && y === SECRET.y),
      ).toBe(true);
    }
  });

  it("are several after all four equations: the error makes the secret unclear", () => {
    expect(survivors(4).length).toBeGreaterThan(1);
  });

  it("shrink from one equation to the next", () => {
    const counts = [0, 1, 2, 3, 4].map((k) => survivors(k).length);
    for (let k = 1; k < counts.length; k++)
      expect(counts[k]).toBeLessThan(counts[k - 1] as number);
  });
});

describe("how many pairs exist", () => {
  it("is exact for two and three unknowns", () => {
    expect(pairCount(2).exact).toBe("9409");
    expect(pairCount(3).exact).toBe("912673");
  });

  it("is a power of ten for many unknowns", () => {
    expect(pairCount(10)).toMatchObject({ exact: null, lead: 7, exponent: 19 });
    expect(pairCount(256)).toMatchObject({
      exact: null,
      lead: 4,
      exponent: 508,
    });
  });
});

describe("stripes (the quantum picture)", () => {
  it("repeat after the order of 17 modulo 97, which is 96", () => {
    expect(modPow(17n, BigInt(STRIPE_ORDER), 97n)).toBe(1n);
    for (let k = 1; k < STRIPE_ORDER; k++)
      expect(modPow(17n, BigInt(k), 97n)).not.toBe(1n);
  });

  it("equals the product 17^x * A^y mod 97", () => {
    for (const a of [3, 5, 9]) {
      const A = BigInt(publicOf(a));
      for (let x = 0; x < STRIPE_ORDER; x += 7) {
        for (let y = 0; y < STRIPE_ORDER; y += 11) {
          const want =
            (modPow(17n, BigInt(x), 97n) * modPow(A, BigInt(y), 97n)) % 97n;
          expect(BigInt(stripeValue(x, y, a))).toBe(want);
        }
      }
    }
  });

  it("is constant along the direction (-a, 1): the stripes", () => {
    for (const a of [3, 5, 9]) {
      for (let x = 0; x < STRIPE_ORDER; x += 5) {
        for (let y = 0; y < STRIPE_ORDER - 1; y += 5) {
          const v = stripeValue(x, y, a);
          expect(stripeValue(x - a, y + 1, a)).toBe(v);
        }
      }
    }
  });

  it("looks different for a different secret", () => {
    let same = 0;
    for (let x = 0; x < STRIPE_ORDER; x++)
      for (let y = 0; y < STRIPE_ORDER; y++)
        if (stripeValue(x, y, 5) === stripeValue(x, y, 9)) same++;
    expect(same).toBeLessThan((STRIPE_ORDER * STRIPE_ORDER) / 10);
  });
});

describe("numbers that the slide texts quote", () => {
  it("are the ones the model gives (slides pq-add, pq-alice, pq-combine, pq-hide, pq-decode)", () => {
    expect(ROWS.map((r) => r.exact)).toEqual([45, 4, 34, 85]);
    expect(ROWS.map((r) => r.rhs)).toEqual([48, 1, 36, 89]);
    expect(ROWS.map((r) => r.error)).toEqual([3, -3, 2, 4]);
    // first row: 31 * 4 + 58 * 7 = 530, rest 45
    expect(ROWS[0]?.cx).toBe(31);
    expect(31 * SECRET.x + 58 * SECRET.y).toBe(530);
    // the first two exact rows add to 108 in the first column, which is 11 modulo 97
    const exact = ROWS.slice(0, 2).map((r) => ({
      cx: r.cx,
      cy: r.cy,
      rhs: r.exact,
    }));
    expect(sumRaw(exact, [0, 1]).cx).toBe(108);
    // 84 * 4 + 17 * 7 = 455, rest 67
    expect(84 * SECRET.x + 17 * SECRET.y).toBe(455);
    expect(errorOf([0, 2, 3])).toBe(9);
  });
});

describe("typed numbers", () => {
  it("read as residues, with spaces allowed", () => {
    expect(parseResidue("84")).toBe(84);
    expect(parseResidue(" 1 17 ")).toBe(20);
    expect(parseResidue("97")).toBe(0);
  });

  it("are refused when they are not whole numbers", () => {
    for (const bad of ["", "  ", "x", "1.5", "-3", "12a", "1234567890"])
      expect(parseResidue(bad), bad).toBeNull();
  });

  it("give the same reading as the model", () => {
    expect(readTyped("84", "17", "27")).toEqual({ left: 67, d: 57, bit: 1 });
    expect(readTyped("84", "17", "76")).toEqual({ left: 67, d: 9, bit: 0 });
    expect(readTyped("84", "17", "")).toBeNull();
  });
});

describe("Bob's work (the paper activity and the Bob form)", () => {
  it("gives nothing while no row is picked", () => {
    expect(bobWork([], 1)).toBeNull();
    expect(bobWork([7, -1, 1.5], 0)).toBeNull();
  });

  it("matches the worked example for rows 1, 3, 4 and bit 1", () => {
    const work = bobWork([0, 2, 3], 1);
    expect(work?.raw).toEqual({ cx: 84, cy: 211, rhs: 173 });
    expect(work?.reduced).toEqual({ cx: 84, cy: 17, rhs: 76 });
    expect(work?.sent).toEqual({ cx: 84, cy: 17, rhs: 27 });
  });

  it("has no message before a bit is chosen, and a message for either bit", () => {
    expect(bobWork([0, 1], null)?.sent).toBeNull();
    expect(bobWork([0, 1], 0)?.sent).not.toBeNull();
  });

  it("ignores repeated rows and the order of the list", () => {
    expect(bobWork([3, 0, 0, 2], 1)).toEqual(bobWork([0, 2, 3], 1));
  });

  it("lets Alice read the bit back for every choice of rows and both bits", () => {
    for (let mask = 1; mask < 16; mask++) {
      const pick = [0, 1, 2, 3].filter((i) => (mask >> i) & 1);
      for (const bit of [0, 1] as const) {
        const sent = bobWork(pick, bit)?.sent;
        expect(sent).toBeTruthy();
        if (sent) expect(read(sent).bit, `rows ${pick} bit ${bit}`).toBe(bit);
      }
    }
  });
});
