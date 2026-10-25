/**
 * Pure maths of slide 17: the curve y^2 = x^3 + ax + b, point doubling and the step table.
 * Coordinates are maths coordinates (y points up). No DOM here.
 */

export interface Curve {
  a: number;
  b: number;
}

export interface Pt {
  x: number;
  y: number;
}

/** Half width of the visible square, in maths units. */
export const LIM = 5;

export const f = (c: Curve, x: number): number => x * x * x + c.a * x + c.b;

/** The largest real root. Points on the unbounded part of the curve have x >= this root. */
export function largestRoot(c: Curve): number {
  const step = 0.01;
  let x = 20;
  while (x > -20 && f(c, x) > 0) x -= step;
  let lo = x;
  let hi = x + step;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (f(c, mid) > 0) hi = mid;
    else lo = mid;
  }
  return (lo + hi) / 2;
}

/**
 * A point on the unbounded part of the curve for a parameter u.
 * x = root + u^2, the sign of u picks the upper or lower half.
 */
export function pointAt(c: Curve, u: number): Pt {
  const r = largestRoot(c);
  const x = r + u * u;
  const y = Math.sqrt(Math.max(0, f(c, x)));
  return { x, y: u < 0 ? -y : y };
}

/** Inverse of `pointAt` for the nearest point of the unbounded part. */
export function paramOf(c: Curve, p: Pt): number {
  const r = largestRoot(c);
  const x = Number.isFinite(p.x) ? Math.max(p.x, r) : r;
  return (p.y < 0 ? -1 : 1) * Math.sqrt(x - r);
}

export interface Jump {
  from: Pt;
  slope: number;
  /** Second intersection of the tangent with the curve. */
  hit: Pt;
  /** The hit mirrored on the x axis: where the ball lands. */
  land: Pt;
}

const FAR = 1e6;

/** One bounce: tangent at p, second intersection, mirror. Null where it is not defined. */
export function double(c: Curve, p: Pt): Jump | null {
  if (!Number.isFinite(p.x) || !Number.isFinite(p.y) || Math.abs(p.y) < 1e-9)
    return null;
  const slope = (3 * p.x * p.x + c.a) / (2 * p.y);
  const x = slope * slope - 2 * p.x;
  const y = p.y + slope * (x - p.x);
  if (
    ![slope, x, y].every(Number.isFinite) ||
    Math.abs(x) > FAR ||
    Math.abs(y) > FAR
  )
    return null;
  return { from: p, slope, hit: { x, y }, land: { x, y: -y } };
}

/** Up to n bounces from a start point. Stops early where a bounce is not defined. */
export function chain(c: Curve, start: Pt, n: number): Jump[] {
  const out: Jump[] = [];
  let p = start;
  for (let i = 0; i < n; i++) {
    const j = double(c, p);
    if (!j) break;
    out.push(j);
    p = j.land;
  }
  return out;
}

/** Where point 0 first appears: at x = 0 on the upper half when possible. */
export function defaultParam(c: Curve): number {
  return Math.sqrt(Math.max(1, -largestRoot(c)));
}

const inView = (p: Pt, margin = 0.92): boolean =>
  Math.abs(p.x) <= LIM * margin && Math.abs(p.y) <= LIM * margin;

const cache = new Map<string, number>();

/**
 * A start point from which as much of an n-bounce chain as possible stays in view,
 * with the numbered points as far apart as possible.
 */
export function convenientParam(c: Curve, n: number): number {
  const key = `${c.a}|${c.b}|${n}`;
  const hit = cache.get(key);
  if (hit !== undefined) return hit;

  let best = defaultParam(c);
  let bestScore = -1;
  let bestSpread = -1;
  for (let u = -3; u <= 3; u += 0.005) {
    const start = pointAt(c, u);
    if (!inView(start)) continue;
    const jumps = chain(c, start, n);
    let score = 0;
    for (const j of jumps) {
      if (!inView(j.hit) || !inView(j.land)) break;
      score++;
    }
    const points = [start, ...jumps.slice(0, score).map((j) => j.land)];
    let spread = Number.POSITIVE_INFINITY;
    for (let i = 0; i < points.length; i++) {
      for (let k = i + 1; k < points.length; k++) {
        const p = points[i] as Pt;
        const q = points[k] as Pt;
        spread = Math.min(spread, Math.hypot(p.x - q.x, p.y - q.y));
      }
    }
    if (score > bestScore || (score === bestScore && spread > bestSpread)) {
      best = u;
      bestScore = score;
      bestSpread = spread;
    }
  }
  if (cache.size > 500) cache.clear();
  cache.set(key, best);
  return best;
}

const fmt = (v: number): string => (Math.round(v * 1000) / 1000).toString();

/** SVG path data of the curve (y flipped for SVG), one path per connected part. */
export function curvePaths(c: Curve): string[] {
  const X = LIM + 1;
  const xs: number[] = [];
  for (let x = -X; x <= X; x += 0.02) xs.push(x);
  // add every real root, so the halves join exactly on the x axis
  const roots: number[] = [];
  for (let i = 1; i < xs.length; i++) {
    const a = xs[i - 1] as number;
    const b = xs[i] as number;
    if (f(c, a) * f(c, b) <= 0) {
      let lo = a;
      let hi = b;
      for (let k = 0; k < 50; k++) {
        const mid = (lo + hi) / 2;
        if (f(c, lo) * f(c, mid) <= 0) hi = mid;
        else lo = mid;
      }
      roots.push((lo + hi) / 2);
    }
  }
  xs.push(...roots);
  xs.sort((p, q) => p - q);

  const groups: number[][] = [];
  let cur: number[] = [];
  for (const x of xs) {
    if (f(c, x) >= -1e-9) cur.push(x);
    else if (cur.length) {
      groups.push(cur);
      cur = [];
    }
  }
  if (cur.length) groups.push(cur);

  return groups
    .filter((g) => g.length > 1)
    .map((g) => {
      const y = (x: number) => Math.sqrt(Math.max(0, f(c, x)));
      const upper = [...g].reverse().map((x) => `${fmt(x)},${fmt(-y(x))}`);
      const lower = g.map((x) => `${fmt(x)},${fmt(y(x))}`);
      const last = g[g.length - 1] as number;
      const closed = Math.abs(f(c, last)) < 1e-6 && last < X - 0.05;
      return `M${upper.join("L")}L${lower.join("L")}${closed ? "Z" : ""}`;
    });
}

export const stepIds = [
  "curve",
  "point",
  "tangent",
  "hit-1",
  "jump-1",
  "move",
  "tangent-2",
  "jump-2",
  "tangent-3",
  "jump-3",
  "tangent-4",
  "jump-4",
  "tangent-5",
  "jump-5",
  "commute",
] as const;
export type StepId = (typeof stepIds)[number];

export interface StepState {
  /** Point 0 is visible. */
  start: boolean;
  /** Completed bounces (tangent, hit, jump, numbered landing point). */
  jumps: number;
  /** Parts of the next bounce that are already visible. */
  partial: "none" | "tangent" | "hit";
  /** Point 0 sits at its first place (`before`) or at the convenient place (`after`). */
  phase: "before" | "after";
  sliders: boolean;
  commute: boolean;
}

/** What each step shows. This table is the whole behaviour of the slide. */
const STATES: Record<StepId, StepState> = {
  curve: {
    start: false,
    jumps: 0,
    partial: "none",
    phase: "before",
    sliders: true,
    commute: false,
  },
  point: {
    start: true,
    jumps: 0,
    partial: "none",
    phase: "before",
    sliders: true,
    commute: false,
  },
  tangent: {
    start: true,
    jumps: 0,
    partial: "tangent",
    phase: "before",
    sliders: true,
    commute: false,
  },
  "hit-1": {
    start: true,
    jumps: 0,
    partial: "hit",
    phase: "before",
    sliders: true,
    commute: false,
  },
  "jump-1": {
    start: true,
    jumps: 1,
    partial: "none",
    phase: "before",
    sliders: true,
    commute: false,
  },
  move: {
    start: true,
    jumps: 1,
    partial: "none",
    phase: "after",
    sliders: false,
    commute: false,
  },
  "tangent-2": {
    start: true,
    jumps: 1,
    partial: "hit",
    phase: "after",
    sliders: false,
    commute: false,
  },
  "jump-2": {
    start: true,
    jumps: 2,
    partial: "none",
    phase: "after",
    sliders: false,
    commute: false,
  },
  "tangent-3": {
    start: true,
    jumps: 2,
    partial: "hit",
    phase: "after",
    sliders: false,
    commute: false,
  },
  "jump-3": {
    start: true,
    jumps: 3,
    partial: "none",
    phase: "after",
    sliders: false,
    commute: false,
  },
  "tangent-4": {
    start: true,
    jumps: 3,
    partial: "hit",
    phase: "after",
    sliders: false,
    commute: false,
  },
  "jump-4": {
    start: true,
    jumps: 4,
    partial: "none",
    phase: "after",
    sliders: false,
    commute: false,
  },
  "tangent-5": {
    start: true,
    jumps: 4,
    partial: "hit",
    phase: "after",
    sliders: false,
    commute: false,
  },
  "jump-5": {
    start: true,
    jumps: 5,
    partial: "none",
    phase: "after",
    sliders: false,
    commute: false,
  },
  commute: {
    start: true,
    jumps: 5,
    partial: "none",
    phase: "after",
    sliders: false,
    commute: true,
  },
};

export const MAX_JUMPS = 5;

export function stateAt(step: number): StepState {
  const i = Math.min(Math.max(Math.trunc(step) || 0, 0), stepIds.length - 1);
  return STATES[stepIds[i] as StepId];
}
