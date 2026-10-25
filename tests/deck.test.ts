// @vitest-environment happy-dom
import { beforeEach, describe, expect, it } from "vitest";
import { Deck } from "../src/deck/deck";
import { stepCountOf } from "../src/deck/types";
import { slides } from "../src/slides";

function press(key: string) {
  document.dispatchEvent(new KeyboardEvent("keydown", { key }));
}

const idx = (id: string): number => slides.findIndex((d) => d.id === id);
const hashOf = (id: string, step = 0): string => `#${idx(id) + 1}.${step}`;
const lastIndex = slides.length - 1;

/** Presses ArrowRight until the deck shows the given slide at step 0. */
function goTo(id: string) {
  const target = idx(id);
  for (let i = 0; i < 500 && location.hash !== hashOf(id); i++) {
    press("ArrowRight");
    if (i > 499 || target < 0) break;
  }
}

let root: HTMLElement;
let deck: Deck;

beforeEach(() => {
  document.body.innerHTML = '<div id="app"></div>';
  history.replaceState(null, "", "#");
  root = document.getElementById("app") as HTMLElement;
  deck = new Deck(root, slides);
  deck.start();
});

describe("content (C2, C3)", () => {
  it("renders every step of every slide without error", () => {
    for (const def of slides) {
      const host = document.createElement("div");
      const slide = def.create(host);
      for (let s = 0; s < stepCountOf(def); s++) {
        expect(() => slide.render(s)).not.toThrow();
        expect(() => slide.render(s)).not.toThrow(); // idempotent
      }
      slide.dispose();
    }
  });

  it("uses no en or em dashes", () => {
    const text = JSON.stringify(slides.map((s) => [s.title, s.steps]));
    expect(text).not.toMatch(/[\u2013\u2014]/);
  });
});

describe("keyboard", () => {
  it("walks forward and backward through steps", () => {
    expect(root.textContent).toContain('Das "S" in HTTPS');
    press("ArrowRight"); // next slide, step 0
    expect(location.hash).toBe("#2.0");
    press("ArrowLeft");
    expect(location.hash).toBe("#1.0");
    goTo("modulo");
    press("ArrowRight");
    expect(location.hash).toBe(hashOf("modulo", 1));
    press("ArrowLeft");
    expect(location.hash).toBe(hashOf("modulo", 0));
  });

  it("maps clicker keys", () => {
    press("PageDown");
    expect(location.hash).toBe("#2.0");
    press("PageUp");
    expect(location.hash).toBe("#1.0");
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

  it("reveals one more line per step on slide 6", () => {
    goTo("modulo");
    expect(root.querySelectorAll(".reveal-line").length).toBe(0);
    press("ArrowRight");
    expect(root.querySelectorAll(".reveal-line").length).toBe(1);
    press("ArrowRight");
    expect(root.querySelectorAll(".reveal-line").length).toBe(2);
    press("ArrowLeft");
    expect(root.querySelectorAll(".reveal-line").length).toBe(1);
  });
});

describe("hash", () => {
  it("restores a position on start", () => {
    history.replaceState(null, "", hashOf("modulo", 3));
    document.body.innerHTML = '<div id="app"></div>';
    const r = document.getElementById("app") as HTMLElement;
    new Deck(r, slides).start();
    expect(r.querySelectorAll(".reveal-line").length).toBe(3);
  });

  it("falls back to the first slide on a bad hash", () => {
    history.replaceState(null, "", "#nonsense");
    document.body.innerHTML = '<div id="app"></div>';
    const r = document.getElementById("app") as HTMLElement;
    new Deck(r, slides).start();
    expect(r.textContent).toContain('Das "S" in HTTPS');
  });
});

describe("overview (A4)", () => {
  it("lists every slide in order, with title and a thumbnail", () => {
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

  it("shows each thumbnail at its last step", () => {
    press("m");
    const thumb = root.querySelectorAll(".deck-overview-cell .deck-thumb")[
      idx("modulo")
    ] as HTMLElement;
    expect(thumb.querySelectorAll(".reveal-line").length).toBe(5);
  });

  it("jumps on click and closes", () => {
    press("m");
    (
      root.querySelectorAll(".deck-overview-cell")[idx("modulo")] as HTMLElement
    ).click();
    expect(location.hash).toBe(hashOf("modulo"));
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
  it("mode off has no note text in the DOM", () => {
    expect(root.querySelector("[data-notes]")).toBeNull();
    const speak = slides[0]?.steps[0]?.speak.slice(0, 30) as string;
    expect(root.textContent).not.toContain(speak);
  });

  it("mode below shows the speak text of the current step and follows steps", () => {
    press("n");
    const notes = root.querySelector("[data-notes]") as HTMLElement;
    expect(notes.getAttribute("role")).toBe("complementary");
    expect(notes.textContent).toContain("Ich möchte mit euch heute");
    goTo("modulo");
    expect(notes.textContent).toContain("Modulo ist eigentlich nur");
    press("ArrowRight"); // step 1
    expect(notes.textContent).toContain("wenn man versucht 4 durch 3");
    expect(notes.textContent).not.toContain("Modulo ist eigentlich nur");
  });

  it("n cycles back to off and removes the text", () => {
    press("n");
    press("n");
    expect(root.querySelector("[data-notes]")).toBeNull();
  });
});

describe("disposal (A7)", () => {
  it("disposes the old slide when moving on", () => {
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
    document.body.innerHTML = '<div id="app"></div>';
    history.replaceState(null, "", "#");
    const r = document.getElementById("app") as HTMLElement;
    new Deck(r, defs).start();
    press("ArrowRight");
    expect(disposed).toBe(1);
  });
});

describe("text files (C1, C4)", () => {
  it("has a German text for every step id of every slide", () => {
    for (const def of slides) {
      expect(def.steps.length).toBe(def.stepIds.length);
      for (const step of def.steps) {
        expect(step).toBeDefined();
        expect(typeof step.speak).toBe("string");
      }
    }
  });

  it("step ids are unique within a slide", () => {
    for (const def of slides) {
      expect(new Set(def.stepIds).size).toBe(def.stepIds.length);
    }
  });
});

describe("static slides", () => {
  function mount(id: string, step: number): HTMLElement {
    const def = slides[idx(id)];
    if (!def) throw new Error(`no slide ${id}`);
    const host = document.createElement("div");
    def.create(host).render(step);
    return host;
  }
  const last = (id: string) => (slides[idx(id)]?.stepIds.length ?? 1) - 1;

  it("has all seventeen implemented slides in the fixed order", () => {
    expect(slides.map((d) => d.id)).toEqual([
      "title",
      "situation",
      "basic-idea",
      "formula-parts",
      "modulo",
      "modulo-clock",
      "formula-oneway",
      "power",
      "commutative-1",
      "commutative-2",
      "formula-commutative",
      "calculator",
      "selfdo",
      "elliptic-title",
      "thanks",
      "questions",
      "references",
    ]);
  });

  it("situation: bullets appear one by one and the screenshot after the first", () => {
    expect(mount("situation", 0).querySelectorAll("li").length).toBe(1);
    expect(
      mount("situation", 1).querySelector(".situation-plaintext"),
    ).not.toBeNull();
    expect(
      mount("situation", 2).querySelector(".situation-screenshot"),
    ).not.toBeNull();
    expect(
      mount("situation", last("situation")).querySelectorAll("li").length,
    ).toBe(5);
  });

  it("basic-idea: reveals the two properties", () => {
    expect(mount("basic-idea", 0).querySelectorAll("ol li").length).toBe(0);
    expect(mount("basic-idea", 1).querySelectorAll("ol li").length).toBe(1);
    expect(mount("basic-idea", 2).querySelectorAll("ol li").length).toBe(2);
  });

  it("power and commutative-1: one more line per step", () => {
    expect(
      mount("power", last("power")).querySelectorAll(".reveal-line").length,
    ).toBe(3);
    expect(
      mount("commutative-1", last("commutative-1")).querySelectorAll(
        ".reveal-line",
      ).length,
    ).toBe(7);
  });

  it("formula slides show the formula", () => {
    for (const id of [
      "formula-parts",
      "formula-oneway",
      "formula-commutative",
    ]) {
      expect(
        mount(id, 0).querySelector(".formula-display .katex"),
      ).not.toBeNull();
    }
  });

  it("images have alt text", () => {
    for (const id of ["calculator", "selfdo"]) {
      for (const img of mount(id, 0).querySelectorAll("img")) {
        expect(img.getAttribute("alt")).toBeTruthy();
      }
    }
  });

  it("references list all four groups", () => {
    expect(
      mount("references", 0).querySelectorAll(":scope > ul > li").length,
    ).toBe(4);
  });
});

describe("modulo clock (slide 7)", () => {
  function mountClock(step: number): HTMLElement {
    const def = slides[idx("modulo-clock")];
    if (!def) throw new Error("no modulo-clock slide");
    const host = document.createElement("div");
    def.create(host).render(step);
    return host;
  }
  const numbers = (host: HTMLElement) =>
    [...host.querySelectorAll(".modulo-clock-mod")].map((n) => n.textContent);

  it("sits directly after the modulo slide and has 7 states", () => {
    expect(idx("modulo-clock")).toBe(idx("modulo") + 1);
    expect(slides[idx("modulo-clock")]?.stepIds.length).toBe(7);
  });

  it("shows 11 numbers clockwise, starting right of the top gap", () => {
    expect(numbers(mountClock(0))).toEqual([
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "10",
      "0",
      "1",
    ]);
  });

  it("highlights nothing on entry, then 7, 8, 9, 10, 0, 1 (one at a time)", () => {
    expect(mountClock(0).querySelectorAll('[aria-current="true"]').length).toBe(
      0,
    );
    const expected = ["7", "8", "9", "10", "0", "1"];
    expected.forEach((n, i) => {
      const hl = mountClock(i + 1).querySelectorAll('[aria-current="true"]');
      expect(hl.length).toBe(1);
      expect(hl[0]?.textContent).toBe(n);
    });
  });

  it("marks the highlight without relying on colour alone", () => {
    const hl = mountClock(1).querySelector('[aria-current="true"]');
    expect(hl?.getAttribute("aria-current")).toBe("true");
  });

  it("is idempotent and independent of history (A6)", () => {
    const host = document.createElement("div");
    const slide = slides[idx("modulo-clock")]?.create(host);
    slide?.render(6);
    slide?.render(2);
    expect(host.querySelector('[aria-current="true"]')?.textContent).toBe("8");
    slide?.render(2);
    expect(host.querySelectorAll('[aria-current="true"]').length).toBe(1);
  });
});

describe("css class convention", () => {
  /** Prefixes of shared building blocks that several slides use. */
  const SHARED = ["reveal", "formula"];

  function classesOf(root: Element): string[] {
    const out = new Set<string>();
    for (const node of [root, ...root.querySelectorAll("*")]) {
      // KaTeX output is third-party markup and is styled by its own stylesheet.
      if (node.closest(".katex, .katex-display")) continue;
      for (const c of node.classList) out.add(c);
    }
    return [...out];
  }

  it("marks the host with data-slide and prefixes every class (slide id or shared block)", () => {
    for (const def of slides) {
      const host = document.createElement("div");
      const slide = def.create(host);
      for (let s = 0; s < def.stepIds.length; s++) {
        slide.render(s);
        expect(host.dataset.slide).toBe(def.id);
        for (const cls of classesOf(host)) {
          const ok = [def.id, ...SHARED].some(
            (p) => cls === p || cls.startsWith(`${p}-`),
          );
          expect(ok, `class "${cls}" in slide "${def.id}"`).toBe(true);
        }
      }
      slide.dispose();
    }
  });
});

describe("commutative-2 (slide 12)", () => {
  function shownAt(
    step: number,
    host = document.createElement("div"),
  ): string[] {
    const def = slides[idx("commutative-2")];
    if (!def) throw new Error("no commutative-2 slide");
    def.create(host).render(step);
    return [...host.querySelectorAll('[data-shown="true"]')].map(
      (n) => (n as HTMLElement).dataset.part as string,
    );
  }

  it("sits directly after commutative-1 and has 7 states", () => {
    expect(idx("commutative-2")).toBe(idx("commutative-1") + 1);
    expect(slides[idx("commutative-2")]?.stepIds.length).toBe(7);
  });

  it("starts with the single formula and shows the chain at once (no 4*5 intermediate steps)", () => {
    expect(shownAt(0)).toEqual(["chain-start"]);
    expect(shownAt(1)).toEqual(["chain-full"]);
  });

  it("builds up Alice, Bob, then the exchange, then the result", () => {
    expect(shownAt(2)).toEqual(["head-alice", "head-bob", "chain-full"].sort());
    expect(shownAt(3)).toContain("own-alice");
    expect(shownAt(3)).not.toContain("own-bob");
    expect(shownAt(4)).toContain("own-bob");
    expect(shownAt(5)).toEqual(
      expect.arrayContaining(["recv-alice", "recv-bob"]),
    );
    expect(shownAt(6)).toEqual(
      expect.arrayContaining(["final-alice", "final-equals", "final-bob"]),
    );
    expect(shownAt(6)).not.toContain("recv-alice");
  });

  it("marks the flight from step 5 on, so nothing flies back in step 6", () => {
    const flown = (step: number) => {
      const host = document.createElement("div");
      slides[idx("commutative-2")]?.create(host).render(step);
      return host
        .querySelector(".commutative-2-board")
        ?.getAttribute("data-flown");
    };
    expect(flown(4)).toBe("false");
    expect(flown(5)).toBe("true");
    expect(flown(6)).toBe("true");
  });

  it("is independent of history (A6)", () => {
    const host = document.createElement("div");
    const slide = slides[idx("commutative-2")]?.create(host);
    slide?.render(6);
    slide?.render(3);
    const a = [...host.querySelectorAll('[data-shown="true"]')].map(
      (n) => (n as HTMLElement).dataset.part,
    );
    expect(a.sort()).toEqual(shownAt(3).sort());
  });

  it("labels Alice and Bob in text", () => {
    const host = document.createElement("div");
    slides[idx("commutative-2")]?.create(host).render(2);
    expect(host.textContent).toContain("ALICE (4)");
    expect(host.textContent).toContain("BOB (5)");
  });
});
