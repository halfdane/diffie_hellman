import { describe, expect, it } from "vitest";
import { fitStage } from "../src/deck/stage";

const S = { width: 1280, height: 720 };

describe("fitStage", () => {
  it("keeps the scale at 1 and centres when the window equals the stage", () => {
    expect(fitStage({ width: 1280, height: 720 }, S)).toEqual({
      scale: 1,
      x: 0,
      y: 0,
    });
  });

  it("is limited by the width in a tall window and letterboxes vertically", () => {
    const f = fitStage({ width: 640, height: 1000 }, S);
    expect(f.scale).toBe(0.5);
    expect(f.x).toBe(0);
    expect(f.y).toBe((1000 - 360) / 2);
  });

  it("is limited by the height in a wide window and letterboxes horizontally", () => {
    const f = fitStage({ width: 2000, height: 360 }, S);
    expect(f.scale).toBe(0.5);
    expect(f.y).toBe(0);
    expect(f.x).toBe((2000 - 640) / 2);
  });

  it("scales up on large screens", () => {
    expect(fitStage({ width: 2560, height: 1440 }, S).scale).toBe(2);
  });

  it("never returns an invalid scale, even for a zero or broken window", () => {
    for (const w of [
      { width: 0, height: 0 },
      { width: Number.NaN, height: 500 },
      { width: -5, height: 100 },
    ]) {
      const f = fitStage(w, S);
      expect(f.scale).toBeGreaterThan(0);
      expect(Number.isFinite(f.scale)).toBe(true);
      expect(Number.isFinite(f.x) && Number.isFinite(f.y)).toBe(true);
    }
  });

  it("the scaled stage always fits inside the window", () => {
    for (const [w, h] of [
      [300, 900],
      [900, 300],
      [1920, 1080],
      [1366, 768],
      [4000, 500],
    ] as const) {
      const f = fitStage({ width: w, height: h }, S);
      expect(S.width * f.scale).toBeLessThanOrEqual(w + 1e-9);
      expect(S.height * f.scale).toBeLessThanOrEqual(h + 1e-9);
      expect(f.x).toBeGreaterThanOrEqual(0);
      expect(f.y).toBeGreaterThanOrEqual(0);
    }
  });
});
