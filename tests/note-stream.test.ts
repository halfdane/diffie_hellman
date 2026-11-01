// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";
import {
  contextWindow,
  createNoteStream,
  type FlatStep,
  flatIndex,
  flattenSteps,
} from "../src/deck/note-stream";
import { stepCountOf } from "../src/deck/types";
import { slides } from "../src/slides";

const flat = (...speaks: string[]): FlatStep[] =>
  speaks.map((speak, i) => ({ slide: 0, step: i, speak }));

describe("flattenSteps and flatIndex", () => {
  it("gives one entry per step in deck order", () => {
    const all = flattenSteps(slides);
    expect(all.length).toBe(slides.reduce((n, d) => n + stepCountOf(d), 0));
    expect(all[0]).toMatchObject({ slide: 0, step: 0 });
    expect(all.at(-1)).toMatchObject({ slide: slides.length - 1 });
  });

  it("finds the flat index of every position", () => {
    const counts = slides.map(stepCountOf);
    const all = flattenSteps(slides);
    slides.forEach((def, slide) => {
      for (let step = 0; step < stepCountOf(def); step++) {
        const entry = all[flatIndex(counts, { slide, step })];
        expect(entry).toMatchObject({ slide, step });
      }
    });
  });
});

describe("contextWindow", () => {
  const ten = flat("a", "b", "c", "d", "e", "f", "g", "h", "i", "j");

  it("takes radius steps on each side", () => {
    const w = contextWindow(ten, 5, 3);
    expect(w.map((s) => s.speak)).toEqual(["c", "d", "e", "f", "g", "h", "i"]);
    expect(w.map((s) => s.offset)).toEqual([-3, -2, -1, 0, 1, 2, 3]);
    expect(w.map((s) => s.index)).toEqual([2, 3, 4, 5, 6, 7, 8]);
  });

  it("is cut at the start and at the end of the deck", () => {
    expect(contextWindow(ten, 0, 3).map((s) => s.speak)).toEqual([
      "a",
      "b",
      "c",
      "d",
    ]);
    expect(contextWindow(ten, 9, 3).map((s) => s.speak)).toEqual([
      "g",
      "h",
      "i",
      "j",
    ]);
  });

  it("leaves out steps without text but keeps an empty current step", () => {
    const steps = flat("a", "", "c", " ", "e");
    expect(contextWindow(steps, 2, 3).map((s) => s.speak)).toEqual([
      "a",
      "c",
      "e",
    ]);
    expect(contextWindow(steps, 1, 3).map((s) => s.index)).toEqual([
      0, 1, 2, 4,
    ]);
  });

  it("counts the radius in steps, not in shown rows", () => {
    const steps = flat("a", "", "", "", "e");
    expect(contextWindow(steps, 0, 3).map((s) => s.speak)).toEqual(["a"]);
  });
});

describe("createNoteStream", () => {
  const steps = flat("a", "b", "", "d", "e", "f", "g", "h", "i", "j");

  it("marks the current step and fades the others with distance", () => {
    const stream = createNoteStream(steps, "(none)");
    stream.update(4);
    const items = [...stream.element.children] as HTMLElement[];
    expect(items.filter((i) => i.classList.contains("note-current"))).toEqual([
      items[4],
    ]);
    expect(items[4]?.style.opacity).toBe("1");
    const fading = [1, 2, 3].map((d) => Number(items[4 + d]?.style.opacity));
    expect(fading[0]).toBeGreaterThan(fading[1] ?? 1);
    expect(fading[1]).toBeGreaterThan(fading[2] ?? 1);
    expect(items[9]?.style.opacity).toBe("0");
    expect(items[9]?.getAttribute("aria-hidden")).toBe("true");
  });

  it("keeps the elements when the step changes, so the scroll can glide", () => {
    const stream = createNoteStream(steps, "(none)");
    stream.update(3);
    const before = [...stream.element.children];
    stream.update(4);
    expect([...stream.element.children]).toEqual(before);
  });

  it("shows a placeholder only while an empty step is current", () => {
    const stream = createNoteStream(steps, "(none)");
    const empty = stream.element.children[2] as HTMLElement;
    stream.update(0);
    expect(empty.hidden).toBe(true);
    stream.update(2);
    expect(empty.hidden).toBe(false);
    expect(empty.classList.contains("note-current")).toBe(true);
    expect(empty.textContent).not.toBe("");
  });

  it("renders the text of a step as paragraphs", () => {
    const stream = createNoteStream(flat("eins\n\nzwei"), "(none)");
    stream.update(0);
    expect(stream.element.querySelectorAll("p.deck-note-speak").length).toBe(2);
  });

  describe("lines between slides", () => {
    const onSlides = (...speaks: [number, string][]): FlatStep[] =>
      speaks.map(([slide, speak], step) => ({ slide, step, speak }));
    const lines = (stream: ReturnType<typeof createNoteStream>) => [
      ...stream.element.querySelectorAll<HTMLElement>(
        ".deck-note-stream-divider",
      ),
    ];

    it("puts one line before the first step of every slide but the first", () => {
      const stream = createNoteStream(
        onSlides([0, "a"], [0, "b"], [1, "c"], [2, "d"], [2, "e"]),
        "(none)",
      );
      const kinds = [...stream.element.children].map((c) =>
        c.classList.contains("deck-note-stream-divider") ? "line" : "step",
      );
      expect(kinds).toEqual([
        "step",
        "step",
        "line",
        "step",
        "line",
        "step",
        "step",
      ]);
    });

    it("keeps the line when the first step of the slide has no text", () => {
      const stream = createNoteStream(
        onSlides([0, "a"], [1, ""], [1, "c"]),
        "(none)",
      );
      expect(lines(stream).length).toBe(1);
    });

    it("fades the line with the distance of the nearer step", () => {
      const stream = createNoteStream(
        onSlides([0, "a"], [0, "b"], [0, "c"], [0, "d"], [0, "e"], [1, "f"]),
        "(none)",
        2,
      );
      const [line] = lines(stream);
      stream.update(4);
      expect(line?.style.opacity).toBe("1");
      stream.update(3);
      expect(Number(line?.style.opacity)).toBeGreaterThan(0.5);
      stream.update(1);
      expect(line?.style.opacity).toBe("0");
    });
  });
});
