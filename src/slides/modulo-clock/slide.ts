import type { SlideModule } from "../define";
import "./slide.css";
import { el } from "../dom";
import { formula } from "../formula-markup";

/** Residues in clockwise order, starting at 3 o'clock. The top gap lies between 10 and 0. */
const RESIDUES = [2, 3, 4, 5, 6, 7, 8, 9, 10, 0, 1] as const;

/** Residues that get highlighted, one per step after `clock`. */
const WALK = [7, 8, 9, 10, 0, 1] as const;

export const stepIds = [
  "clock",
  "hl-7",
  "hl-8",
  "hl-9",
  "hl-10",
  "hl-0",
  "hl-1",
] as const;
export type StepId = (typeof stepIds)[number];
export type Slot = "heading" | "subheading" | "center";

// Fits under the two headings at the type scale of the deck (624 px content height).
const SIZE = 470;
const RADIUS = 185;
const ITEM = 64;

/** Slide 7: the residues mod 11 on a clock. One residue is highlighted per step. */
export const moduloClockSlide: SlideModule<StepId, Slot> = {
  id: "modulo-clock",
  stepIds,
  create(host, text) {
    return {
      render(step) {
        const show = text.steps.clock.show ?? {};
        const active = step >= 1 ? WALK[step - 1] : undefined;

        const clock = el("div", "modulo-clock-face");
        clock.style.width = `${SIZE}px`;
        clock.style.height = `${SIZE}px`;

        const center = formula(show.center ?? "", "modulo-clock-center");
        clock.append(center);

        RESIDUES.forEach((residue, i) => {
          const angle = (i * 2 * Math.PI) / RESIDUES.length;
          const x = SIZE / 2 + RADIUS * Math.cos(angle) - ITEM / 2;
          const y = SIZE / 2 + RADIUS * Math.sin(angle) - ITEM / 2;
          const node = el("div", "modulo-clock-mod", String(residue));
          node.style.width = `${ITEM}px`;
          node.style.height = `${ITEM}px`;
          node.style.left = `${x.toFixed(1)}px`;
          node.style.top = `${y.toFixed(1)}px`;
          if (residue === active) {
            node.setAttribute("aria-current", "true");
          }
          clock.append(node);
        });

        host.replaceChildren(
          el("h2", "", show.heading ?? text.title),
          el("h3", "", show.subheading ?? ""),
          clock,
        );
      },
      dispose() {
        host.replaceChildren();
      },
    };
  },
};
