import { easeInOut, progressAt, reducedMotion } from "../anim";
import type { SlideModule } from "../define";
import { el, math } from "../dom";
import {
  type Curve,
  chain,
  convenientParam,
  curvePaths,
  defaultParam,
  LIM,
  MAX_JUMPS,
  type Pt,
  paramOf,
  pointAt,
  type StepId,
  type StepState,
  stateAt,
  stepIds,
} from "./model";
import "./slide.css";

export type { StepId };
export { stepIds };
export type Slot =
  | "equation"
  | "sliderA"
  | "sliderB"
  | "plotLabel"
  | "meFirst"
  | "youFirst";

const NS = "http://www.w3.org/2000/svg";
const DEFAULT: Curve = { a: -3, b: 3 };
const GLIDE_MS = 2000;
const MOVE_INDEX = stepIds.indexOf("move");
const fmt = (v: number): string => String(Math.round(v * 1000) / 1000);

function svg<K extends keyof SVGElementTagNameMap>(
  tag: K,
  cls: string,
  attrs: Record<string, string | number> = {},
): SVGElementTagNameMap[K] {
  const node = document.createElementNS(NS, tag);
  node.setAttribute("class", cls);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
}

/** Maths point to SVG coordinates (the y axis points down in SVG). */
const sx = (p: Pt) => p.x;
const sy = (p: Pt) => -p.y;

function tangentLine(p: Pt, slope: number): SVGLineElement {
  const X = LIM + 1;
  return svg("line", "elliptic-tangent", {
    x1: fmt(-X),
    y1: fmt(-(p.y + slope * (-X - p.x))),
    x2: fmt(X),
    y2: fmt(-(p.y + slope * (X - p.x))),
  });
}

function jumpLine(from: Pt, to: Pt): SVGElement[] {
  const dir = Math.sign(sy(to) - sy(from)) || 1;
  const gap = 0.16;
  const end = sy(to) - dir * gap;
  const line = svg("line", "elliptic-jump", {
    x1: fmt(sx(from)),
    y1: fmt(sy(from)),
    x2: fmt(sx(to)),
    y2: fmt(end),
  });
  const head = svg("path", "elliptic-arrow", {
    d: `M${fmt(sx(to))},${fmt(end)}l-0.12,${fmt(-dir * 0.26)}h0.24z`,
  });
  return [line, head];
}

function label(p: Pt, n: number): SVGTextElement {
  const t = svg("text", "elliptic-label", {
    x: fmt(sx(p) + 0.18),
    y: fmt(sy(p) - 0.18),
  });
  t.textContent = String(n);
  return t;
}

/** Slide 17: bouncing along an elliptic curve. Built by hand in SVG, no graph library. */
export const ellipticSlide: SlideModule<StepId, Slot> = {
  id: "elliptic",
  stepIds,
  create(host, text) {
    const show = text.steps.curve.show ?? {};
    const end = text.steps.commute.show ?? {};

    // Inputs of the slide. `render` is pure in (step, inputs).
    const curve: Curve = { ...DEFAULT };
    let paramBefore: number | null = null; // point 0 dragged before the move
    let paramAfter: number | null = null; // point 0 dragged after the move
    let current = 0;
    let frame = 0;

    const plot = el("div", "elliptic-plot");
    const root = svg("svg", "elliptic-svg", {
      viewBox: `${-LIM} ${-LIM} ${2 * LIM} ${2 * LIM}`,
      role: "img",
      "aria-label": show.plotLabel ?? "",
    });
    plot.append(root, math(show.equation ?? "", "elliptic-equation"));

    const legend = el("div", "elliptic-legend");
    legend.append(
      math(end.meFirst ?? "", "elliptic-legend-line"),
      math(end.youFirst ?? "", "elliptic-legend-line"),
    );
    plot.append(legend);

    const controls = el("div", "elliptic-controls");
    const slider = (key: "a" | "b", name: string): HTMLLabelElement => {
      const wrap = el("label", "elliptic-slider");
      const input = el("input", "elliptic-slider-input");
      input.type = "range";
      input.min = "-5";
      input.max = "5";
      input.step = "0.01";
      input.value = String(curve[key]);
      input.setAttribute("value", String(curve[key]));
      input.addEventListener("input", () => {
        const v = Number(input.value);
        if (Number.isFinite(v)) curve[key] = v;
        paint(stateAt(current), null);
      });
      // After mouse use the slider gives the focus back, so the arrow keys navigate again.
      input.addEventListener("pointerup", () => input.blur());
      wrap.append(el("span", "elliptic-slider-name", name), input);
      return wrap;
    };
    controls.append(
      slider("a", show.sliderA ?? "a"),
      slider("b", show.sliderB ?? "b"),
    );
    plot.append(controls);

    const startParam = (s: StepState): number =>
      s.phase === "before"
        ? (paramBefore ?? defaultParam(curve))
        : (paramAfter ?? convenientParam(curve, MAX_JUMPS));

    /** Draws a state. `override` replaces the parameter of point 0 (used while gliding). */
    const paint = (s: StepState, override: number | null): void => {
      const nodes: SVGElement[] = [
        svg("line", "elliptic-axis", { x1: -LIM, y1: 0, x2: LIM, y2: 0 }),
        svg("line", "elliptic-axis", { x1: 0, y1: -LIM, x2: 0, y2: LIM }),
        ...curvePaths(curve).map((d) => svg("path", "elliptic-curve", { d })),
      ];
      controls.hidden = !s.sliders;
      legend.dataset.shown = String(s.commute);

      if (s.start) {
        const start = pointAt(curve, override ?? startParam(s));
        const need = s.jumps + (s.partial === "none" ? 0 : 1);
        const jumps = chain(curve, start, need);
        const front: SVGElement[] = [];
        jumps.forEach((j, i) => {
          const done = i < s.jumps;
          const tangent = tangentLine(j.from, j.slope);
          if (done) tangent.classList.add("elliptic-tangent--old");
          nodes.push(tangent);
          if (done || s.partial === "hit") {
            front.push(
              svg("circle", "elliptic-hit", {
                cx: fmt(sx(j.hit)),
                cy: fmt(sy(j.hit)),
                r: 0.1,
              }),
            );
          }
          if (done) {
            // The arrow of the latest bounce stays bright. It fades once the next bounce is done.
            const arrow = jumpLine(j.hit, j.land);
            if (i < s.jumps - 1)
              for (const n of arrow) n.classList.add("elliptic-jump--old");
            nodes.push(...arrow);
            front.push(
              svg("circle", "elliptic-land", {
                cx: fmt(sx(j.land)),
                cy: fmt(sy(j.land)),
                r: 0.12,
              }),
              label(j.land, i + 1),
            );
          }
        });
        if (s.commute) {
          const ring = (p: Pt | undefined, who: string, r: number) =>
            p &&
            front.push(
              svg("circle", `elliptic-ring elliptic-ring--${who}`, {
                cx: fmt(sx(p)),
                cy: fmt(sy(p)),
                r,
              }),
            );
          ring(jumps[1]?.land, "me", 0.3);
          ring(jumps[2]?.land, "you", 0.3);
          ring(jumps[4]?.land, "me", 0.3);
          ring(jumps[4]?.land, "you", 0.42);
        }
        nodes.push(
          ...front,
          svg("circle", "elliptic-start", {
            cx: fmt(sx(start)),
            cy: fmt(sy(start)),
            r: 0.16,
          }),
          label(start, 0),
        );
      }
      root.replaceChildren(...nodes);
    };

    // Drag point 0 along the curve.
    let dragging = false;
    const toMaths = (e: PointerEvent): Pt | null => {
      const ctm = root.getScreenCTM?.();
      if (!ctm) return null;
      const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(
        ctm.inverse(),
      );
      return { x: p.x, y: -p.y };
    };
    root.addEventListener("pointerdown", (e) => {
      if (
        !(e.target instanceof Element) ||
        !e.target.classList.contains("elliptic-start")
      )
        return;
      dragging = true;
      cancelAnimationFrame(frame);
      root.setPointerCapture?.(e.pointerId);
      e.preventDefault();
    });
    root.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const p = toMaths(e);
      if (!p) return;
      const s = stateAt(current);
      if (s.phase === "before") paramBefore = paramOf(curve, p);
      else paramAfter = paramOf(curve, p);
      paint(s, null);
    });
    const stop = () => {
      dragging = false;
    };
    root.addEventListener("pointerup", stop);
    root.addEventListener("pointercancel", stop);

    return {
      render(step) {
        if (host.firstChild === null) host.append(plot);
        const previous = current;
        current = Math.min(
          Math.max(Math.trunc(step) || 0, 0),
          stepIds.length - 1,
        );
        cancelAnimationFrame(frame);
        const s = stateAt(current);

        // Only the forward step into `move` glides. Every other change snaps.
        if (
          current === MOVE_INDEX &&
          previous === MOVE_INDEX - 1 &&
          !reducedMotion()
        ) {
          const from = startParam(stateAt(previous));
          const to = startParam(s);
          const t0 = performance.now();
          const tick = (now: number): void => {
            const t = progressAt(now - t0, GLIDE_MS);
            paint(s, from + (to - from) * easeInOut(t));
            if (t < 1) frame = requestAnimationFrame(tick);
          };
          paint(s, from);
          frame = requestAnimationFrame(tick);
          return;
        }
        paint(s, null);
      },
      dispose() {
        cancelAnimationFrame(frame);
        host.replaceChildren();
      },
    };
  },
};
