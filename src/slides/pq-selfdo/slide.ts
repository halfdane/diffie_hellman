import { ROWS, readTyped } from "../../math/lwe";
import { el } from "../dom";
import { box, equationRow, partsSlide, slot } from "../pq-parts";
import { createRing } from "../pq-ring";
import "./slide.css";

export const stepIds = ["task", "alice"] as const;
export type StepId = (typeof stepIds)[number];
export type Slot =
  | "heading"
  | "tagPublic"
  | "step1"
  | "step2"
  | "step3"
  | "step4"
  | "formUrl"
  | "fieldCx"
  | "fieldCy"
  | "fieldRhs"
  | "hint"
  | "resultDiff"
  | "resultBit"
  | "ringLabel"
  | "zone0"
  | "zone1";

/**
 * Slide: the group plays Bob on paper, the presenter plays Alice. The second step is a small
 * decoder: three numbers in, the bit out. It needs no calculator on the participants' side.
 */
export const pqSelfdoSlide = partsSlide<StepId, Slot>({
  id: "pq-selfdo",
  stepIds,
  visible: { task: ["task"], alice: ["alice"] },
  build({ show, part }) {
    const rows = el("div", "pq-selfdo-rows");
    for (const row of ROWS)
      rows.append(equationRow(row.cx, row.cy, row.rhs).row);
    const left = box("public", slot(show, "tagPublic"), rows);
    left.classList.add("pq-selfdo-public");

    const steps = el("ol", "pq-selfdo-steps");
    for (const key of ["step1", "step2", "step3", "step4"] as const)
      steps.append(el("li", "", slot(show, key)));

    const field = (key: "fieldCx" | "fieldCy" | "fieldRhs") => {
      const label = el("label", "pq-selfdo-field");
      const input = el("input", "pq-selfdo-input");
      input.type = "text";
      input.inputMode = "numeric";
      input.autocomplete = "off";
      input.maxLength = 9;
      label.append(el("span", "pq-selfdo-fieldname", slot(show, key)), input);
      return { label, input };
    };
    const [fx, fy, fr] = [
      field("fieldCx"),
      field("fieldCy"),
      field("fieldRhs"),
    ];

    const ring = createRing({
      label: slot(show, "ringLabel"),
      zone0: slot(show, "zone0"),
      zone1: slot(show, "zone1"),
    });
    const ringBox = el("div", "pq-selfdo-ring");
    ringBox.append(ring.el);

    const result = el("p", "pq-selfdo-result");
    result.setAttribute("aria-live", "polite");

    const update = (): void => {
      const got = readTyped(fx.input.value, fy.input.value, fr.input.value);
      if (got === null) {
        result.textContent = slot(show, "hint");
        ring.set({ pointer: null, zones: true, marks: [], center: "" });
        return;
      }
      result.textContent = `${slot(show, "resultDiff")} ${got.d},  ${slot(show, "resultBit")} ${got.bit}`;
      ring.set({
        pointer: got.d,
        zones: true,
        marks: [],
        center: String(got.d),
      });
    };
    for (const f of [fx, fy, fr]) f.input.addEventListener("input", update);
    update();

    const form = el("div", "pq-selfdo-form");
    form.append(fx.label, fy.label, fr.label, result);
    const decoder = el("div", "pq-selfdo-decoder");
    decoder.append(form, ringBox);

    const right = el("div", "pq-selfdo-right");
    const task = el("div", "pq-selfdo-task");
    task.append(steps, el("p", "pq-selfdo-url", slot(show, "formUrl")));
    right.append(part("task", task), part("alice", decoder));
    const row = el("div", "pq-selfdo-row");
    row.append(left, right);
    return { nodes: [row] };
  },
});
