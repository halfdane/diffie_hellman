import { errorOf, FIRST_ROUND, Q, ROWS, reduce, sumRaw } from "../../math/lwe";
import { el } from "../dom";
import { formula } from "../formula-markup";
import { equationRow, num, partsSlide, signed, slot } from "../pq-parts";
import "./slide.css";

export const stepIds = ["rows", "pick", "sum", "reduce", "error"] as const;
export type StepId = (typeof stepIds)[number];
export type Slot =
  | "heading"
  | "capRows"
  | "capPick"
  | "capSum"
  | "capReduce"
  | "capError";

/** Bob's first round: he picks rows 1, 3 and 4 (the worked example of the next slides). */
const PICK = FIRST_ROUND.pick;
const RAW = sumRaw(ROWS, PICK);
const RED = reduce(RAW);
const ERRORS = PICK.map((i) => ROWS[i]?.error ?? 0);

const PICKED_FROM = stepIds.indexOf("pick");

/** Slide: Bob adds some of the public equations to one new equation. */
export const pqCombineSlide = partsSlide<StepId, Slot>({
  id: "pq-combine",
  stepIds,
  visible: {
    rows: ["cap-rows"],
    pick: ["ticks", "cap-pick"],
    sum: ["ticks", "rule", "sum", "raw", "cap-sum"],
    reduce: ["ticks", "rule", "sum", "red", "cap-reduce"],
    error: ["ticks", "rule", "sum", "red", "errors", "cap-error"],
  },
  build({ show, part }) {
    const list = el("div", "pq-combine-list");
    ROWS.forEach((row, i) => {
      const eq = equationRow(row.cx, row.cy, row.rhs);
      const tick = el("span", "pq-combine-tick");
      if (PICK.includes(i))
        tick.append(part("ticks", el("span", "pq-combine-check")));
      eq.row.prepend(tick);
      if (PICK.includes(i)) {
        eq.row.append(part("errors", el("span", "pq-chip", signed(row.error))));
      }
      eq.row.dataset.picked = String(PICK.includes(i));
      list.append(eq.row);
    });

    const rule = part("rule", el("div", "pq-combine-rule"));
    rule.append(
      el("span", "pq-combine-plus", "+"),
      el("span", "pq-combine-line"),
    );

    const sum = equationRow(RAW.cx, "", "");
    sum.row.prepend(el("span", "pq-combine-tick pq-combine-tick--blank"));
    const swap = (raw: number, red: number) => {
      const s = el("span", "pq-swap");
      s.append(part("raw", num(raw)), part("red", num(red, "pq-combine-red")));
      return s;
    };
    sum.cy.replaceChildren(swap(RAW.cy, RED.cy));
    sum.rhs.replaceChildren(swap(RAW.rhs, RED.rhs));
    sum.row.append(
      part("errors", el("span", "pq-chip", signed(errorOf(PICK)))),
    );
    const sumRow = part("sum", sum.row);
    sumRow.classList.add("pq-combine-sum");

    const captions = el("div", "pq-combine-captions");
    const cap = (id: StepId, key: Slot, formulaText?: string) => {
      const c = el("div", "pq-combine-caption");
      c.append(el("p", "pq-combine-text", slot(show, key)));
      if (formulaText) c.append(formula(formulaText, "pq-combine-formula"));
      captions.append(part(`cap-${id}`, c));
    };
    cap("rows", "capRows");
    cap("pick", "capPick");
    cap("sum", "capSum");
    cap(
      "reduce",
      "capReduce",
      `${RAW.cy} mod ${Q} = ${RED.cy},  ${RAW.rhs} mod ${Q} = ${RED.rhs}`,
    );
    cap("error", "capError", `${ERRORS.join(" + ")} = ${errorOf(PICK)}`);

    const block = el("div", "pq-combine-block");
    block.append(list, rule, sumRow);
    const wrap = el("div", "pq-combine-wrap");
    wrap.append(block, captions);
    return {
      nodes: [wrap],
      onStep(id) {
        block.dataset.picked = String(stepIds.indexOf(id) >= PICKED_FROM);
      },
    };
  },
});
