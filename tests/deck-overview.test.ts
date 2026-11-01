// @vitest-environment happy-dom
// The overview of all slides.
import { beforeEach, describe, expect, it } from "vitest";
import { stepCountOf } from "../src/deck/types";
import { slides } from "../src/slides";
import {
  lastIndex,
  mountDeck,
  mountSlide,
  press,
  sameIds,
} from "./helpers/deck";

let root: HTMLElement;

beforeEach(() => {
  history.replaceState(null, "", "#");
  root = mountDeck();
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
