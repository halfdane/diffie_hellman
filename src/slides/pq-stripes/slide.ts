import { publicOf, STRIPE_ORDER, stripeValue } from "../../math/lwe";
import { easeInOut, progressAt, reducedMotion } from "../anim";
import { el } from "../dom";
import { formula } from "../formula-markup";
import { type CanvasPaint, canvasView } from "../pq-canvas";
import { partsSlide, slot } from "../pq-parts";
import "./slide.css";

export const stepIds = ["field", "paint", "direction", "other"] as const;
export type StepId = (typeof stepIds)[number];
export type Slot =
  | "heading"
  | "caption"
  | "secretCaption"
  | "directionNote"
  | "xAxis"
  | "yAxis"
  | "canvasLabel";

/** Alice's secret in the first picture, and a different secret in the last one. */
const FIRST = 2;
const OTHER = 1;

const SIZE = 960;
const CSS_SIZE = 540;
const REVEAL_MS = 1800;

interface State {
  a: number;
  /** Share of the cells that are painted, 0..1. */
  painted: number;
  line: boolean;
}

const STATES: Record<StepId, State> = {
  field: { a: FIRST, painted: 0, line: false },
  paint: { a: FIRST, painted: 1, line: false },
  direction: { a: FIRST, painted: 1, line: true },
  other: { a: OTHER, painted: 1, line: true },
};

/** Paints the cells row by row from the top. The end state does not depend on how it was reached. */
function draw(p: CanvasPaint, s: State, painted: number): void {
  const { ctx } = p;
  const n = STRIPE_ORDER;
  const cell = p.size / n;
  ctx.fillStyle = p.color("text");
  const count = Math.floor(painted * n * n);
  for (let i = 0; i < count; i++) {
    const row = Math.floor(i / n);
    const x = i % n;
    const y = n - 1 - row;
    ctx.globalAlpha = 0.08 + (0.92 * stripeValue(x, y, s.a)) / 97;
    ctx.fillRect(x * cell, row * cell, cell + 0.6, cell + 0.6);
  }
  ctx.globalAlpha = 1;
  ctx.strokeStyle = p.color("axis");
  ctx.lineWidth = 4;
  ctx.strokeRect(0, 0, p.size, p.size);

  if (s.line && painted >= 1) {
    // One stripe: the cells with the same value lie on x + a*y = constant.
    const startX = n - 6;
    const endY = Math.min(n - 1, Math.floor(startX / s.a));
    const from = [startX, 0] as const;
    const to = [startX - s.a * endY, endY] as const;
    const at = ([x, y]: readonly [number, number]): [number, number] => [
      (x + 0.5) * cell,
      (n - 1 - y + 0.5) * cell,
    ];
    ctx.setLineDash([22, 12]);
    for (const [colorKey, width] of [
      ["bg", 15],
      ["mark", 7],
    ] as const) {
      ctx.strokeStyle = p.color(colorKey);
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(...at(from));
      ctx.lineTo(...at(to));
      ctx.stroke();
    }
    ctx.setLineDash([]);
  }
}

/** Slide: the picture a quantum computer can read. Cells with equal value form stripes. */
export const pqStripesSlide = partsSlide<StepId, Slot>({
  id: "pq-stripes",
  stepIds,
  visible: {
    field: ["caption", "cell"],
    paint: ["caption", "cell", "secretText", "secret-first"],
    direction: ["caption", "cell", "secretText", "secret-first", "note"],
    other: ["caption", "cell", "secretText", "secret-other", "note"],
  },
  build({ show, part }) {
    const view = canvasView({
      className: "pq-stripes-canvas",
      size: SIZE,
      css: CSS_SIZE,
      label: slot(show, "canvasLabel"),
      colors: {
        text: "--text",
        axis: "--plot-axis",
        bg: "--bg",
        mark: "--pq-2",
      },
    });

    const plot = el("div", "pq-stripes-plot");
    plot.append(
      view.el,
      el("span", "pq-stripes-axis pq-stripes-axis--x", slot(show, "xAxis")),
      el("span", "pq-stripes-axis pq-stripes-axis--y", slot(show, "yAxis")),
    );

    const side = el("div", "pq-stripes-side");
    side.append(
      part("caption", el("p", "pq-stripes-text", slot(show, "caption"))),
      part("cell", formula("17^x * A^y mod 97", "pq-stripes-formula")),
    );
    const secrets = el("div", "pq-stripes-secrets");
    secrets.append(
      part(
        "secret-first",
        formula(
          `A = 17^{[a:${FIRST}]} mod 97 = ${publicOf(FIRST)}`,
          "pq-stripes-formula",
        ),
      ),
      part(
        "secret-other",
        formula(
          `A = 17^{[a:${OTHER}]} mod 97 = ${publicOf(OTHER)}`,
          "pq-stripes-formula",
        ),
      ),
    );
    side.append(
      part(
        "secretText",
        el("p", "pq-stripes-text", slot(show, "secretCaption")),
      ),
      secrets,
      part("note", el("p", "pq-stripes-text", slot(show, "directionNote"))),
    );

    let frame = 0;
    const paint = (s: State, painted: number): void => {
      view.paint((p) => draw(p, s, painted));
    };

    return {
      nodes: [
        (() => {
          const row = el("div", "pq-stripes-row");
          row.append(plot, side);
          return row;
        })(),
      ],
      onStep(id, previous) {
        cancelAnimationFrame(frame);
        const target = STATES[id];
        const sweep =
          previous === "field" && id === "paint" && !reducedMotion();
        if (!sweep) {
          paint(target, target.painted);
          return;
        }
        const t0 = performance.now();
        const tick = (now: number): void => {
          const t = progressAt(now - t0, REVEAL_MS);
          paint(target, easeInOut(t) * target.painted);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        paint(target, 0);
        frame = requestAnimationFrame(tick);
      },
      dispose() {
        cancelAnimationFrame(frame);
        view.dispose();
      },
    };
  },
});
