import type { SlideModule } from "../define";
import { el, math } from "../dom";
import {
  easeInOut,
  lerpState,
  type PlotState,
  progressAt,
  project,
  samplePoints,
  valueAt,
} from "./model";
import "./slide.css";

export const stepIds = [
  "plus",
  "plus-mod",
  "times",
  "times-mod",
  "power",
  "zoom-out",
  "probe",
  "probe-left",
  "zoom-in",
  "power-mod",
  "probe-mod",
  "probe-mod-left",
] as const;
export type StepId = (typeof stepIds)[number];
export type Slot = "label";

const WIDE = { maxX: 500, maxY: 100 };
const SMALL = { maxX: 100, maxY: 100 };
const HOCKEY = { maxX: 5, maxY: 100000 };

/** What the plot shows at each step. This table is the whole behaviour of the slide. */
const STATES: Record<StepId, PlotState> = {
  plus: { fn: "plus", view: WIDE, highlight: null },
  "plus-mod": { fn: "plusMod", view: WIDE, highlight: null },
  times: { fn: "times", view: WIDE, highlight: null },
  "times-mod": { fn: "timesMod", view: WIDE, highlight: null },
  power: { fn: "power", view: WIDE, highlight: null },
  "zoom-out": { fn: "power", view: HOCKEY, highlight: null },
  probe: { fn: "power", view: HOCKEY, highlight: 4 },
  "probe-left": { fn: "power", view: HOCKEY, highlight: 3 },
  "zoom-in": { fn: "power", view: SMALL, highlight: null },
  "power-mod": { fn: "powerMod", view: SMALL, highlight: null },
  "probe-mod": { fn: "powerMod", view: SMALL, highlight: 50 },
  "probe-mod-left": { fn: "powerMod", view: SMALL, highlight: 30 },
};

const SIZE = 800;
const DURATION_MS = 1400;
const DOT = 4;
// Okabe-Ito orange. The probe is also dashed and thicker, so it never relies on colour alone.
const PROBE_COLOR = "#D55E00";
const DOT_COLOR = "#0072B2";

function draw(
  ctx: CanvasRenderingContext2D,
  state: PlotState,
  ink: string,
): void {
  const { view } = state;
  ctx.clearRect(0, 0, SIZE, SIZE);

  ctx.strokeStyle = ink;
  ctx.globalAlpha = 0.5;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, SIZE);
  ctx.lineTo(SIZE, SIZE);
  ctx.moveTo(0, SIZE);
  ctx.lineTo(0, 0);
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.fillStyle = DOT_COLOR;
  for (const p of samplePoints(state.fn, view)) {
    if (p.y > view.maxY * 1.02) continue;
    const { px, py } = project(view, SIZE, p.x, p.y);
    ctx.fillRect(px - DOT / 2, py - DOT / 2, DOT, DOT);
  }

  if (state.highlight !== null) {
    const y = Math.min(valueAt(state.fn, state.highlight), view.maxY);
    const foot = project(view, SIZE, state.highlight, 0);
    const top = project(view, SIZE, state.highlight, y);
    const left = project(view, SIZE, 0, y);
    ctx.strokeStyle = PROBE_COLOR;
    ctx.lineWidth = 4;
    ctx.setLineDash([14, 8]);
    ctx.beginPath();
    ctx.moveTo(foot.px, foot.py);
    ctx.lineTo(top.px, top.py);
    ctx.lineTo(left.px, left.py);
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

const reducedMotion = (): boolean =>
  typeof matchMedia === "function" &&
  matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Slide 8: graphs of six functions. Zoom and probe lines animate between steps. */
export const exponentialSlide: SlideModule<StepId, Slot> = {
  id: "exponential",
  stepIds,
  create(host, text) {
    const canvas = el("canvas", "exponential-canvas");
    canvas.width = SIZE;
    canvas.height = SIZE;
    canvas.setAttribute("aria-hidden", "true");
    const label = el("div", "exponential-label");
    label.setAttribute("aria-live", "polite");
    const plot = el("div", "exponential-plot");
    plot.append(canvas, label);

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext("2d");
    } catch {
      ctx = null;
    }

    let shown: PlotState | null = null;
    let frame = 0;

    const labelFor = (step: number): string => {
      for (let s = step; s >= 0; s--) {
        const tex = text.steps[stepIds[s] as StepId].show?.label;
        if (tex) return tex;
      }
      return "";
    };

    const paint = (state: PlotState): void => {
      if (ctx) draw(ctx, state, getComputedStyle(canvas).color || "#000");
    };

    return {
      render(step) {
        if (host.firstChild === null) host.append(plot);
        const id = stepIds[
          Math.min(Math.max(step, 0), stepIds.length - 1)
        ] as StepId;
        const target = STATES[id];
        label.replaceChildren(
          math(labelFor(stepIds.indexOf(id)), "exponential-formula"),
        );

        // A move during an animation finishes it at once: `shown` always holds the last target.
        cancelAnimationFrame(frame);
        const from = shown ?? target;
        shown = target;
        if (!ctx || reducedMotion() || from === target) {
          paint(target);
          return;
        }
        const start = performance.now();
        const tick = (now: number): void => {
          const t = progressAt(now - start, DURATION_MS);
          paint(lerpState(from, target, easeInOut(t)));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      dispose() {
        cancelAnimationFrame(frame);
        shown = null;
        host.replaceChildren();
      },
    };
  },
};
