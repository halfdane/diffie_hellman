import { ROWS } from "../../math/lwe";
import { el } from "../dom";
import { equationRow, num, partsSlide, signed, slot } from "../pq-parts";
import "./slide.css";

export const stepIds = [
  "exact",
  "error-1",
  "error-2",
  "error-3",
  "error-4",
  "unknown",
] as const;
export type StepId = (typeof stepIds)[number];
export type Slot =
  | "heading"
  | "captionExact"
  | "captionErrors"
  | "captionUnknown"
  | "chipLabel";

const COUNT = ROWS.length;
const idx = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Parts of the first `done` rows with their error, and of the other rows without it. */
function errorsUpTo(done: number): string[] {
  return [
    ...idx(COUNT).flatMap((i) =>
      i < done ? [`final-${i}`, `chip-${i}`] : [`exact-${i}`],
    ),
    "captionErrors",
  ];
}

/**
 * Slide: every right-hand side is a little off. The error is -1, 0 or +1.
 * The errors come one equation per step, from the top down.
 */
export const pqErrorSlide = partsSlide<StepId, Slot>({
  id: "pq-error",
  stepIds,
  visible: {
    exact: [...idx(COUNT).map((i) => `exact-${i}`), "captionExact"],
    "error-1": errorsUpTo(1),
    "error-2": errorsUpTo(2),
    "error-3": errorsUpTo(3),
    "error-4": errorsUpTo(4),
    unknown: [...idx(COUNT).map((i) => `final-${i}`), "captionUnknown"],
  },
  build({ show, part }) {
    const list = el("div", "pq-error-list");
    ROWS.forEach((row, i) => {
      const eq = equationRow(row.cx, row.cy, "");
      const swap = el("span", "pq-swap");
      swap.append(
        part(`exact-${i}`, num(row.exact)),
        part(`final-${i}`, num(row.rhs, "pq-error-final")),
      );
      eq.rhs.replaceChildren(swap);
      const chip = el("span", "pq-chip", signed(row.error));
      chip.setAttribute(
        "aria-label",
        `${slot(show, "chipLabel")} ${signed(row.error)}`,
      );
      eq.row.append(part(`chip-${i}`, chip));
      list.append(eq.row);
    });

    const captions = el("div", "pq-captions pq-error-captions");
    captions.append(
      part(
        "captionExact",
        el("p", "pq-error-caption", slot(show, "captionExact")),
      ),
      part(
        "captionErrors",
        el("p", "pq-error-caption", slot(show, "captionErrors")),
      ),
      part(
        "captionUnknown",
        el("p", "pq-error-caption", slot(show, "captionUnknown")),
      ),
    );
    const wrap = el("div", "pq-error-wrap");
    wrap.append(list, captions);
    return { nodes: [wrap] };
  },
});
