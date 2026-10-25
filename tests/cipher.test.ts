import { describe, expect, it } from "vitest";
import { decrypt, encrypt } from "../src/math/cipher";

describe("toy cipher", () => {
  it("round-trips ASCII, umlauts and emoji (M5)", () => {
    for (const text of ["hello", "Schlüssel äöüß", "key 🔑 ok", "", "a"]) {
      for (const k of [0n, 1n, 255n, 256n, 60811n, 10n ** 40n + 7n]) {
        const r = decrypt(encrypt(text, k), k);
        expect(r).toEqual({ ok: true, text });
      }
    }
  });

  it("groups the output in blocks of four characters", () => {
    const out = encrypt("hello world", 42n);
    for (const block of out.split(" "))
      expect(block.length).toBeLessThanOrEqual(4);
    expect(
      out
        .split(" ")
        .slice(0, -1)
        .every((b) => b.length === 4),
    ).toBe(true);
  });

  it("only the low 8 bits of the key matter", () => {
    expect(encrypt("abc", 5n)).toBe(encrypt("abc", 5n + 256n * 12345n));
  });

  it("matches the legacy calc.html output for a known case", () => {
    // byte 'a' (97) ^ ((0 + 0) & 0xff) = 97 -> 97 = 2*36 + 25 -> alphabet[2] alphabet[25]
    expect(encrypt("a", 0n)).toBe("cz");
  });

  it("ignores whitespace and case when decrypting", () => {
    const k = 77n;
    const enc = encrypt("Hallo", k);
    expect(decrypt(enc.toUpperCase().replace(/ /g, "\n"), k)).toEqual({
      ok: true,
      text: "Hallo",
    });
  });

  it("returns errors for invalid input and never throws (M6)", () => {
    expect(decrypt("a!", 1n)).toEqual({
      ok: false,
      error: "invalid-character",
    });
    expect(decrypt("abc", 1n)).toEqual({ ok: false, error: "odd-length" });
    expect(decrypt("zz", 1n)).toEqual({ ok: false, error: "out-of-range" });
    expect(decrypt("", 1n)).toEqual({ ok: true, text: "" });
  });
});
