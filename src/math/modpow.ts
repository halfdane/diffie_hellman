/** Modular exponentiation by square-and-multiply. Never builds base ** exp. */
export function modPow(base: bigint, exp: bigint, mod: bigint): bigint {
  if (mod <= 0n) throw new RangeError("mod must be positive");
  if (exp < 0n) throw new RangeError("exp must not be negative");
  if (mod === 1n) return 0n;

  let result = 1n;
  let b = ((base % mod) + mod) % mod;
  let e = exp;
  while (e > 0n) {
    if (e & 1n) result = (result * b) % mod;
    b = (b * b) % mod;
    e >>= 1n;
  }
  return result;
}

/** Fixed parameters of the slide 8 "exponential" animation. */
export const G = 17n;
export const P = 97n;
export const LARGE_P = 1867n;

export const plus = (x: bigint): bigint => G + x;
export const plusMod = (x: bigint): bigint => (G + x) % P;
export const times = (x: bigint): bigint => G * x;
export const timesMod = (x: bigint): bigint => (G * x) % P;
export const power = (x: bigint): bigint => G ** x;
export const powerMod = (x: bigint): bigint => modPow(G, x, P);
