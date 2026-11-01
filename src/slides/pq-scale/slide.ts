import { formatDigits } from "../../calc/format";
import { pairCount } from "../../math/lwe";
import { el } from "../dom";
import { formula } from "../formula-markup";
import { partsSlide, slot } from "../pq-parts";
import "./slide.css";

export const stepIds = ["n2", "n3", "n10", "n256", "honest"] as const;
export type StepId = (typeof stepIds)[number];
export type Slot = "heading" | "colUnknowns" | "colPairs" | "honest";

const SIZES = [2, 3, 10, 256] as const;

/** Slide: with n unknowns there are 97^n candidates. Two unknowns are far too few. */
export const pqScaleSlide = partsSlide<StepId, Slot>({
  id: "pq-scale",
  stepIds,
  visible: {
    n2: ["head", "n2"],
    n3: ["head", "n2", "n3"],
    n10: ["head", "n2", "n3", "n10"],
    n256: ["head", "n2", "n3", "n10", "n256"],
    honest: ["head", "n2", "n3", "n10", "n256", "honest"],
  },
  build({ show, part }) {
    const table = el("div", "pq-scale-table");
    const head = el("div", "pq-scale-row pq-scale-row--head");
    head.append(
      el("span", "pq-scale-cell", slot(show, "colUnknowns")),
      el("span", "pq-scale-cell", slot(show, "colPairs")),
    );
    table.append(part("head", head));
    for (const n of SIZES) {
      const c = pairCount(n);
      const text =
        c.exact !== null
          ? formatDigits(c.exact)
          : `\u2248 ${c.lead} * 10^${c.exponent}`;
      const row = el("div", "pq-scale-row");
      row.append(
        el("span", "pq-scale-cell pq-scale-n", String(n)),
        formula(text, "pq-scale-cell pq-scale-count"),
      );
      table.append(part(`n${n}`, row));
    }
    const note = part(
      "honest",
      el("p", "pq-scale-honest", slot(show, "honest")),
    );
    return { nodes: [table, note] };
  },
});
