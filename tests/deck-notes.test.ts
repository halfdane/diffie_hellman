// @vitest-environment happy-dom
// The notes below the slide: read text, narration and the modes. The notes window is in notes.test.ts.
import { beforeEach, describe, expect, it } from "vitest";
import { renderText } from "../src/content/render";
import { stepCountOf } from "../src/deck/types";
import { slides } from "../src/slides";
import { mountDeck, press } from "./helpers/deck";

let root: HTMLElement;

beforeEach(() => {
  history.replaceState(null, "", "#");
  root = mountDeck();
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
