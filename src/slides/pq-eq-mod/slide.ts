import { ROWS, SECRET, solutionsMod } from "../../math/lwe";
import { el } from "../dom";
import { canvasView } from "../pq-canvas";
import { drawBackdrop, drawCells, drawRing, FIELD_SIZE } from "../pq-grid";
import { equationRow, partsSlide, slot } from "../pq-parts";
import "./slide.css";

export const stepIds = ["field", "eq1", "eq2", "solution"] as const;
export type StepId = (typeof stepIds)[number];
export type Slot =
  | "heading"
  | "canvasLabel"
  | "xAxis"
  | "yAxis"
  | "question"
  | "note1"
  | "note2"
  | "noteSolution"
  | "mod";

const CSS_SIZE = 540;

/** What the field shows per step. */
const SHOWN: Record<StepId, { eq1: boolean; eq2: boolean; hit: boolean }> = {
  field: { eq1: false, eq2: false, hit: false },
  eq1: { eq1: true, eq2: false, hit: false },
  eq2: { eq1: true, eq2: true, hit: false },
  solution: { eq1: true, eq2: true, hit: true },
};

const exact = (i: number) => {
  const r = ROWS[i];
  return { cx: r?.cx ?? 0, cy: r?.cy ?? 0, rhs: r?.exact ?? 0 };
};

/** Slide: the same two equations modulo 97. Each equation marks 97 scattered cells, two meet in one. */
export const pqEqModSlide = partsSlide<StepId, Slot>({
  id: "pq-eq-mod",
  stepIds,
  visible: {
    field: ["question"],
    eq1: ["eq1"],
    eq2: ["eq1", "eq2"],
    solution: ["eq1", "eq2", "solution"],
  },
  build({ show, part }) {
    const view = canvasView({
      className: "pq-eq-mod-canvas",
      size: FIELD_SIZE,
      css: CSS_SIZE,
      label: slot(show, "canvasLabel"),
      colors: {
        axis: "--plot-axis",
        one: "--pq-1",
        two: "--pq-2",
        text: "--text",
        bg: "--bg",
      },
    });
    const cells1 = solutionsMod(exact(0));
    const cells2 = solutionsMod(exact(1));

    const plot = el("div", "pq-eq-mod-plot");
    plot.append(
      view.el,
      el("span", "pq-eq-mod-axis pq-eq-mod-axis--x", slot(show, "xAxis")),
      el("span", "pq-eq-mod-axis pq-eq-mod-axis--y", slot(show, "yAxis")),
    );

    const side = el("div", "pq-eq-mod-side");
    const item = (
      key: string,
      marker: "one" | "two",
      i: number,
      note: string,
    ) => {
      const e = exact(i);
      const wrap = el("div", "pq-eq-mod-item");
      const eq = equationRow(e.cx, e.cy, e.rhs);
      eq.row.append(el("span", "pq-eq-mod-mod", slot(show, "mod")));
      wrap.append(
        el("span", `pq-eq-mod-marker pq-eq-mod-marker--${marker}`),
        eq.row,
        el("p", "pq-eq-mod-note", slot(show, note)),
      );
      return part(key, wrap);
    };
    const answer = el("div", "pq-eq-mod-answer");
    answer.append(
      el("p", "pq-eq-mod-result", `x = ${SECRET.x},  y = ${SECRET.y}`),
      el("p", "pq-eq-mod-note", slot(show, "noteSolution")),
    );
    side.append(
      part("question", el("p", "pq-eq-mod-question", slot(show, "question"))),
      item("eq1", "one", 0, "note1"),
      item("eq2", "two", 1, "note2"),
      part("solution", answer),
    );

    const row = el("div", "pq-eq-mod-row");
    row.append(plot, side);

    return {
      nodes: [row],
      onStep(id) {
        const s = SHOWN[id];
        view.paint((p) => {
          drawBackdrop(p);
          if (s.eq1) drawCells(p, cells1, "one", "circle", 3.6);
          if (s.eq2) drawCells(p, cells2, "two", "square", 3.3);
          if (s.hit) drawRing(p, SECRET.x, SECRET.y);
        });
      },
      dispose: () => view.dispose(),
    };
  },
});
