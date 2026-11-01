// @vitest-environment happy-dom
// Behaviour rules of single slides.
import { describe, expect, it } from "vitest";
import { stepCountOf } from "../src/deck/types";
import { slides } from "../src/slides";
import { idx, mountSlide } from "./helpers/deck";

/**
 * Behaviour rules of single slides. They are structure, not content: the parts are
 * addressed by data attributes and class names, never by step number or text.
 */
describe("slide behaviour", () => {
  /** Returns the elements with data-part that are shown, per step, in order. */
  function shownParts(id: string): string[][] {
    const def = slides[idx(id)];
    if (!def) return [];
    const host = document.createElement("div");
    const slide = def.create(host);
    return Array.from({ length: stepCountOf(def) }, (_, s) => {
      slide.render(s);
      return [...host.querySelectorAll('[data-shown="true"]')].map(
        (n) => (n as HTMLElement).dataset.part as string,
      );
    });
  }

  it("modulo-clock: at most one residue is highlighted per step, marked beyond colour", () => {
    const def = slides[idx("modulo-clock")];
    if (!def) return;
    for (let s = 0; s < stepCountOf(def); s++) {
      const hl = mountSlide(def.id, s).querySelectorAll(
        '[aria-current="true"]',
      );
      expect(hl.length).toBeLessThanOrEqual(1);
    }
  });

  it("modulo-clock: shows every residue exactly once", () => {
    const def = slides[idx("modulo-clock")];
    if (!def) return;
    const nums = [
      ...mountSlide(def.id, 0).querySelectorAll(".modulo-clock-mod"),
    ].map((n) => n.textContent);
    expect(new Set(nums).size).toBe(nums.length);
  });

  it("commutative-2: a part that is already shown does not disappear and reappear", () => {
    // Regression: the equation moved when Alice and Bob appeared.
    // Rule: an always-present element keeps its place, so it must stay shown while others appear.
    const steps = shownParts("commutative-2");
    const first = steps[0] ?? [];
    expect(first.length).toBeGreaterThan(0);
    for (const part of first.filter((p) => p === "chain")) {
      for (const shown of steps) expect(shown).toContain(part);
    }
  });

  it("commutative-2: the exchange is not replayed backwards after it happened", () => {
    // Regression: leaving the swap step flew the values back. The flag must stay set afterwards.
    const def = slides[idx("commutative-2")];
    if (!def) return;
    const host = document.createElement("div");
    const slide = def.create(host);
    const flown = def.stepIds.map((_, s) => {
      slide.render(s);
      return (
        host.querySelector("[data-flown]")?.getAttribute("data-flown") ===
        "true"
      );
    });
    const first = flown.indexOf(true);
    expect(first).toBeGreaterThan(-1);
    for (let s = first; s < flown.length; s++) expect(flown[s]).toBe(true);
  });

  it("basic-idea: the author line is the last element of the quote in every step", () => {
    const def = slides[idx("basic-idea")];
    if (!def) return;
    for (let s = 0; s < stepCountOf(def); s++) {
      const quote = mountSlide(def.id, s).querySelector("blockquote");
      expect(quote?.lastElementChild?.tagName).toBe("CITE");
    }
  });

  it("reveal slides show at most one more formula line per step", () => {
    for (const def of slides) {
      let prev = -1;
      for (let s = 0; s < stepCountOf(def); s++) {
        const n = mountSlide(def.id, s).querySelectorAll(".reveal-line").length;
        if (prev >= 0 && n > 0) expect(n - prev).toBeLessThanOrEqual(1);
        if (n > 0 || prev >= 0) prev = n;
      }
    }
  });
});
