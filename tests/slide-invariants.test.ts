// @vitest-environment happy-dom
// Invariants that hold for every slide. They do not pin content:
// texts, step counts and slide order can change without touching this file.
import { describe, expect, it } from "vitest";
import { stepCountOf } from "../src/deck/types";
import { slides } from "../src/slides";
import { mountDeck, mountSlide, press, sameIds } from "./helpers/deck";

describe("every slide (invariants)", () => {
  it("renders every step without error, repeatedly", () => {
    for (const def of slides) {
      const slide = def.create(document.createElement("div"));
      for (let s = 0; s < stepCountOf(def); s++) {
        expect(() => slide.render(s)).not.toThrow();
        expect(() => slide.render(s)).not.toThrow();
      }
      slide.dispose();
    }
  });

  it("shows the same DOM for a step whether reached fresh or by jumping around (A6)", () => {
    for (const def of slides) {
      const n = stepCountOf(def);
      const fresh = (s: number) => {
        const h = document.createElement("div");
        def.create(h).render(s);
        return h.innerHTML;
      };
      const host = document.createElement("div");
      const slide = def.create(host);
      const order = [n - 1, 0, Math.floor(n / 2), n - 1, 0];
      for (const s of order) {
        slide.render(s);
        expect(sameIds(host.innerHTML), `${def.id} step ${s}`).toBe(
          sameIds(fresh(s)),
        );
      }
    }
  });

  it("has unique ids, unique step ids and a text for every step", () => {
    expect(new Set(slides.map((d) => d.id)).size).toBe(slides.length);
    for (const def of slides) {
      expect(new Set(def.stepIds).size).toBe(def.stepIds.length);
      expect(def.steps.length).toBe(def.stepIds.length);
      for (const step of def.steps) expect(typeof step.speak).toBe("string");
    }
  });

  it("uses no en or em dashes in any text", () => {
    const text = JSON.stringify(slides.map((s) => [s.title, s.steps]));
    expect(text).not.toMatch(/[\u2013\u2014]/);
  });

  it("shows no raw formula markup or TeX on any slide", () => {
    for (const def of slides) {
      for (let s = 0; s < stepCountOf(def); s++) {
        const host = mountSlide(def.id, s);
        // The embedded calculator labels are plain text on purpose ("A = g^a mod p").
        for (const form of host.querySelectorAll(".calc")) form.remove();
        const text = host.textContent ?? "";
        expect(text, `${def.id} step ${s}`).not.toMatch(/[\\^{}]|\[[ab]:/);
      }
    }
  });

  it("gives every image alt text", () => {
    for (const def of slides) {
      for (let s = 0; s < stepCountOf(def); s++) {
        for (const img of mountSlide(def.id, s).querySelectorAll("img")) {
          expect(img.getAttribute("alt"), `${def.id} step ${s}`).toBeTruthy();
        }
        for (const svg of mountSlide(def.id, s).querySelectorAll(
          'svg[role="img"]',
        )) {
          expect(
            svg.getAttribute("aria-label"),
            `${def.id} step ${s}`,
          ).toBeTruthy();
        }
      }
    }
  });

  it("marks the host with data-slide and prefixes every class (slide id or shared block)", () => {
    const shared = [
      "reveal",
      "formula",
      "heading",
      "calc",
      // shared blocks of the post-quantum part (src/slides/pq-*.ts and pq-blocks.css)
      "pq-part",
      "pq-root",
      "pq-eq",
      "pq-num",
      "pq-swap",
      "pq-sym",
      "pq-box",
      "pq-captions",
      "pq-tag",
      "pq-chip",
      "pq-ring",
      "pq-compare",
    ];
    for (const def of slides) {
      const host = document.createElement("div");
      const slide = def.create(host);
      for (let s = 0; s < stepCountOf(def); s++) {
        slide.render(s);
        expect(host.dataset.slide).toBe(def.id);
        for (const node of host.querySelectorAll("*")) {
          for (const cls of node.classList) {
            const ok = [def.id, ...shared].some(
              (p) => cls === p || cls.startsWith(`${p}-`),
            );
            expect(ok, `class "${cls}" in slide "${def.id}"`).toBe(true);
          }
        }
      }
      slide.dispose();
    }
  });

  it("puts every tag on a pq-box, so each tag has its frame (the same border everywhere)", () => {
    for (const def of slides) {
      const host = document.createElement("div");
      const slide = def.create(host);
      for (let s = 0; s < stepCountOf(def); s++) {
        slide.render(s);
        for (const tag of host.querySelectorAll(".pq-tag")) {
          const parent = tag.parentElement;
          expect(
            parent?.classList.contains("pq-box"),
            `tag in slide "${def.id}" step ${s}`,
          ).toBe(true);
          expect(parent?.dataset.kind).toMatch(/^(public|secret)$/);
        }
      }
      slide.dispose();
    }
  });

  it("disposes the old slide when moving on (A7)", () => {
    let disposed = 0;
    const defs = slides.map((d) => ({
      ...d,
      create: (h: HTMLElement) => {
        const s = d.create(h);
        return {
          render: (step: number) => s.render(step),
          dispose: () => {
            disposed++;
            s.dispose();
          },
        };
      },
    }));
    mountDeck(defs);
    for (let i = 0; i < defs.reduce((n, d) => n + stepCountOf(d), 0); i++)
      press("ArrowRight");
    expect(disposed).toBe(defs.length - 1);
  });
});
