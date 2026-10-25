import { describe, expect, it } from "vitest";
import { SAFE } from "../src/slides/elliptic/model";
import {
  type ModCurve,
  modChain,
  modDouble,
  modPoints,
  onModCurve,
  P_MOD,
} from "../src/slides/elliptic/modular";

const curve: ModCurve = { a: SAFE.curve.a, b: SAFE.curve.b };

describe("curve modulo p", () => {
  it("uses the prime of slide 8", () => {
    expect(P_MOD).toBe(97);
  });

  it("lists every point exactly once, and only points on the curve", () => {
    const pts = modPoints(curve);
    expect(new Set(pts.map((p) => `${p.x},${p.y}`)).size).toBe(pts.length);
    for (const p of pts) {
      expect(onModCurve(curve, p)).toBe(true);
      expect(p.x >= 0 && p.x < P_MOD && p.y >= 0 && p.y < P_MOD).toBe(true);
    }
    // brute force: nothing is missing
    let count = 0;
    for (let x = 0; x < P_MOD; x++) {
      for (let y = 0; y < P_MOD; y++) if (onModCurve(curve, { x, y })) count++;
    }
    expect(pts.length).toBe(count);
  });

  it("doubling stays on the curve and mirrors on the same x", () => {
    for (const p of modPoints(curve)) {
      const j = modDouble(curve, p);
      if (!j) {
        expect(p.y).toBe(0);
        continue;
      }
      expect(onModCurve(curve, j.land)).toBe(true);
      expect(onModCurve(curve, j.hit)).toBe(true);
      expect(j.hit.x).toBe(j.land.x);
      expect((j.hit.y + j.land.y) % P_MOD).toBe(0);
    }
  });

  it("returns null instead of throwing where doubling is undefined", () => {
    expect(modDouble(curve, { x: 0, y: 0 })).toBeNull();
    expect(modDouble(curve, { x: Number.NaN, y: 3 })).toBeNull();
  });
});

describe("fixed modular start", () => {
  const chain = modChain(curve, SAFE.mod, 5);
  const points = [SAFE.mod, ...chain.map((j) => j.land)];

  it("is on the curve and gives five bounces", () => {
    expect(onModCurve(curve, SAFE.mod)).toBe(true);
    expect(chain.length).toBe(5);
  });

  it("visits six different points, far apart", () => {
    expect(new Set(points.map((p) => `${p.x},${p.y}`)).size).toBe(6);
    for (let i = 0; i < points.length; i++) {
      for (let k = i + 1; k < points.length; k++) {
        const p = points[i] as { x: number; y: number };
        const q = points[k] as { x: number; y: number };
        expect(Math.hypot(p.x - q.x, p.y - q.y)).toBeGreaterThan(15);
      }
    }
  });
});
