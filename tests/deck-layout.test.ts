// @vitest-environment happy-dom
// How the stage and the notes panel share the window.
import { beforeEach, describe, expect, it } from "vitest";
import {
  NOTES_SHARE,
  NOTES_SHARE_MAX,
  NOTES_SHARE_MIN,
} from "../src/deck/notes-panel";
import { mountDeck, press } from "./helpers/deck";

let root: HTMLElement;

beforeEach(() => {
  history.replaceState(null, "", "#");
  root = mountDeck();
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
