// @vitest-environment happy-dom
// Tests check logic and invariants that hold for every slide. They do not pin content:
// texts, step counts and slide order can change without touching this file.
import { beforeEach, describe, expect, it } from "vitest";
import { renderText } from "../src/content/render";
import { de } from "../src/deck/de";
import { Deck } from "../src/deck/deck";
import {
  NOTES_SHARE,
  NOTES_SHARE_MAX,
  NOTES_SHARE_MIN,
} from "../src/deck/notes-panel";
import { stepCountOf } from "../src/deck/types";
import { slides } from "../src/slides";

function press(key: string) {
  document.dispatchEvent(new KeyboardEvent("keydown", { key }));
}

const idx = (id: string): number => slides.findIndex((d) => d.id === id);
const lastIndex = slides.length - 1;

let live: Deck | null = null;

/** Mounts a deck and stops the previous one, so no old deck keeps listening to keys. */
function mountDeck(defs = slides): HTMLElement {
  live?.stop();
  document.body.innerHTML = '<div id="app"></div>';
  const r = document.getElementById("app") as HTMLElement;
  // No notes window in these tests: the popup counts as blocked. See tests/notes.test.ts.
  live = new Deck(r, defs, de, { channel: null, openNotes: () => null });
  live.start();
  return r;
}

/** Element ids differ between slide instances (they must be unique in the document). */
const sameIds = (html: string) =>
  html.replace(/\b(id|for|aria-describedby)="[^"]*"/g, '$1="*"');

/** Renders a slide at a step into a fresh host and returns the host. */
function mountSlide(id: string, step: number): HTMLElement {
  const def = slides[idx(id)];
  if (!def) throw new Error(`no slide ${id}`);
  const host = document.createElement("div");
  def.create(host).render(step);
  return host;
}

let root: HTMLElement;

beforeEach(() => {
  history.replaceState(null, "", "#");
  root = mountDeck();
});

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

describe("overview (A4)", () => {
  it("lists every slide in order, with number, title and a thumbnail", () => {
    press("m");
    const cells = root.querySelectorAll(".deck-overview-cell");
    expect(cells.length).toBe(slides.length);
    slides.forEach((def, i) => {
      expect(cells[i]?.textContent).toContain(def.title);
      expect(cells[i]?.textContent).toContain(String(i + 1));
    });
    expect(
      root.querySelectorAll(".deck-overview-cell .deck-thumb").length,
    ).toBe(slides.length);
  });

  it("draws each thumbnail like the slide at its last step", () => {
    press("m");
    const thumbs = root.querySelectorAll(
      ".deck-overview-cell .deck-thumb-inner",
    );
    slides.forEach((def, i) => {
      expect(sameIds(thumbs[i]?.innerHTML ?? "")).toBe(
        sameIds(mountSlide(def.id, stepCountOf(def) - 1).innerHTML),
      );
    });
  });

  it("keeps thumbnails and the stage behind the overview out of the tab order", () => {
    press("m");
    for (const thumb of root.querySelectorAll(".deck-thumb")) {
      expect(thumb.hasAttribute("inert")).toBe(true);
    }
    expect(root.querySelector(".deck-stage")?.hasAttribute("inert")).toBe(true);
    press("Escape");
    expect(root.querySelector(".deck-stage")?.hasAttribute("inert")).toBe(
      false,
    );
  });

  it("jumps on click and closes", () => {
    press("m");
    const target = Math.min(2, lastIndex);
    (
      root.querySelectorAll(".deck-overview-cell")[target] as HTMLElement
    ).click();
    expect(location.hash).toBe(`#${target + 1}.0`);
    expect(root.querySelector(".deck-overview")).toBeNull();
  });

  it("closes with Escape and toggles with m", () => {
    press("m");
    expect(root.querySelector(".deck-overview")).not.toBeNull();
    press("Escape");
    expect(root.querySelector(".deck-overview")).toBeNull();
    press("m");
    press("m");
    expect(root.querySelector(".deck-overview")).toBeNull();
  });

  it("does not navigate while the overview is open", () => {
    press("m");
    press("ArrowRight");
    expect(location.hash).toBe("#1.0");
  });
});

describe("notes (N1, N2)", () => {
  /** The first narration as the notes would show it (raw texts start with indentation). */
  const firstSpeak = () =>
    slides
      .map((d) => renderText(d.steps[0]?.speak ?? "")[0]?.textContent ?? "")
      .find((t) => t.length > 20) ?? "";

  /** First step that has a `read` text, as (slide, step). */
  const withRead = (() => {
    for (let s = 0; s < slides.length; s++) {
      const steps = slides[s]?.steps ?? [];
      for (let k = 0; k < steps.length; k++) {
        if ((steps[k]?.read ?? "").trim() !== "") return { slide: s, step: k };
      }
    }
    throw new Error("no step with a read text");
  })();

  it("starts with the read text below the slide and none of the narration", () => {
    const panel = root.querySelector("[data-notes]") as HTMLElement;
    expect(panel.dataset.kind).toBe("read");
    expect(panel.getAttribute("role")).toBe("complementary");
    const speak = firstSpeak();
    expect(speak.length).toBeGreaterThan(20);
    expect(root.textContent).not.toContain(speak.slice(0, 30));
  });

  it("mode read shows the read text of the current step", () => {
    history.replaceState(null, "", `#${withRead.slide + 1}.${withRead.step}`);
    root = mountDeck();
    const read = slides[withRead.slide]?.steps[withRead.step]?.read ?? "";
    const panel = root.querySelector("[data-notes]") as HTMLElement;
    for (const p of renderText(read))
      expect(panel.textContent).toContain(p.textContent ?? "@@@");
  });

  it("mode read shows a placeholder for a step without read text", () => {
    const empty = slides.flatMap((d, s) =>
      d.steps.map((t, k) => ({ s, k, empty: (t.read ?? "").trim() === "" })),
    );
    const target = empty.find((e) => e.empty);
    if (!target) return;
    history.replaceState(null, "", `#${target.s + 1}.${target.k}`);
    root = mountDeck();
    const panel = root.querySelector("[data-notes]") as HTMLElement;
    expect(panel.querySelector(".deck-note-empty")).not.toBeNull();
  });

  it("mode off has no note element and no note text in the DOM", () => {
    history.replaceState(null, "", `#${withRead.slide + 1}.${withRead.step}`);
    root = mountDeck();
    press("n"); // popup blocked: below, with a hint
    press("n"); // off
    expect(root.querySelector("[data-notes]")).toBeNull();
    const read = renderText(
      slides[withRead.slide]?.steps[withRead.step]?.read ?? "",
    )[0]?.textContent;
    expect(root.textContent).not.toContain(read ?? "@@@");
    expect(root.textContent).not.toContain(firstSpeak().slice(0, 30));
  });

  it("mode below shows the current step's narration and follows steps", () => {
    press("n");
    const notes = root.querySelector("[data-notes]") as HTMLElement;
    expect(notes.dataset.kind).toBe("stream");
    expect(notes.getAttribute("role")).toBe("complementary");
    // walk the whole deck and compare the notes with the step the deck is on
    const total = slides.reduce((n, d) => n + stepCountOf(d), 0);
    let slide = 0;
    let step = 0;
    for (let i = 0; i < total; i++) {
      const speak = slides[slide]?.steps[step]?.speak ?? "";
      for (const p of renderText(speak)) {
        expect(notes.textContent ?? "").toContain(p.textContent ?? "");
      }
      press("ArrowRight");
      step++;
      if (step >= stepCountOf(slides[slide] as (typeof slides)[number])) {
        slide++;
        step = 0;
      }
    }
  });

  it("n cycles read, below (popup blocked), off, read", () => {
    const kind = () =>
      (root.querySelector("[data-notes]") as HTMLElement | null)?.dataset.kind;
    expect(kind()).toBe("read");
    press("n");
    expect(kind()).toBe("stream");
    expect(root.querySelector(".deck-note-blocked")).not.toBeNull();
    press("n");
    expect(kind()).toBeUndefined();
    press("n");
    expect(kind()).toBe("read");
  });
});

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

describe("layout", () => {
  const scaleOf = (el: Element | null) =>
    Number(
      /scale\(([\d.]+)\)/.exec(
        (el as HTMLElement | null)?.style.transform ?? "",
      )?.[1] ?? "NaN",
    );

  it("makes room for the notes below the slide instead of covering it", () => {
    const stage = root.querySelector(".deck-stage");
    const notes = root.querySelector("[data-notes]") as HTMLElement;
    const withNotes = scaleOf(stage);
    expect(720 * withNotes).toBeLessThanOrEqual(
      window.innerHeight * (1 - NOTES_SHARE) + 1,
    );
    expect(notes.style.height).not.toBe("");
    press("n"); // below, popup blocked
    press("n"); // off
    const without = scaleOf(stage);
    expect(withNotes).toBeLessThan(without);
    press("n"); // read
    expect(scaleOf(stage)).toBe(withNotes);
  });

  describe("panel handle", () => {
    const grip = () => root.querySelector(".deck-notes-grip") as HTMLElement;
    const heightShare = () =>
      Number.parseInt(
        (root.querySelector("[data-notes]") as HTMLElement).style.height,
        10,
      ) / window.innerHeight;
    const dragTo = (share: number) => {
      const y = window.innerHeight * (1 - share);
      grip().dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }));
      grip().dispatchEvent(
        new MouseEvent("pointermove", { bubbles: true, clientY: y }),
      );
      grip().dispatchEvent(new MouseEvent("pointerup", { bubbles: true }));
    };

    it("changes the height of the panel by dragging, and the stage follows", () => {
      const stage = root.querySelector(".deck-stage");
      const before = scaleOf(stage);
      dragTo(0.45);
      expect(heightShare()).toBeCloseTo(0.45, 2);
      expect(scaleOf(stage)).toBeLessThan(before);
    });

    it("keeps the height between the limits", () => {
      dragTo(0.95);
      expect(heightShare()).toBeCloseTo(NOTES_SHARE_MAX, 2);
      dragTo(0.01);
      expect(heightShare()).toBeCloseTo(NOTES_SHARE_MIN, 2);
    });

    it("resets the height with a double click and keeps it between modes", () => {
      dragTo(0.5);
      press("n");
      press("n");
      press("n");
      expect(heightShare()).toBeCloseTo(0.5, 2);
      grip().dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
      expect(heightShare()).toBeCloseTo(NOTES_SHARE, 2);
    });

    it("resizes with the arrow keys on the focused handle instead of navigating", () => {
      const hash = location.hash;
      grip().dispatchEvent(
        new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true }),
      );
      expect(heightShare()).toBeGreaterThan(NOTES_SHARE);
      grip().dispatchEvent(
        new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }),
      );
      expect(heightShare()).toBeCloseTo(NOTES_SHARE, 2);
      expect(location.hash).toBe(hash);
    });
  });

  it("scales overview thumbnails to the width of their cell", () => {
    press("m");
    const thumb = root.querySelector(".deck-thumb") as HTMLElement;
    Object.defineProperty(thumb, "clientWidth", {
      value: 320,
      configurable: true,
    });
    window.dispatchEvent(new Event("resize"));
    const inner = thumb.querySelector(".deck-thumb-inner");
    expect(scaleOf(inner)).toBeCloseTo(320 / 1280, 5);
  });
});
