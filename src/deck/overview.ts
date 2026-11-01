import { STAGE } from "./stage";
import { type Slide, type SlideDef, stepCountOf } from "./types";

const OVERVIEW_LABEL = "Übersicht";

export interface Overview {
  /** Scales the thumbnails to the width of their cell. Call after a resize. */
  scaleThumbs(): void;
  /** Removes the overview, disposes the thumbnails and gives the stage its focus back. */
  close(): void;
}

/**
 * The overview of all slides: every slide drawn small in its last step. A click on a cell calls
 * `onPick` with the slide index. The stage below is inert while the overview is open.
 */
export function openOverview(
  root: HTMLElement,
  stage: HTMLElement,
  defs: readonly SlideDef[],
  onPick: (slide: number) => void,
): Overview {
  const overlay = document.createElement("div");
  overlay.className = "deck-overview";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-label", OVERVIEW_LABEL);
  const thumbs: Slide[] = [];

  defs.forEach((def, i) => {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "deck-overview-cell";
    cell.addEventListener("click", () => onPick(i));

    const thumb = document.createElement("div");
    thumb.className = "deck-thumb";
    // A thumbnail is a picture: no focus, no tab stops (the `selfdo` slide has live form fields).
    thumb.setAttribute("inert", "");
    const inner = document.createElement("div");
    inner.className = "deck-thumb-inner deck-slide";
    thumb.append(inner);

    const label = document.createElement("span");
    label.className = "deck-overview-label";
    label.textContent = `${i + 1} ${def.title}`;

    cell.append(thumb, label);
    overlay.append(cell);

    const slide = def.create(inner);
    slide.render(stepCountOf(def) - 1);
    thumbs.push(slide);
  });

  const scaleThumbs = (): void => {
    for (const thumb of overlay.querySelectorAll<HTMLElement>(".deck-thumb")) {
      const inner = thumb.firstElementChild as HTMLElement | null;
      if (inner && thumb.clientWidth > 0) {
        inner.style.transform = `scale(${thumb.clientWidth / STAGE.width})`;
      }
    }
  };

  stage.setAttribute("inert", "");
  root.append(overlay);
  scaleThumbs();

  return {
    scaleThumbs,
    close() {
      for (const t of thumbs) t.dispose();
      overlay.remove();
      stage.removeAttribute("inert");
    },
  };
}
