/**
 * The curve y^2 = x^3 + ax + b modulo the prime of slide 8. Pure, small numbers only.
 * Points are pairs of residues 0..p-1.
 */
import { P } from "../../math/modpow";

export const P_MOD = Number(P);

export interface ModCurve {
  a: number;
  b: number;
}

export interface ModPt {
  x: number;
  y: number;
}

const mod = (n: number): number => ((n % P_MOD) + P_MOD) % P_MOD;

/** Inverse modulo p by Fermat. p is prime, n must not be 0. */
function inverse(n: number): number {
  let r = 1;
  let b = mod(n);
  let e = P_MOD - 2;
  while (e > 0) {
    if (e & 1) r = (r * b) % P_MOD;
    b = (b * b) % P_MOD;
    e >>= 1;
  }
  return r;
}

export const onModCurve = (c: ModCurve, p: ModPt): boolean =>
  mod(p.y * p.y) === mod(p.x * p.x * p.x + c.a * p.x + c.b);

/** All points of the curve modulo p (without the point at infinity). */
export function modPoints(c: ModCurve): ModPt[] {
  const squares = new Map<number, number[]>();
  for (let y = 0; y < P_MOD; y++) {
    const s = (y * y) % P_MOD;
    squares.set(s, [...(squares.get(s) ?? []), y]);
  }
  const out: ModPt[] = [];
  for (let x = 0; x < P_MOD; x++) {
    for (const y of squares.get(mod(x * x * x + c.a * x + c.b)) ?? [])
      out.push({ x, y });
  }
  return out;
}

export interface ModJump {
  from: ModPt;
  /** The third point on the tangent. */
  hit: ModPt;
  /** The hit mirrored: same x, y -> p - y. */
  land: ModPt;
}

/** One bounce modulo p. Null where it is not defined (y = 0, or bad input). */
export function modDouble(c: ModCurve, p: ModPt): ModJump | null {
  if (!Number.isInteger(p.x) || !Number.isInteger(p.y) || mod(p.y) === 0)
    return null;
  const slope = mod((3 * p.x * p.x + c.a) * inverse(2 * p.y));
  const x = mod(slope * slope - 2 * p.x);
  const y = mod(slope * (p.x - x) - p.y);
  return { from: p, hit: { x, y: mod(-y) }, land: { x, y } };
}

/** Up to n bounces modulo p. Stops early where a bounce is not defined. */
export function modChain(c: ModCurve, start: ModPt, n: number): ModJump[] {
  const out: ModJump[] = [];
  let p = start;
  for (let i = 0; i < n; i++) {
    const j = modDouble(c, p);
    if (!j) break;
    out.push(j);
    p = j.land;
  }
  return out;
}
