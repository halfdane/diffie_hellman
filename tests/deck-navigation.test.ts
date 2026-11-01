// @vitest-environment happy-dom
// Keys and the URL hash move through the deck.
import { beforeEach, describe, expect, it } from "vitest";
import { stepCountOf } from "../src/deck/types";
import { slides } from "../src/slides";
import { idx, lastIndex, mountDeck, press } from "./helpers/deck";

let root: HTMLElement;

beforeEach(() => {
  history.replaceState(null, "", "#");
  root = mountDeck();
});

describe("keyboard", () => {
  it("steps forward and backward symmetrically", () => {
    const start = location.hash;
    press("ArrowRight");
    const after = location.hash;
    expect(after).not.toBe(start);
    press("ArrowLeft");
    expect(location.hash).toBe(start);
  });

  it("maps clicker keys like arrows", () => {
    press("PageDown");
    const down = location.hash;
    press("PageUp");
    press("ArrowRight");
    expect(location.hash).toBe(down);
  });

  it("goes to the ends with End and Home", () => {
    press("End");
    expect(location.hash).toBe(`#${lastIndex + 1}.0`);
    press("Home");
    expect(location.hash).toBe("#1.0");
  });

  it("ignores unknown keys and out-of-range moves", () => {
    press("q");
    press("ArrowLeft");
    expect(location.hash).toBe("#1.0");
  });

  it("leaves keys to a focused form control (for example a slider)", () => {
    const input = document.createElement("input");
    input.type = "range";
    root.append(input);
    input.dispatchEvent(
      new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }),
    );
    expect(location.hash).toBe("#1.0");
    input.remove();
  });

  it("never throws on a long random walk through the whole deck", () => {
    const keys = [
      "ArrowRight",
      "ArrowLeft",
      "Home",
      "End",
      "PageDown",
      "PageUp",
      "m",
      "n",
    ];
    let seed = 42;
    for (let i = 0; i < 2000; i++) {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      expect(() => press(keys[seed % keys.length] as string)).not.toThrow();
    }
  });
});

describe("hash", () => {
  it("restores any position after a reload", () => {
    for (const def of slides) {
      const last = stepCountOf(def) - 1;
      history.replaceState(null, "", `#${idx(def.id) + 1}.${last}`);
      mountDeck();
      expect(location.hash).toBe(`#${idx(def.id) + 1}.${last}`);
    }
  });

  it("rewrites an out-of-range hash to the position it shows", () => {
    location.hash = "#2.999";
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    const last = (slides[1]?.stepIds.length ?? 1) - 1;
    expect(location.hash).toBe(`#2.${last}`);
    location.hash = "#999.0";
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    expect(location.hash).toBe(`#${slides.length}.0`);
  });

  it("falls back to the first slide on a bad hash", () => {
    history.replaceState(null, "", "#nonsense");
    mountDeck();
    expect(location.hash).toBe("#1.0");
  });
});
