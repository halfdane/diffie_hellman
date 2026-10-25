import { describe, expect, it } from "vitest";
import {
  formatHash,
  jump,
  next,
  type Position,
  parseHash,
  prev,
} from "../src/deck/navigation";

const counts = [1, 21, 6, 3, 1, 12, 4];
const all: Position[] = counts.flatMap((n, s) =>
  Array.from({ length: n }, (_, step) => ({ slide: s, step })),
);
const last = all[all.length - 1] as Position;
const first = all[0] as Position;
const same = (a: Position, b: Position) =>
  a.slide === b.slide && a.step === b.step;

describe("navigation", () => {
  it("next goes through steps, then slides", () => {
    expect(next({ slide: 1, step: 0 }, counts)).toEqual({ slide: 1, step: 1 });
    expect(next({ slide: 1, step: 20 }, counts)).toEqual({ slide: 2, step: 0 });
  });

  it("prev enters the previous slide at its last step", () => {
    expect(prev({ slide: 2, step: 0 }, counts)).toEqual({ slide: 1, step: 20 });
  });

  it("does nothing at the ends", () => {
    expect(next(last, counts)).toEqual(last);
    expect(prev(first, counts)).toEqual(first);
  });

  it("next then prev returns to the start (A1)", () => {
    for (const p of all) {
      if (same(p, last)) continue;
      expect(prev(next(p, counts), counts)).toEqual(p);
    }
  });

  it("prev then next returns to the start (A2)", () => {
    for (const p of all) {
      if (same(p, first)) continue;
      expect(next(prev(p, counts), counts)).toEqual(p);
    }
  });

  it("jump goes to step 0 and clamps", () => {
    expect(jump(3, counts)).toEqual({ slide: 3, step: 0 });
    expect(jump(-5, counts)).toEqual({ slide: 0, step: 0 });
    expect(jump(999, counts)).toEqual({ slide: 6, step: 0 });
    expect(jump(Number.NaN, counts)).toEqual({ slide: 0, step: 0 });
  });

  it("survives a random walk (A3)", () => {
    let p = first;
    let seed = 7;
    for (let i = 0; i < 10000; i++) {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      const r = seed % 3;
      p =
        r === 0
          ? next(p, counts)
          : r === 1
            ? prev(p, counts)
            : jump(seed % 9, counts);
      expect(p.slide).toBeGreaterThanOrEqual(0);
      expect(p.slide).toBeLessThan(counts.length);
      expect(p.step).toBeGreaterThanOrEqual(0);
      expect(p.step).toBeLessThan(counts[p.slide] as number);
    }
  });

  it("hash round trip for every position (A5)", () => {
    for (const p of all) {
      expect(parseHash(formatHash(p), counts)).toEqual(p);
    }
  });

  it("formats the hash as one-based slide, zero-based step", () => {
    expect(formatHash({ slide: 6, step: 3 })).toBe("#7.3");
  });

  it("falls back and clamps on bad hashes", () => {
    expect(parseHash("", counts)).toEqual(first);
    expect(parseHash("#abc", counts)).toEqual(first);
    expect(parseHash("#0.0", counts)).toEqual(first);
    expect(parseHash("#2.99", counts)).toEqual({ slide: 1, step: 20 });
    expect(parseHash("#99.0", counts)).toEqual({ slide: 6, step: 0 });
    expect(parseHash("#3.-4", counts)).toEqual({ slide: 2, step: 0 });
  });
});
