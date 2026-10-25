/**
 * Toy keystream cipher used under the key exchange form.
 * Naive and unsafe on purpose. See specs/05-math.md.
 */

const ALPHABET = "abcdefghijklmnopqrstuvwxyz0123456789";
const BASE = ALPHABET.length;

/** Why a text could not be decrypted. Language-neutral codes; the page maps them to text. */
export type DecryptError = "odd-length" | "invalid-character" | "out-of-range";

export type DecryptResult =
  | { ok: true; text: string }
  | { ok: false; error: DecryptError };

function keyByte(key: bigint, i: number): number {
  return Number((key + BigInt(i)) & 0xffn);
}

export function encrypt(text: string, key: bigint): string {
  const bytes = new TextEncoder().encode(text);
  let out = "";
  bytes.forEach((byte, i) => {
    const x = byte ^ keyByte(key, i);
    out += ALPHABET[Math.floor(x / BASE)] ?? "";
    out += ALPHABET[x % BASE] ?? "";
  });
  return out.replace(/(.{4})/g, "$1 ").trim();
}

export function decrypt(text: string, key: bigint): DecryptResult {
  const clean = text.replace(/\s/g, "").toLowerCase();
  if (clean.length % 2 !== 0) return { ok: false, error: "odd-length" };

  const bytes: number[] = [];
  for (let i = 0; i < clean.length; i += 2) {
    const hi = ALPHABET.indexOf(clean[i] as string);
    const lo = ALPHABET.indexOf(clean[i + 1] as string);
    if (hi < 0 || lo < 0) return { ok: false, error: "invalid-character" };
    const x = hi * BASE + lo;
    if (x > 0xff) return { ok: false, error: "out-of-range" };
    bytes.push(x ^ keyByte(key, i / 2));
  }
  return { ok: true, text: new TextDecoder().decode(new Uint8Array(bytes)) };
}
