import { el } from "../dom";
import { partsSlide, slot } from "../pq-parts";
import "./slide.css";

export const stepIds = ["today", "later", "after"] as const;
export type StepId = (typeof stepIds)[number];
export type Slot =
  | "heading"
  | "c1Title"
  | "c1Text"
  | "c2Title"
  | "c2Text"
  | "c3Title"
  | "c3Text";

/** Slide: recorded traffic can be read later. Three cards with arrows, one more per step. */
export const pqHarvestSlide = partsSlide<StepId, Slot>({
  id: "pq-harvest",
  stepIds,
  visible: {
    today: ["c1"],
    later: ["c1", "a1", "c2"],
    after: ["c1", "a1", "c2", "a2", "c3"],
  },
  build({ show, part }) {
    const card = (n: 1 | 2 | 3) => {
      const c = el("div", "pq-harvest-card");
      c.append(
        el("h3", "pq-harvest-title", slot(show, `c${n}Title`)),
        el("p", "pq-harvest-text", slot(show, `c${n}Text`)),
      );
      return part(`c${n}`, c);
    };
    const arrow = (n: 1 | 2) => part(`a${n}`, el("div", "pq-harvest-arrow"));
    const row = el("div", "pq-harvest-row");
    row.append(card(1), arrow(1), card(2), arrow(2), card(3));
    return { nodes: [row] };
  },
});
