import { G, modPow, P } from "../../math/modpow";

/** The six functions of the slide. All use g = 17 and p = 97 (see src/math/modpow.ts). */
export type FnId =
  | "plus"
  | "plusMod"
  | "times"
  | "timesMod"
  | "power"
  | "powerMod";

export interface View {
  maxX: number;
  maxY: number;
}

export interface PlotState {
  fn: FnId;
  view: View;
  /** x position of the probe lines, or null when they are hidden. */
  highlight: number | null;
}

export const easeInOut = (t: number): number => {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
};

/** Progress from elapsed time. Frame rate independent. */
export function progressAt(elapsedMs: number, durationMs: number): number {
  if (durationMs <= 0) return 1;
  return Math.min(1, Math.max(0, elapsedMs / durationMs));
}

const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
const logLerp = (a: number, b: number, t: number): number =>
  Math.exp(lerp(Math.log(a), Math.log(b), t));

/** The state between two states. The function and the probe appearance switch to the target at once. */
export function lerpState(a: PlotState, b: PlotState, t: number): PlotState {
  if (t <= 0)
    return {
      ...a,
      fn: b.fn,
      highlight: b.highlight === null ? null : (a.highlight ?? b.highlight),
    };
  if (t >= 1) return b;
  return {
    fn: b.fn,
    view: {
      maxX: logLerp(a.view.maxX, b.view.maxX, t),
      maxY: logLerp(a.view.maxY, b.view.maxY, t),
    },
    highlight:
      a.highlight !== null && b.highlight !== null
        ? lerp(a.highlight, b.highlight, t)
        : b.highlight,
  };
}

const g = Number(G);

/** Value of a function at x. Modular functions are only defined on integers, so x is rounded. */
export function valueAt(fn: FnId, x: number): number {
  if (fn === "power") return g ** x;
  const n = BigInt(Math.max(0, Math.round(x)));
  switch (fn) {
    case "plus":
      return Number(G + n);
    case "plusMod":
      return Number((G + n) % P);
    case "times":
      return Number(G * n);
    case "timesMod":
      return Number((G * n) % P);
    case "powerMod":
      return Number(modPow(G, n, P));
  }
}

export interface Point {
  x: number;
  y: number;
}

/** Plain powers look like a curve when only a few x values are in view. Everything else is integer dots. */
const DENSE_BELOW_X = 50;
const DENSE_POINTS = 400;

export function samplePoints(fn: FnId, view: View): Point[] {
  const out: Point[] = [];
  if (fn === "power" && view.maxX <= DENSE_BELOW_X) {
    for (let i = 0; i <= DENSE_POINTS; i++) {
      const x = (i * view.maxX) / DENSE_POINTS;
      out.push({ x, y: valueAt(fn, x) });
    }
    return out;
  }
  for (let x = 0; x <= Math.floor(view.maxX); x++) {
    out.push({ x, y: valueAt(fn, x) });
  }
  return out;
}

/** Canvas pixel for a data point. The y axis points up. */
export function project(
  view: View,
  size: number,
  x: number,
  y: number,
): { px: number; py: number } {
  return { px: (x / view.maxX) * size, py: size - (y / view.maxY) * size };
}
