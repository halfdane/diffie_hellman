import { describe, expect, it } from "vitest";
import {
  DEFAULT_SHOP,
  DEFAULT_STYLE,
  fillVars,
  parseOptions,
} from "../src/deck/options";

describe("parseOptions", () => {
  it("defaults to German and the default shop", () => {
    expect(parseOptions("")).toEqual({
      lang: "de",
      shop: DEFAULT_SHOP,
      style: DEFAULT_STYLE,
    });
  });

  it("reads the shop name and trims it", () => {
    expect(parseOptions("?shop=otto.de").shop).toBe("otto.de");
    expect(parseOptions("?shop=%20Zalando%20").shop).toBe("Zalando");
  });

  it("falls back for an empty or overlong shop name", () => {
    expect(parseOptions("?shop=").shop).toBe(DEFAULT_SHOP);
    expect(
      parseOptions(`?shop=${"x".repeat(100)}`).shop.length,
    ).toBeLessThanOrEqual(24);
  });

  it("falls back to German for an unknown language", () => {
    expect(parseOptions("?lang=xx").lang).toBe("de");
    expect(parseOptions("?lang=de").lang).toBe("de");
  });
});

describe("parseOptions style", () => {
  it("reads a known style", () => {
    expect(parseOptions("?style=southpark").style).toBe("southpark");
    expect(parseOptions("?style=kurzgesagt").style).toBe("kurzgesagt");
  });

  it("falls back to the default for an unknown style", () => {
    expect(parseOptions("?style=xx").style).toBe(DEFAULT_STYLE);
    expect(parseOptions("?style=").style).toBe(DEFAULT_STYLE);
  });
});

describe("fillVars", () => {
  it("replaces known placeholders and leaves the rest alone", () => {
    expect(fillVars("bei {shop} kaufen", { shop: "otto.de" })).toBe(
      "bei otto.de kaufen",
    );
    expect(fillVars("{shop} und {shop}", { shop: "A" })).toBe("A und A");
    expect(fillVars("{other} bleibt", { shop: "A" })).toBe("{other} bleibt");
    expect(fillVars("", { shop: "A" })).toBe("");
  });

  it("treats the value as plain text", () => {
    expect(fillVars("{shop}", { shop: "$& $1" })).toBe("$& $1");
  });
});
