import { el } from "./dom";
import "./pq-compare.css";
import { formula } from "./formula-markup";
import { type PartsApi, slot } from "./pq-parts";

/**
 * A table with a label column and two value columns, one part per row (`row1`, `row2`, ...).
 * Slots: `colA`, `colB`, and per row `label<i>`, `a<i>`, `b<i>`.
 * A cell named in `formulaCells` (for example `a3`) is set as a formula.
 */
export function compareTable(
  api: PartsApi<string>,
  rows: number,
  className: string,
  formulaCells: readonly string[] = [],
): HTMLElement {
  const { show, part } = api;
  const table = el("div", `pq-compare ${className}`);

  const head = el("div", "pq-compare-row pq-compare-row--head");
  head.append(
    el("span", "pq-compare-cell"),
    el("span", "pq-compare-cell", slot(show, "colA")),
    el("span", "pq-compare-cell", slot(show, "colB")),
  );
  table.append(part("head", head));

  for (let i = 1; i <= rows; i++) {
    const row = el("div", "pq-compare-row");
    row.append(
      el("span", "pq-compare-cell pq-compare-label", slot(show, `label${i}`)),
    );
    for (const side of ["a", "b"] as const) {
      const key = `${side}${i}`;
      const text = slot(show, key);
      row.append(
        formulaCells.includes(key)
          ? formula(text, "pq-compare-cell")
          : el("span", "pq-compare-cell", text),
      );
    }
    table.append(part(`row${i}`, row));
  }
  return table;
}
