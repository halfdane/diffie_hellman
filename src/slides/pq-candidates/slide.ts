import { formatDigits } from "../../calc/format";
import { MAX_ERROR, ROWS, survivors } from "../../math/lwe";
import { easeInOut, progressAt, reducedMotion } from "../anim";
import { el } from "../dom";
import { canvasView } from "../pq-canvas";
import { drawBackdrop, drawCells, FIELD_SIZE } from "../pq-grid";
import { equationRow, partsSlide, slot } from "../pq-parts";
import "./slide.css";

export const stepIds = ["all", "eq1", "eq2", "eq3", "eq4"] as const;
export type StepId = (typeof stepIds)[number];
export type Slot =
  | "heading"
  | "canvasLabel"
  | "xAxis"
  | "yAxis"
  | "counter"
  | "tolerance"
  | "noteAll"
  | "noteLast";

const CSS_SIZE = 540;
const FADE_MS = 900;
/** How many equations are used in each step. */
const USED: Record<StepId, number> = { all: 0, eq1: 1, eq2: 2, eq3: 3, eq4: 4 };
/** Dot radius per number of used equations: the fewer dots, the bigger. */
const RADIUS = [2.4, 3, 4.5, 6, 7.5] as const;

type Cells = readonly (readonly [number, number])[];
const keyOf = ([x, y]: readonly [number, number]): number => x * 100 + y;

/** Slide: every equation (with its small error) strikes out candidates. A few pairs fit equally well in the end. */
export const pqCandidatesSlide = partsSlide<StepId, Slot>({
  id: "pq-candidates",
  stepIds,
  visible: {
    all: ["counter", "noteAll"],
    eq1: ["counter", "r1"],
    eq2: ["counter", "r1", "r2"],
    eq3: ["counter", "r1", "r2", "r3"],
    eq4: ["counter", "r1", "r2", "r3", "r4", "noteLast"],
  },
  build({ show, part }) {
    const view = canvasView({
      className: "pq-candidates-canvas",
      size: FIELD_SIZE,
      css: CSS_SIZE,
      label: slot(show, "canvasLabel"),
      colors: {
        axis: "--plot-axis",
        dot: "--pq-1",
        text: "--text",
        bg: "--bg",
      },
    });
    const sets: Cells[] = [0, 1, 2, 3, 4].map((k) => survivors(k));

    const plot = el("div", "pq-candidates-plot");
    plot.append(
      view.el,
      el(
        "span",
        "pq-candidates-axis pq-candidates-axis--x",
        slot(show, "xAxis"),
      ),
      el(
        "span",
        "pq-candidates-axis pq-candidates-axis--y",
        slot(show, "yAxis"),
      ),
    );

    const count = el("span", "pq-candidates-count");
    const counter = el(
      "p",
      "pq-candidates-counter",
      `${slot(show, "counter")} `,
    );
    counter.append(count);
    counter.setAttribute("aria-live", "polite");

    const side = el("div", "pq-candidates-side");
    side.append(part("counter", counter));
    ROWS.forEach((row, i) => {
      const eq = equationRow(row.cx, row.cy, row.rhs);
      eq.row.append(
        el("span", "pq-chip", `\u00b1${MAX_ERROR}`),
        el("span", "pq-candidates-tolerance", slot(show, "tolerance")),
      );
      side.append(part(`r${i + 1}`, eq.row));
    });
    side.append(
      part("noteAll", el("p", "pq-candidates-note", slot(show, "noteAll"))),
      part("noteLast", el("p", "pq-candidates-note", slot(show, "noteLast"))),
    );

    const row = el("div", "pq-candidates-row");
    row.append(plot, side);

    const draw = (k: number, fade: { from: Cells; t: number } | null): void => {
      const now = sets[k] as Cells;
      view.paint((p) => {
        drawBackdrop(p);
        if (fade) {
          const keep = new Set(now.map(keyOf));
          const gone = fade.from.filter((c) => !keep.has(keyOf(c)));
          p.ctx.globalAlpha = 1 - fade.t;
          drawCells(
            p,
            gone,
            "dot",
            "circle",
            RADIUS[Math.max(0, k - 1)] ?? 2.4,
          );
          p.ctx.globalAlpha = 1;
        }
        drawCells(p, now, "dot", "circle", RADIUS[k] ?? 7.5);
      });
    };

    let frame = 0;
    return {
      nodes: [row],
      onStep(id, previous) {
        cancelAnimationFrame(frame);
        const k = USED[id];
        count.textContent = formatDigits(String((sets[k] as Cells).length));
        const before = previous === null ? null : USED[previous];
        if (before === null || before !== k - 1 || reducedMotion()) {
          draw(k, null);
          return;
        }
        const from = sets[before] as Cells;
        const t0 = performance.now();
        const tick = (now: number): void => {
          const t = progressAt(now - t0, FADE_MS);
          draw(k, t < 1 ? { from, t: easeInOut(t) } : null);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        draw(k, { from, t: 0 });
        frame = requestAnimationFrame(tick);
      },
      dispose() {
        cancelAnimationFrame(frame);
        view.dispose();
      },
    };
  },
});
