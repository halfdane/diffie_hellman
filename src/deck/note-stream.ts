import { renderText } from "../content/render";
import type { Position } from "./navigation";
import type { SlideDef } from "./types";

/** Steps shown before and after the current step. See specs/12-notes-stream.md. */
export const RADIUS = 3;

/** Opacity by distance from the current step. The last value serves every larger distance. */
const OPACITY = [1, 0.85, 0.6, 0.4] as const;

const WORDS = { noText: "(kein Text)" } as const;

export interface FlatStep {
  /** Index into the slide list. */
  slide: number;
  /** Index into the steps of that slide. */
  step: number;
  speak: string;
}

export interface StreamItem extends FlatStep {
  /** Index into the flat list of the whole deck. */
  index: number;
  /** Distance from the current step: negative before, 0 for the current step, positive after. */
  offset: number;
}

/** Every step of the deck in presentation order. */
export function flattenSteps(defs: readonly SlideDef[]): FlatStep[] {
  return defs.flatMap((def, slide) =>
    def.steps.map((text, step) => ({ slide, step, speak: text.speak })),
  );
}

/** Position of a (slide, step) pair in the flat list. */
export function flatIndex(counts: readonly number[], pos: Position): number {
  let index = pos.step;
  for (let s = 0; s < pos.slide; s++) index += counts[s] ?? 0;
  return index;
}

/**
 * The steps around `current`, `radius` before and after, cut at both ends of the deck.
 * The radius counts steps. Steps without text are left out, except the current one.
 */
export function contextWindow(
  flat: readonly FlatStep[],
  current: number,
  radius: number,
): StreamItem[] {
  const items: StreamItem[] = [];
  const from = Math.max(0, current - radius);
  const to = Math.min(flat.length - 1, current + radius);
  for (let index = from; index <= to; index++) {
    const step = flat[index];
    if (!step) continue;
    if (index !== current && step.speak.trim() === "") continue;
    items.push({ ...step, index, offset: index - current });
  }
  return items;
}

const opacityAt = (offset: number): number =>
  OPACITY[Math.min(Math.abs(offset), OPACITY.length - 1)] ?? 0;

export interface NoteStream {
  /** Scroll container. Put it into the page once and keep it there: moving it resets the scroll. */
  element: HTMLElement;
  /** Marks `current` and fades the steps around it, then scrolls it to the middle. */
  update(current: number): void;
  /** Centers the current step again, without animation. Call it after a size change. */
  recenter(): void;
}

const prefersReducedMotion = (): boolean =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

/**
 * The narration of the whole deck as one list. Every step keeps its element for good, so a move
 * to the next step only changes classes and opacity, and the scroll position glides.
 */
export function createNoteStream(
  flat: readonly FlatStep[],
  radius: number = RADIUS,
): NoteStream {
  const element = document.createElement("div");
  element.className = "deck-note-stream";

  const items = flat.map((step) => {
    const item = document.createElement("div");
    item.className = "deck-note-stream-item";
    if (step.speak.trim() === "") {
      const p = document.createElement("p");
      p.className = "deck-note-empty";
      p.textContent = WORDS.noText;
      item.append(p);
    } else {
      item.append(...renderText(step.speak, "deck-note-speak"));
    }
    return item;
  });

  // A line before the first step of every slide but the first. It is an element of its own, so it
  // stays when that first step is hidden because it has no text.
  const dividers: { index: number; element: HTMLElement }[] = [];
  const children: HTMLElement[] = [];
  items.forEach((item, index) => {
    const before = flat[index - 1];
    if (before && before.slide !== flat[index]?.slide) {
      const line = document.createElement("div");
      line.className = "deck-note-stream-divider";
      line.setAttribute("aria-hidden", "true");
      dividers.push({ index, element: line });
      children.push(line);
    }
    children.push(item);
  });
  element.append(...children);

  let last: number | null = null;
  let centered: HTMLElement | null = null;

  function centerOn(item: HTMLElement, behavior: ScrollBehavior): void {
    const box = element.getBoundingClientRect();
    const rect = item.getBoundingClientRect();
    const itemTop = rect.top - box.top + element.scrollTop;
    // A step taller than the box starts at the top, so its first line stays readable.
    const top =
      rect.height >= element.clientHeight
        ? itemTop
        : itemTop - (element.clientHeight - rect.height) / 2;
    element.scrollTo?.({ top: Math.max(0, top), behavior });
  }

  return {
    element,
    update(current) {
      const offsets = new Map(
        contextWindow(flat, current, radius).map((s) => [s.index, s.offset]),
      );
      items.forEach((item, i) => {
        const offset = offsets.get(i);
        if (offset === undefined) {
          item.hidden = (flat[i]?.speak ?? "").trim() === "";
          item.style.opacity = "0";
          item.setAttribute("aria-hidden", "true");
          item.classList.remove("note-current");
          return;
        }
        item.hidden = false;
        item.style.opacity = String(opacityAt(offset));
        item.removeAttribute("aria-hidden");
        item.classList.toggle("note-current", offset === 0);
      });
      const target = items[current];
      // The line between two slides is as close as the nearer of its two steps.
      for (const divider of dividers) {
        const distance = Math.min(
          Math.abs(current - (divider.index - 1)),
          Math.abs(current - divider.index),
        );
        divider.element.style.opacity =
          distance > radius ? "0" : String(opacityAt(distance));
      }
      if (!target) return;
      // Only neighbours glide. After a jump the old and new context are unrelated: cut.
      const near = last !== null && Math.abs(current - last) <= radius;
      centerOn(target, near && !prefersReducedMotion() ? "smooth" : "auto");
      centered = target;
      last = current;
    },
    recenter() {
      if (centered) centerOn(centered, "auto");
    },
  };
}
