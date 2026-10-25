import { modPow } from "./modpow";

export interface KeyInputs {
  g: string;
  p: string;
  a: string;
  B: string;
}

export interface KeyOutputs {
  A: string;
  K: string;
}

/**
 * Parses a non-negative decimal number. Spaces between digits are allowed (grouping, as in
 * "12 345"). Returns null for anything else.
 */
export function parseNumber(s: string): bigint | null {
  const t = s.replace(/\s/g, "");
  return /^\d+$/.test(t) ? BigInt(t) : null;
}

/** Computes A = g^a mod p and K = B^a mod p. Missing or invalid input gives "". */
export function computeKeys(input: KeyInputs): KeyOutputs {
  const g = parseNumber(input.g);
  const p = parseNumber(input.p);
  const a = parseNumber(input.a);
  const B = parseNumber(input.B);
  if (p === null || p === 0n || a === null) return { A: "", K: "" };
  return {
    A: g === null ? "" : modPow(g, a, p).toString(),
    K: B === null ? "" : modPow(B, a, p).toString(),
  };
}
