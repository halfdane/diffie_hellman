/**
 * The toy model of the post-quantum part (learning with errors, see specs/14-pq-model.md).
 * Everything is a small integer: modulo 97 (the prime of slide 8), two unknowns, errors between -5 and +5.
 * The numbers are fixed by hand and checked by tests. Nothing is drawn at random.
 */
import { G, modPow, P } from "./modpow";

export const Q = Number(P);
/** A bit 1 shifts the right-hand side by this much: about half of the modulo number. */
export const HALF = Math.floor(Q / 2);
/** The largest error of one equation. */
export const MAX_ERROR = 5;

export type Bit = 0 | 1;

/** Alice's secret: the two unknowns. */
export const SECRET = { x: 4, y: 7 } as const;

/** `n` as a residue in 0..m-1. Also for negative `n`. */
const wrap = (n: number, m: number): number => ((n % m) + m) % m;

export const mod = (n: number): number => wrap(n, Q);

/** Distance of two residues on the ring 0..96. The ring closes: 96 and 0 are neighbours. */
export function ringDistance(a: number, b: number): number {
  const d = mod(a - b);
  return Math.min(d, Q - d);
}

/** The bit a residue stands for: nearer to 48 than to 0 means 1. A tie goes to 0. */
export const bitOf = (d: number): Bit =>
  ringDistance(d, HALF) < ringDistance(d, 0) ? 1 : 0;

/** cx * x + cy * y = rhs (modulo 97) */
export interface Equation {
  cx: number;
  cy: number;
  rhs: number;
}

export interface PublicRow extends Equation {
  /** The right-hand side without the error: what x and y give exactly. */
  exact: number;
  /** The small error Alice added. Only Alice knows it. */
  error: number;
}

/** Left side of an equation for the unknowns (x, y). */
export const leftSide = (
  eq: Pick<Equation, "cx" | "cy">,
  s: { x: number; y: number } = SECRET,
): number => mod(eq.cx * s.x + eq.cy * s.y);

const ROW_DATA = [
  [31, 58, 3],
  [77, 12, -3],
  [45, 90, 2],
  [8, 63, 4],
] as const;

/** The four equations Alice makes public. */
export const ROWS: readonly PublicRow[] = ROW_DATA.map(([cx, cy, error]) => {
  const exact = leftSide({ cx, cy });
  return { cx, cy, error, exact, rhs: mod(exact + error) };
});

/** Sum of the picked rows, not yet reduced modulo 97. `pick` holds row indexes (0 based). */
export function sumRaw(
  rows: readonly Equation[],
  pick: readonly number[],
): Equation {
  let cx = 0;
  let cy = 0;
  let rhs = 0;
  for (const i of pick) {
    const row = rows[i];
    if (!row) continue;
    cx += row.cx;
    cy += row.cy;
    rhs += row.rhs;
  }
  return { cx, cy, rhs };
}

export const reduce = (eq: Equation): Equation => ({
  cx: mod(eq.cx),
  cy: mod(eq.cy),
  rhs: mod(eq.rhs),
});

/** Bob adds the picked rows into one new equation. */
export const combine = (
  rows: readonly Equation[],
  pick: readonly number[],
): Equation => reduce(sumRaw(rows, pick));

/** The errors of the picked rows add up too. */
export const errorOf = (pick: readonly number[]): number =>
  pick.reduce((sum, i) => sum + (ROWS[i]?.error ?? 0), 0);

/** Bob hides his bit: a 1 shifts the right-hand side by 48. */
export const hide = (eq: Equation, bit: Bit): Equation => ({
  ...eq,
  rhs: mod(eq.rhs + bit * HALF),
});

export interface Reading {
  /** The left side with Alice's unknowns put in. */
  left: number;
  /** Right side minus left side, on the ring. */
  d: number;
  bit: Bit;
}

/** Alice puts her unknowns in and reads the bit off the difference. */
export function read(
  eq: Equation,
  s: { x: number; y: number } = SECRET,
): Reading {
  const left = leftSide(eq, s);
  const d = mod(eq.rhs - left);
  return { left, d, bit: bitOf(d) };
}

/** A typed number as a residue. Anything that is not a whole number gives null. */
export function parseResidue(text: string): number | null {
  const t = text.replace(/\s/g, "");
  return /^\d{1,9}$/.test(t) ? mod(Number(t)) : null;
}

/** What Alice reads from three typed numbers (a received equation), or null if one is not a number. */
export function readTyped(cx: string, cy: string, rhs: string): Reading | null {
  const a = parseResidue(cx);
  const b = parseResidue(cy);
  const c = parseResidue(rhs);
  if (a === null || b === null || c === null) return null;
  return read({ cx: a, cy: b, rhs: c });
}

export interface BobWork {
  /** The picked rows, in the order of the list. */
  rows: readonly PublicRow[];
  /** The column sums before reducing modulo 97. */
  raw: Equation;
  /** The column sums modulo 97. */
  reduced: Equation;
  /** What Bob says to Alice, or null while no bit is chosen. */
  sent: Equation | null;
}

/**
 * Bob's work for the paper activity and the Bob form: add the picked rows, then hide the bit.
 * `pick` holds row indexes (0 based). Unknown and repeated indexes are ignored.
 * Gives null while no row is picked.
 */
export function bobWork(
  pick: readonly number[],
  bit: Bit | null,
): BobWork | null {
  const picked = [...new Set(pick)]
    .filter((i) => Number.isInteger(i) && ROWS[i] !== undefined)
    .sort((x, y) => x - y);
  if (picked.length === 0) return null;
  const raw = sumRaw(ROWS, picked);
  const reduced = reduce(raw);
  return {
    rows: picked.map((i) => ROWS[i] as PublicRow),
    raw,
    reduced,
    sent: bit === null ? null : hide(reduced, bit),
  };
}

export interface Round {
  /** Rows Bob picks (0 based). */
  pick: readonly number[];
  bit: Bit;
}

/** The worked example of the slides: the first of the eight rounds. */
export const FIRST_ROUND: Round = { pick: [0, 2, 3], bit: 1 };

/** Eight rounds, one key bit each. */
export const ROUNDS: readonly Round[] = [
  FIRST_ROUND,
  { pick: [1, 3], bit: 0 },
  { pick: [0, 1, 2], bit: 1 },
  { pick: [0, 3], bit: 1 },
  { pick: [2, 3], bit: 0 },
  { pick: [1, 2], bit: 0 },
  { pick: [0, 1, 3], bit: 1 },
  { pick: [0, 2], bit: 0 },
];

/** What Bob sends in a round. */
export const sentIn = (round: Round): Equation =>
  hide(combine(ROWS, round.pick), round.bit);

export const KEY = ROUNDS.map((r) => r.bit).join("");

/** Pairs (x, y) with cx * x + cy * y = rhs modulo 97. For cy != 0 there are exactly 97. */
export function solutionsMod(eq: Equation): [number, number][] {
  const out: [number, number][] = [];
  for (let x = 0; x < Q; x++)
    for (let y = 0; y < Q; y++)
      if (mod(eq.cx * x + eq.cy * y) === mod(eq.rhs)) out.push([x, y]);
  return out;
}

/** Pairs (x, y) that fit all of the first `k` public rows, each up to the allowed error. */
export function survivors(
  k: number,
  tolerance: number = MAX_ERROR,
): [number, number][] {
  const out: [number, number][] = [];
  for (let x = 0; x < Q; x++) {
    for (let y = 0; y < Q; y++) {
      let ok = true;
      for (let i = 0; i < k && ok; i++) {
        const row = ROWS[i];
        if (!row) continue;
        ok = ringDistance(row.rhs, leftSide(row, { x, y })) <= tolerance;
      }
      if (ok) out.push([x, y]);
    }
  }
  return out;
}

/** The school example without modulo: 2x + y = 15 and x + y = 11 meet in (4, 7). */
export const REAL_EQUATIONS = [
  { cx: 2, cy: 1, rhs: 15 },
  { cx: 1, cy: 1, rhs: 11 },
] as const;
export const REAL_RANGE = 15;

export function solutionsReal(eq: Equation): [number, number][] {
  const out: [number, number][] = [];
  for (let x = 0; x <= REAL_RANGE; x++)
    for (let y = 0; y <= REAL_RANGE; y++)
      if (eq.cx * x + eq.cy * y === eq.rhs) out.push([x, y]);
  return out;
}

/**
 * How many pairs exist for n unknowns: 97^n. Small values are exact, big ones are "about
 * lead * 10^exponent". Returned as parts, so the slide text needs no number formatting.
 */
export function pairCount(n: number): {
  exact: string | null;
  lead: number;
  exponent: number;
} {
  const digits = (BigInt(Q) ** BigInt(n)).toString();
  return {
    exact: digits.length <= 7 ? digits : null,
    lead: Number(digits[0]),
    exponent: digits.length - 1,
  };
}

/** The order of 17 modulo 97: the stripes repeat after this many steps (slide 8 shows it). */
export const STRIPE_ORDER = Q - 1;

const POWERS: number[] = Array.from({ length: STRIPE_ORDER }, (_, k) =>
  Number(modPow(G, BigInt(k), P)),
);

/**
 * The picture of the quantum slide: the cell (x, y) holds 17^x * A^y mod 97, with A = 17^a mod 97.
 * That is 17^(x + a*y), so the value only depends on x + a*y: equal values lie on stripes.
 */
export function stripeValue(x: number, y: number, a: number): number {
  return POWERS[wrap(x + a * y, STRIPE_ORDER)] as number;
}

/** A = 17^a mod 97. */
export const publicOf = (a: number): number =>
  POWERS[wrap(a, STRIPE_ORDER)] as number;

/** Sizes in bytes for the comparison slide (ML-KEM-768 and X25519). */
export const SIZES = {
  mlkemPublic: 1184,
  mlkemCipher: 1088,
  x25519: 32,
} as const;
