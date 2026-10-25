import { describe, expect, it } from "vitest";
import {
  easeInOut,
  lerpState,
  type PlotState,
  progressAt,
  project,
  samplePoints,
  type View,
  valueAt,
} from "../src/slides/exponential/model";

const v = (maxX: number, maxY: number): View => ({ maxX, maxY });
const st = (
  fn: PlotState["fn"],
  view: View,
  highlight: number | null = null,
): PlotState => ({
  fn,
  view,
  highlight,
});

describe("animation maths", () => {
  it("easing runs from 0 to 1 and never goes backwards", () => {
    expect(easeInOut(0)).toBe(0);
    expect(easeInOut(1)).toBe(1);
    let prev = 0;
    for (let i = 1; i <= 100; i++) {
      const e = easeInOut(i / 100);
      expect(e).toBeGreaterThanOrEqual(prev);
      prev = e;
    }
  });

  it("progress depends on elapsed time, not on frames, and clamps", () => {
    expect(progressAt(0, 1000)).toBe(0);
    expect(progressAt(500, 1000)).toBe(0.5);
    expect(progressAt(5000, 1000)).toBe(1);
    expect(progressAt(-10, 1000)).toBe(0);
    expect(progressAt(10, 0)).toBe(1);
  });

  it("interpolation hits both end states exactly", () => {
    const a = st("power", v(500, 100));
    const b = st("power", v(5, 100000));
    expect(lerpState(a, b, 0).view).toEqual(a.view);
    expect(lerpState(a, b, 1).view).toEqual(b.view);
  });

  it("zooms geometrically, so a 1000x zoom feels even", () => {
    const mid = lerpState(
      st("power", v(100, 100)),
      st("power", v(100, 100000)),
      0.5,
    );
    expect(mid.view.maxY).toBeCloseTo(Math.sqrt(100 * 100000), 3);
  });

  it("a highlight appears at once and moves linearly", () => {
    const none = st("power", v(5, 1e5));
    const at4 = st("power", v(5, 1e5), 4);
    const at3 = st("power", v(5, 1e5), 3);
    expect(lerpState(none, at4, 0.2).highlight).toBe(4);
    expect(lerpState(at4, at3, 0.5).highlight).toBeCloseTo(3.5);
  });

  it("uses the target function during a transition", () => {
    expect(lerpState(st("plus", v(5, 5)), st("times", v(5, 5)), 0.3).fn).toBe(
      "times",
    );
  });
});

describe("sampling", () => {
  it("samples integers only for modular and linear functions", () => {
    const pts = samplePoints("plusMod", v(500, 100));
    expect(pts.length).toBe(501);
    for (const p of pts) expect(Number.isInteger(p.x)).toBe(true);
  });

  it("plusMod wraps at 97 (regression: precedence bug)", () => {
    const ys = samplePoints("plusMod", v(500, 100)).map((p) => p.y);
    expect(Math.max(...ys)).toBe(96);
    expect(Math.min(...ys)).toBe(0);
  });

  it("times keeps its points far apart on the left (only a few fit under the top)", () => {
    const visible = samplePoints("times", v(500, 100)).filter(
      (p) => p.y <= 100,
    );
    expect(visible.length).toBeLessThan(10);
  });

  it("powerMod repeats with period 96 and is exact", () => {
    const pts = samplePoints("powerMod", v(100, 100));
    for (let x = 0; x + 96 < pts.length; x++) {
      expect(pts[x]?.y).toBe(pts[x + 96]?.y);
    }
    expect(pts[0]?.y).toBe(1);
    expect(pts[1]?.y).toBe(17);
  });

  it("power is drawn as a dense curve when zoomed in on a few x values", () => {
    const pts = samplePoints("power", v(5, 100000));
    expect(pts.length).toBeGreaterThan(100);
    for (let i = 1; i < pts.length; i++) {
      expect((pts[i] as { y: number }).y).toBeGreaterThanOrEqual(
        (pts[i - 1] as { y: number }).y,
      );
    }
  });

  it("power is drawn as integer points when zoomed out", () => {
    for (const p of samplePoints("power", v(500, 100)))
      expect(Number.isInteger(p.x)).toBe(true);
  });

  it("valueAt rounds x for modular functions and is smooth for power", () => {
    expect(valueAt("powerMod", 2.4)).toBe(valueAt("powerMod", 2));
    expect(valueAt("power", 0.5)).toBeCloseTo(Math.sqrt(17));
  });
});

describe("projection", () => {
  it("maps the view corners to the canvas corners (y points up)", () => {
    const view = v(10, 200);
    expect(project(view, 800, 0, 0)).toEqual({ px: 0, py: 800 });
    expect(project(view, 800, 10, 200)).toEqual({ px: 800, py: 0 });
    expect(project(view, 800, 5, 100)).toEqual({ px: 400, py: 400 });
  });
});
