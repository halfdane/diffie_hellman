// @vitest-environment happy-dom
// Notes modes and the notes window. Texts are not pinned: they are read from the slide data.
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { renderText } from "../src/content/render";
import { de } from "../src/deck/de";
import { Deck } from "../src/deck/deck";
import { mountNotesView } from "../src/deck/notes-view";
import { stepCountOf } from "../src/deck/types";
import { slides } from "../src/slides";
import { channelPair } from "./helpers/channel";

const keyOn = (target: EventTarget, key: string) =>
  target.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));

/** First step with a narration of several paragraphs, as (slide, step). */
const multi = (() => {
  for (let s = 0; s < slides.length; s++) {
    const steps = slides[s]?.steps ?? [];
    for (let k = 0; k < steps.length; k++) {
      if ((steps[k]?.speak ?? "").includes("\n\n"))
        return { slide: s, step: k };
    }
  }
  throw new Error("no multi-paragraph narration");
})();

/** The paragraphs as the notes show them (the renderer is tested on its own). */
const paragraphs = (t: string) => renderText(t).map((p) => p.textContent ?? "");

let audience: HTMLElement;
let notesRoot: HTMLElement;
let opened: { closed: boolean; close(): void }[];
let blockPopup: boolean;
let deck: Deck;
let disposeView: (() => void) | null;

function startDeck(search = "") {
  history.replaceState(null, "", `/${search}#1.0`);
  const [a, b] = channelPair();
  document.body.innerHTML = '<div id="app"></div><div id="notes"></div>';
  audience = document.getElementById("app") as HTMLElement;
  notesRoot = document.getElementById("notes") as HTMLElement;
  deck = new Deck(audience, slides, de, {
    channel: a,
    openNotes: () => {
      if (blockPopup) return null;
      const w = {
        closed: false,
        close() {
          w.closed = true;
        },
      };
      opened.push(w);
      // the real notes window would load the page with ?view=notes; here it is mounted directly
      disposeView = mountNotesView(
        notesRoot,
        slides,
        b,
        de,
        () => 0,
        notesRoot,
      );
      return w as unknown as Window;
    },
  });
  deck.start();
  return { a, b };
}

beforeEach(() => {
  opened = [];
  blockPopup = false;
  disposeView = null;
});

afterEach(() => {
  disposeView?.();
  deck.stop();
  delete document.documentElement.dataset.theme;
});

describe("notes in the audience window", () => {
  it("cycles read -> window -> off -> read with n", () => {
    startDeck();
    expect(
      audience.querySelector("[data-notes]")?.getAttribute("data-kind"),
    ).toBe("read");
    keyOn(document, "n");
    expect(opened.length).toBe(1);
    expect(audience.querySelector("[data-notes]")).toBeNull();
    keyOn(document, "n");
    expect(opened[0]?.closed).toBe(true);
    expect(audience.querySelector("[data-notes]")).toBeNull();
    keyOn(document, "n");
    expect(
      audience.querySelector("[data-notes]")?.getAttribute("data-kind"),
    ).toBe("read");
  });

  it("keeps the audience window free of note text while the notes window is open (N1)", () => {
    startDeck();
    keyOn(document, "n");
    const speak = slides[0]?.steps[0]?.speak ?? "";
    expect(audience.textContent).not.toContain(paragraphs(speak)[0] ?? "@@@");
  });

  it("shows paragraphs as paragraphs (line breaks are kept)", () => {
    history.replaceState(null, "", `/#${multi.slide + 1}.${multi.step}`);
    startDeck();
    deck.stop();
    history.replaceState(null, "", `/#${multi.slide + 1}.${multi.step}`);
    deck = new Deck(audience, slides, de, {
      channel: null,
      openNotes: () => null,
    });
    deck.start();
    keyOn(document, "n");
    const speak = slides[multi.slide]?.steps[multi.step]?.speak ?? "";
    const ps = [
      ...audience.querySelectorAll(
        "[data-notes] .note-current .deck-note-speak",
      ),
    ];
    expect(ps.map((p) => p.textContent)).toEqual(paragraphs(speak));
  });

  it("falls back to notes below the slide when the popup is blocked, then turns off (N4)", () => {
    blockPopup = true;
    startDeck();
    keyOn(document, "n");
    const notes = audience.querySelector("[data-notes]");
    expect(notes).not.toBeNull();
    expect(notes?.querySelector(".deck-note-blocked")).not.toBeNull();
    keyOn(document, "n");
    expect(audience.querySelector("[data-notes]")).toBeNull();
  });

  it("starts with notes below when the URL says ?notes=below", () => {
    startDeck("?notes=below");
    expect(audience.querySelector("[data-notes]")).not.toBeNull();
  });

  it("announces the mode to screen readers", () => {
    startDeck();
    const live = audience.querySelector('[aria-live="polite"]');
    expect(live).not.toBeNull();
    const before = live?.textContent;
    keyOn(document, "n");
    expect(live?.textContent).not.toBe(before);
  });
});

describe("notes window", () => {
  function openWindow() {
    const ends = startDeck();
    keyOn(document, "n");
    return ends;
  }

  it("follows the audience window step by step (N3)", () => {
    openWindow();
    const total = slides.reduce((n, d) => n + stepCountOf(d), 0);
    let slide = 0;
    let step = 0;
    for (let i = 0; i < Math.min(total, 40); i++) {
      const speak = slides[slide]?.steps[step]?.speak ?? "";
      const current =
        notesRoot.querySelector(".note-current")?.textContent ?? "";
      for (const p of paragraphs(speak)) expect(current).toContain(p);
      expect(notesRoot.textContent).toContain(slides[slide]?.title ?? "@@@");
      keyOn(document, "ArrowRight");
      step++;
      if (step >= stepCountOf(slides[slide] as (typeof slides)[number])) {
        slide++;
        step = 0;
      }
    }
  });

  it("shows the steps around the current one, the current one marked", () => {
    openWindow();
    const nextSpeak =
      slides[0]?.steps.length === 1
        ? slides[1]?.steps[0]?.speak
        : slides[0]?.steps[1]?.speak;
    const stream = notesRoot.querySelector(".deck-note-stream");
    for (const p of paragraphs(nextSpeak ?? "")) {
      expect(stream?.textContent).toContain(p);
    }
    expect(notesRoot.querySelectorAll(".note-current").length).toBe(1);
    expect(notesRoot.querySelector(".deck-notes-next")).toBeNull();
  });

  it("navigates the audience window with the keys of the notes window", () => {
    openWindow();
    keyOn(notesRoot, "ArrowRight");
    expect(location.hash).toBe("#2.0");
    keyOn(notesRoot, "ArrowLeft");
    expect(location.hash).toBe("#1.0");
    keyOn(notesRoot, "End");
    expect(location.hash).toBe(`#${slides.length}.0`);
  });

  it("passes m, t, n and Escape on to the audience window", () => {
    openWindow();
    keyOn(notesRoot, "m");
    expect(audience.querySelector(".deck-overview")).not.toBeNull();
    keyOn(notesRoot, "Escape");
    expect(audience.querySelector(".deck-overview")).toBeNull();

    delete document.documentElement.dataset.theme;
    keyOn(notesRoot, "t");
    expect(document.documentElement.dataset.theme).toMatch(/^(light|dark)$/);

    keyOn(notesRoot, "n");
    expect(opened[0]?.closed).toBe(true);
    expect(audience.querySelector("[data-notes]")).toBeNull();
  });

  it("switches the audience window to off when the notes window closes", () => {
    openWindow();
    disposeView?.();
    disposeView = null;
    expect(audience.querySelector("[data-notes]")).toBeNull();
    // the next n starts the cycle again with the read text
    keyOn(document, "n");
    expect(audience.querySelector("[data-notes]")).not.toBeNull();
  });

  it("shows slide and step counters and a timer", () => {
    openWindow();
    const head = notesRoot.querySelector(".deck-notes-head")?.textContent ?? "";
    expect(head).toContain(`1/${slides.length}`);
    expect(notesRoot.querySelector(".deck-notes-timer")?.textContent).toMatch(
      /^\d+:\d\d$/,
    );
  });
});
