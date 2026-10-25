# 05 Maths modules

Status: draft, awaiting author review.
All functions are pure, DOM-free and unit tested. They live in `src/math/`.

## modPow

```ts
function modPow(base: bigint, exp: bigint, mod: bigint): bigint;
```

- Square-and-multiply. Never computes `base ** exp` in full.
- `mod <= 0n` throws `RangeError`.
- `exp < 0n` throws `RangeError`.
- `mod === 1n` returns `0n`.
- `base` may be negative or larger than `mod`. The result is in `0 .. mod-1`.
- Tests: known values (3^4 mod 7, 17^x mod 97 for x in 0..100 against a naive loop), `exp = 0`, `mod = 1`, huge exponents, and the identity `modPow(modPow(g,a,p),b,p) === modPow(modPow(g,b,p),a,p)` for random inputs.

## Slide 8 functions

Names: `plus`, `plusMod`, `times`, `timesMod`, `power`, `powerMod`.

```ts
const g = 17n, p = 97n;
plus(x)     = g + x
plusMod(x)  = (g + x) % p        // fixes the old bug `17 + x % 97`
times(x)    = g * x
timesMod(x) = (g * x) % p
power(x)    = g ** x             // used only for the zoomed-out view, may be huge
powerMod(x) = modPow(g, x, p)    // real residues, no float rounding
```

- All sample points are integers. No fractional x.
- `power(x)` is plotted from `Number(g ** x)` only for small x. Above a cap the plot clips at the view bound.
- `powerMod` is exact for any x.
- The period of `powerMod` divides `p - 1 = 96`. A test asserts `powerMod(x) === powerMod(x + 96)`.
- Open: the old plots drew fractional x too. The new plots draw integer points only.

## Calculator (calc.html successor)

```ts
function publicKey(g: bigint, p: bigint, a: bigint): bigint;   // g^a mod p
function sharedKey(B: bigint, a: bigint, p: bigint): bigint;   // B^a mod p
```

- Input fields hold decimal digit strings, optionally grouped with spaces. Parsing uses `BigInt`. Empty or invalid input gives `null`, not an exception, and the UI shows a neutral state.
- Both partners get the same `sharedKey`. A test checks this for random `g`, `p`, `a`, `b`. The test also uses non-prime `p`, because the workshop dice produce such values.
- The form states in its text that the workshop does not rely on primes.

## Toy cipher (the "naive" scheme under the form)

- The scheme stays a byte-wise keystream cipher, same observable behaviour as `calc.html` today: byte XOR `((K + i) & 0xFF)`, output as base-36 pairs, grouped in blocks of four.
- `K` is a `bigint`. Only the low 8 bits count, so `K` is reduced with `Number(K & 0xFFn)`. No precision loss above 2^53.
- `decrypt(encrypt(m, K), K) === m` for any UTF-8 text and any `K`.
- `decrypt` of invalid input returns a result object with an error code (`odd-length`, `invalid-character`, `out-of-range`), never throws and never reads `indexOf = -1`.
- The UI heading says what the code does (XOR with a key stream) and that the scheme is naive and unsafe.

## Slide 17 (elliptic)

- Curve maths for the JSXGraph slide stays inside JSXGraph. A small pure helper computes the demo start point `x = -1.26` on the curve for the default `a = -3`, `b = 3`.
- If the sliders leave the default values, the glider moves onto the curve at the nearest valid x. It never sits off the curve.

## Acceptance tests

- M1. `modPow` equals a naive loop for all `g < 20`, `x <= 200`, `p in {7, 11, 97}`.
- M2. Shared-key agreement holds for 1000 random cases, prime and non-prime `p`.
- M3. `plusMod(x)` is in `0..96` for all x.
- M4. `powerMod` has period 96.
- M5. Cipher round trip holds for ASCII, umlauts and emoji.
- M6. `decrypt` returns an error for text with characters outside the alphabet.
