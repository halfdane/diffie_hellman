// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";
import { slides } from "../src/slides";
import {
  type Curve,
  chain,
  convenientParam,
  curvePaths,
  defaultParam,
  double,
  f,
  LIM,
  largestRoot,
  paramOf,
  pointAt,
  stateAt,
  stepIds,
} from "../src/slides/elliptic/model";

const DEFAULT: Curve = { a: -3, b: 3 };
const grid: Curve[] = [];
for (let a = -5; a <= 5; a += 0.5)
  for (let b = -5; b <= 5; b += 0.5) grid.push({ a, b });
// Singular curves (cusp at 0,0 and a node) are included on purpose.
grid.push({ a: 0, b: 0 }, { a: -3, b: 2 }, { a: -3, b: -2 });

const onCurve = (c: Curve, p: { x: number; y: number }) =>
  Math.abs(p.y * p.y - f(c, p.x)) < 1e-6 * Math.max(1, Math.abs(f(c, p.x)));

describe("curve", () => {
  it("finds the largest real root for every curve", () => {
    for (const c of grid) {
      const r = largestRoot(c);
      expect(Math.abs(f(c, r))).toBeLessThan(1e-6);
      for (let x = r + 0.01; x < 10; x += 0.25)
        expect(f(c, x)).toBeGreaterThan(0);
    }
  });

  it("maps every parameter to a point on the curve, and back", () => {
    for (const c of grid) {
      for (let u = -3; u <= 3; u += 0.25) {
        const p = pointAt(c, u);
        expect(Number.isFinite(p.x) && Number.isFinite(p.y)).toBe(true);
        expect(onCurve(c, p)).toBe(true);
        expect(paramOf(c, p)).toBeCloseTo(u, 6);
      }
    }
  });

  it("builds drawable paths for every curve, never with NaN", () => {
    for (const c of grid) {
      const paths = curvePaths(c);
      expect(paths.length).toBeGreaterThan(0);
      for (const d of paths) expect(d).not.toMatch(/NaN|Infinity/);
    }
  });
});

describe("doubling", () => {
  it("hits the curve again on the tangent and mirrors the hit", () => {
    for (let u = -2; u <= 2; u += 0.1) {
      const p = pointAt(DEFAULT, u);
      const j = double(DEFAULT, p);
      if (!j) continue;
      expect(onCurve(DEFAULT, j.hit)).toBe(true);
      expect(j.hit.y - p.y).toBeCloseTo(j.slope * (j.hit.x - p.x), 6);
      expect(j.land).toEqual({ x: j.hit.x, y: -j.hit.y });
    }
  });

  it("gives up without throwing where the tangent is vertical", () => {
    const r = largestRoot(DEFAULT);
    expect(double(DEFAULT, { x: r, y: 0 })).toBeNull();
    expect(double(DEFAULT, { x: Number.NaN, y: 1 })).toBeNull();
  });

  it("stops a chain early instead of throwing, on every curve", () => {
    for (const c of grid) {
      for (let u = -2; u <= 2; u += 0.5) {
        const jumps = chain(c, pointAt(c, u), 5);
        expect(jumps.length).toBeLessThanOrEqual(5);
        for (const j of jumps) {
          for (const v of [j.hit.x, j.hit.y, j.land.x, j.land.y, j.slope]) {
            expect(Number.isFinite(v)).toBe(true);
          }
        }
      }
    }
  });
});

describe("start points", () => {
  it("the convenient start keeps a full chain of five jumps in view on the default curve", () => {
    const start = pointAt(DEFAULT, convenientParam(DEFAULT, 5));
    const jumps = chain(DEFAULT, start, 5);
    expect(jumps.length).toBe(5);
    const inView = (p: { x: number; y: number }) =>
      Math.abs(p.x) <= LIM && Math.abs(p.y) <= LIM;
    expect(inView(start)).toBe(true);
    for (const j of jumps) expect(inView(j.hit) && inView(j.land)).toBe(true);
  });

  it("the convenient start differs from the default start, so the move is visible", () => {
    const a = pointAt(DEFAULT, defaultParam(DEFAULT));
    const b = pointAt(DEFAULT, convenientParam(DEFAULT, 5));
    expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThan(0.3);
  });

  it("always returns a finite start, for every curve", () => {
    for (const c of grid) {
      expect(Number.isFinite(convenientParam(c, 5))).toBe(true);
      expect(Number.isFinite(defaultParam(c))).toBe(true);
    }
  });
});

describe("steps", () => {
  const states = stepIds.map((_, i) => stateAt(i));

  it("never removes a jump that was shown, and adds at most one per step", () => {
    for (let i = 1; i < states.length; i++) {
      const d = (states[i]?.jumps ?? 0) - (states[i - 1]?.jumps ?? 0);
      expect(d === 0 || d === 1).toBe(true);
    }
  });

  it("removes the sliders for good once the start point has moved", () => {
    const moved = states.findIndex((s) => s.phase === "after");
    expect(moved).toBeGreaterThan(0);
    for (let i = moved; i < states.length; i++) {
      expect(states[i]?.sliders).toBe(false);
      expect(states[i]?.phase).toBe("after");
    }
  });

  it("clamps out-of-range steps", () => {
    expect(stateAt(-3)).toEqual(states[0]);
    expect(stateAt(999)).toEqual(states[states.length - 1]);
  });
});

describe("elliptic slide", () => {
  it("never throws for any slider setting on any step", () => {
    const def = slides.find((d) => d.id === "elliptic");
    if (!def) throw new Error("no elliptic slide");
    const host = document.createElement("div");
    const slide = def.create(host);
    slide.render(0);
    const [a, b] = [...host.querySelectorAll("input")] as HTMLInputElement[];
    for (const va of ["-5", "-3", "0", "2.5", "5"]) {
      for (const vb of ["-5", "0", "2", "5"]) {
        if (!a || !b) throw new Error("sliders missing");
        a.value = va;
        a.dispatchEvent(new Event("input"));
        b.value = vb;
        b.dispatchEvent(new Event("input"));
        for (let s = 0; s < def.stepIds.length; s++) {
          expect(() => slide.render(s)).not.toThrow();
          expect(host.innerHTML).not.toMatch(/NaN|Infinity/);
        }
        slide.render(0);
      }
    }
    slide.dispose();
  });

  it("fades every bounce arrow except the latest one", () => {
    const def = slides.find((d) => d.id === "elliptic");
    if (!def) throw new Error("no elliptic slide");
    const host = document.createElement("div");
    const slide = def.create(host);
    for (let s = 0; s < def.stepIds.length; s++) {
      slide.render(s);
      const arrows = host.querySelectorAll(".elliptic-jump");
      const old = host.querySelectorAll(".elliptic-jump.elliptic-jump--old");
      if (arrows.length > 0) expect(old.length).toBe(arrows.length - 1);
    }
    slide.dispose();
  });
});
