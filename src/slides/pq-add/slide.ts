import { combine, mod, Q, ROWS, SECRET, sumRaw } from "../../math/lwe";
import { el } from "../dom";
import { formula } from "../formula-markup";
import { equationRow, num, partsSlide, slot } from "../pq-parts";
import "./slide.css";

export const stepIds = ["two", "sum", "reduce", "check"] as const;
export type StepId = (typeof stepIds)[number];
export type Slot = "heading" | "intro" | "reduceNote" | "checkNote";

/** The first two public rows, without the error: exact equations that x = 4, y = 7 solve. */
const exact = ROWS.slice(0, 2).map((r) => ({
  cx: r.cx,
  cy: r.cy,
  rhs: r.exact,
}));

/** Slide: two equations add up to a new true equation. */
export const pqAddSlide = partsSlide<StepId, Slot>({
  id: "pq-add",
  stepIds,
  visible: {
    two: ["intro", "eq1", "eq2"],
    sum: ["intro", "eq1", "eq2", "rule", "sum", "cx-raw"],
    reduce: ["intro", "eq1", "eq2", "rule", "sum", "cx-red", "reduceNote"],
    check: ["intro", "eq1", "eq2", "rule", "sum", "cx-red", "check"],
  },
  build({ show, part }) {
    const [a, b] = exact as [(typeof exact)[number], (typeof exact)[number]];
    const raw = sumRaw(exact, [0, 1]);
    const reduced = combine(exact, [0, 1]);

    const eq1 = equationRow(a.cx, a.cy, a.rhs);
    const eq2 = equationRow(b.cx, b.cy, b.rhs);
    const sum = equationRow("", reduced.cy, reduced.rhs);
    const swap = el("span", "pq-swap");
    swap.append(
      part("cx-raw", num(raw.cx)),
      part("cx-red", num(reduced.cx, "pq-add-reduced")),
    );
    sum.cx.replaceChildren(swap);

    const rule = el("div", "pq-add-rule");
    rule.append(el("span", "pq-add-plus", "+"), el("span", "pq-add-line"));

    const left = reduced.cx * SECRET.x + reduced.cy * SECRET.y;
    const check = formula(
      `${reduced.cx} * ${SECRET.x} + ${reduced.cy} * ${SECRET.y} = ${left} = ${mod(left)} mod ${Q}`,
      "pq-add-check",
    );

    const block = el("div", "pq-add-block");
    block.append(
      part("eq1", eq1.row),
      part("eq2", eq2.row),
      part("rule", rule),
      part("sum", sum.row),
    );
    const checkBox = el("div", "pq-add-checkbox");
    checkBox.append(check, el("p", "pq-add-note", slot(show, "checkNote")));
    const notes = el("div", "pq-captions pq-add-notes");
    notes.append(
      part("reduceNote", el("p", "pq-add-note", slot(show, "reduceNote"))),
      part("check", checkBox),
    );

    const wrap = el("div", "pq-add-wrap");
    wrap.append(
      part("intro", el("p", "pq-add-intro", slot(show, "intro"))),
      block,
      notes,
    );
    return { nodes: [wrap] };
  },
});
