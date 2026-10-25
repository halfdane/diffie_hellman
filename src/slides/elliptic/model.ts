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

/** Where point 0 first appears, before `move`. Away from the inflection point near x = 0. */
export const FIRST_X = 0.6;

/** Parameter of point 0 before `move`: x = 0.6 on the upper half, or just right of the root. */
export function defaultParam(c: Curve): number {
  const r = largestRoot(c);
  return Math.sqrt(Math.max(FIRST_X - r, 0.05));
}

export interface Start {
  x: number;
  half: "upper" | "lower";
}

/**
 * The fixed curve and start points used from the step `move` on. Chosen once by a search:
 * - real picture: five bounces stay in view, land far from every earlier point, and wander around;
 * - modulo 97: a, b are integers, the curve is not singular, and five bounces from `mod`
 *   visit six different points far apart.
 */
export const SAFE: {
  curve: Curve;
  start: Start;
  mod: { x: number; y: number };
} = {
  curve: { a: -3, b: 4 },
  start: { x: 2.4, half: "upper" },
  mod: { x: 34, y: 55 },
};

/** Parameter of a start point given as x and half. */
export function startParam(c: Curve, s: Start): number {
  const y = Math.sqrt(Math.max(0, f(c, s.x)));
  return paramOf(c, { x: s.x, y: s.half === "upper" ? y : -y });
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
  "mod-space",
  "mod-commute",
] as const;
export type StepId = (typeof stepIds)[number];

export interface StepState {
  /** Point 0 is visible. */
  start: boolean;
  /** Completed bounces (tangent, hit, jump, numbered landing point). */
  jumps: number;
  /** Parts of the next bounce that are already visible. */
  partial: "none" | "tangent" | "hit";
  /** `before`: the curve follows the sliders. `after`: the fixed curve and start point `SAFE`. */
  phase: "before" | "after";
  sliders: boolean;
  commute: boolean;
  /** `real`: the curve over the real numbers. `mod`: the same curve modulo 97. */
  space: "real" | "mod";
}

type Row = [
  start: boolean,
  jumps: number,
  partial: StepState["partial"],
  phase: StepState["phase"],
  sliders: boolean,
  commute: boolean,
  space: StepState["space"],
];

/** What each step shows. This table is the whole behaviour of the slide. */
// biome-ignore format: one row per step reads best as a table
const ROWS: Record<StepId, Row> = {
  //               start  jumps partial    phase     sliders commute space
  curve:          [false, 0,    "none",    "before", true,   false,  "real"],
  point:          [true,  0,    "none",    "before", true,   false,  "real"],
  tangent:        [true,  0,    "tangent", "before", true,   false,  "real"],
  "hit-1":        [true,  0,    "hit",     "before", true,   false,  "real"],
  "jump-1":       [true,  1,    "none",    "before", true,   false,  "real"],
  move:           [true,  1,    "none",    "after",  false,  false,  "real"],
  "tangent-2":    [true,  1,    "hit",     "after",  false,  false,  "real"],
  "jump-2":       [true,  2,    "none",    "after",  false,  false,  "real"],
  "tangent-3":    [true,  2,    "hit",     "after",  false,  false,  "real"],
  "jump-3":       [true,  3,    "none",    "after",  false,  false,  "real"],
  "tangent-4":    [true,  3,    "hit",     "after",  false,  false,  "real"],
  "jump-4":       [true,  4,    "none",    "after",  false,  false,  "real"],
  "tangent-5":    [true,  4,    "hit",     "after",  false,  false,  "real"],
  "jump-5":       [true,  5,    "none",    "after",  false,  false,  "real"],
  commute:        [true,  5,    "none",    "after",  false,  true,   "real"],
  "mod-space":    [true,  5,    "none",    "after",  false,  false,  "mod"],
  "mod-commute":  [true,  5,    "none",    "after",  false,  true,   "mod"],
};

const toState = ([
  start,
  jumps,
  partial,
  phase,
  sliders,
  commute,
  space,
]: Row): StepState => ({
  start,
  jumps,
  partial,
  phase,
  sliders,
  commute,
  space,
});

export const MAX_JUMPS = 5;

export function stateAt(step: number): StepState {
  const i = Math.min(Math.max(Math.trunc(step) || 0, 0), stepIds.length - 1);
  return toState(ROWS[stepIds[i] as StepId]);
}
