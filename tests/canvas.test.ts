import { describe, expect, it } from "vitest";
import { canvasPixels } from "../src/slides/canvas";

describe("canvasPixels", () => {
  it("is the css size times device pixel ratio times stage scale, rounded", () => {
    expect(canvasPixels(600, 1, 1)).toBe(600);
    expect(canvasPixels(600, 2, 1)).toBe(1200);
    expect(canvasPixels(600, 2, 1.5)).toBe(1800);
    expect(canvasPixels(600, 1, 0.333)).toBe(200);
  });

  it("stays within safe bounds and never returns a broken size", () => {
    expect(canvasPixels(600, 1, 100)).toBeLessThanOrEqual(4096);
    expect(canvasPixels(600, 1, 0)).toBeGreaterThanOrEqual(1);
    expect(canvasPixels(600, Number.NaN, 1)).toBeGreaterThanOrEqual(1);
    expect(Number.isInteger(canvasPixels(600, 1.25, 1.1))).toBe(true);
  });
});
