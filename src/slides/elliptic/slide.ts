import { easeInOut, reducedMotion, tween } from "../anim";
import type { SlideModule } from "../define";
import { el, svgEl } from "../dom";
import { formula } from "../formula-markup";
import {
  fmt,
  jumpLine,
  label,
  MOD_PAD,
  modArrow,
  modLabel,
  mx,
  my,
  sx,
  sy,
  tangentLine,
} from "./draw";
import {
  type Curve,
  chain,
  curvePaths,
  defaultParam,
  LIM,
  type Pt,
  paramOf,
  pointAt,
  SAFE,
  type StepId,
  type StepState,
  startParam,
  stateAt,
  stepIds,
} from "./model";
import { type ModPt, modChain, modPoints, P_MOD } from "./modular";
import "./slide.css";

export type { StepId };
export { stepIds };
export type Slot =
  | "equation"
  | "sliderA"
  | "sliderB"
  | "plotLabel"
  | "modLabel";

const GLIDE_MS = 2000;
const MOVE_INDEX = stepIds.indexOf("move");
const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
const MAX_MOD_JUMPS = 5;

/** Slide 17: bouncing along an elliptic curve. Built by hand in SVG, no graph library. */
export const ellipticSlide: SlideModule<StepId, Slot> = {
  id: "elliptic",
  stepIds,
  create(host, text) {
    const show = text.steps.curve.show ?? {};
    const fixedParam = startParam(SAFE.curve, SAFE.start);

    // Inputs of the slide before `move`. `render` is pure in (step, inputs).
    // The sliders start at the fixed curve, so nothing jumps at `move` when they were not touched.
    const curve: Curve = { ...SAFE.curve };
    let dragged: number | null = null;
    let current = 0;
    let stopGlide = (): void => {};

    const plot = el("div", "elliptic-plot");
    const root = svgEl("svg", "elliptic-svg", {
      viewBox: `${-LIM} ${-LIM} ${2 * LIM} ${2 * LIM}`,
      role: "img",
      "aria-label": show.plotLabel ?? "",
    });
    const modRoot = svgEl("svg", "elliptic-mod-svg", {
      viewBox: `${-MOD_PAD} ${-MOD_PAD} ${P_MOD - 1 + 2 * MOD_PAD} ${P_MOD - 1 + 2 * MOD_PAD}`,
      role: "img",
      "aria-label": text.steps["mod-space"].show?.modLabel ?? "",
    });
    const equation = formula(show.equation ?? "", "elliptic-equation");
    plot.append(root, modRoot, equation);

    // The modulo view uses the fixed curve only: it is independent of the slider inputs.
    const modCurve = SAFE.curve;
    const modAll = modPoints(modCurve);
    const modStart = SAFE.mod;
    const modJumps = modChain(modCurve, modStart, MAX_MOD_JUMPS);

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
        paint(stateAt(current));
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

    const beforeParam = (): number => dragged ?? defaultParam(curve);

    /** Curve and point 0 of a state. `glide` overrides both while point 0 moves to its fixed place. */
    const setting = (s: StepState, glide?: { c: Curve; u: number }) =>
      glide ??
      (s.phase === "before"
        ? { c: curve, u: beforeParam() }
        : { c: SAFE.curve, u: fixedParam });

    const paint = (s: StepState, glide?: { c: Curve; u: number }): void => {
      const { c, u } = setting(s, glide);
      const nodes: SVGElement[] = [
        svgEl("line", "elliptic-axis", { x1: -LIM, y1: 0, x2: LIM, y2: 0 }),
        svgEl("line", "elliptic-axis", { x1: 0, y1: -LIM, x2: 0, y2: LIM }),
        ...curvePaths(c).map((d) => svgEl("path", "elliptic-curve", { d })),
      ];
      // The formula belongs to the sliders: both go when the curve becomes fixed.
      controls.hidden = !s.sliders;
      equation.hidden = !s.sliders;

      if (s.start) {
        const start = pointAt(c, u);
        const need = s.jumps + (s.partial === "none" ? 0 : 1);
        const jumps = chain(c, start, need);
        const newerTangent = (i: number) =>
          i < s.jumps - 1 || s.partial !== "none";
        const front: SVGElement[] = [];
        jumps.forEach((j, i) => {
          const done = i < s.jumps;
          const tangent = tangentLine(j.from, j.slope);
          if (done) tangent.classList.add("elliptic-tangent--old");
          nodes.push(tangent);
          if (done || s.partial === "hit") {
            front.push(
              svgEl("circle", "elliptic-hit", {
                cx: fmt(sx(j.hit)),
                cy: fmt(sy(j.hit)),
                r: 0.1,
              }),
            );
          }
          if (done) {
            // A jump arrow fades with the next key press, as soon as a newer tangent shows.
            const arrow = jumpLine(j.hit, j.land);
            if (newerTangent(i))
              for (const n of arrow) n.classList.add("elliptic-jump--old");
            nodes.push(...arrow);
            front.push(
              svgEl("circle", "elliptic-land", {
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
              svgEl("circle", `elliptic-ring elliptic-ring--${who}`, {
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
        const startDot = svgEl("circle", "elliptic-start", {
          cx: fmt(sx(start)),
          cy: fmt(sy(start)),
          r: 0.16,
        });
        if (s.phase === "before")
          startDot.classList.add("elliptic-start--drag");
        nodes.push(...front, startDot, label(start, 0));
      }
      root.replaceChildren(...nodes);
      paintMod(s);
      plot.dataset.space = s.space;
    };

    const paintMod = (s: StepState): void => {
      const last = P_MOD - 1;
      const nodes: SVGElement[] = [
        svgEl("line", "elliptic-mod-axis", {
          x1: -1,
          y1: last + 1,
          x2: last + 1,
          y2: last + 1,
        }),
        svgEl("line", "elliptic-mod-axis", {
          x1: -1,
          y1: -1,
          x2: -1,
          y2: last + 1,
        }),
        ...modAll.map((p) =>
          svgEl("circle", "elliptic-mod-dot", { cx: mx(p), cy: my(p), r: 0.8 }),
        ),
      ];
      const front: SVGElement[] = [];
      const shown = modJumps.slice(0, s.jumps);
      shown.forEach((j, i) => {
        nodes.push(...modArrow(j.from, j.land, i < shown.length - 1));
        front.push(
          svgEl("circle", "elliptic-mod-land", {
            cx: mx(j.land),
            cy: my(j.land),
            r: 1.5,
          }),
          modLabel(j.land, i + 1),
        );
      });
      if (s.commute) {
        const ring = (p: ModPt | undefined, who: string, r: number) =>
          p &&
          front.push(
            svgEl(
              "circle",
              `elliptic-ring elliptic-mod-ring elliptic-ring--${who}`,
              {
                cx: mx(p),
                cy: my(p),
                r,
              },
            ),
          );
        ring(shown[1]?.land, "me", 3.5);
        ring(shown[2]?.land, "you", 3.5);
        ring(shown[4]?.land, "me", 3.5);
        ring(shown[4]?.land, "you", 5);
      }
      front.push(
        svgEl("circle", "elliptic-mod-start", {
          cx: mx(modStart),
          cy: my(modStart),
          r: 1.9,
        }),
        modLabel(modStart, 0),
      );
      modRoot.replaceChildren(...nodes, ...front);
    };

    // Drag point 0 along the curve. Only before `move`: afterwards the start is fixed.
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
        !e.target.classList.contains("elliptic-start--drag")
      ) {
        return;
      }
      dragging = true;
      root.setPointerCapture?.(e.pointerId);
      e.preventDefault();
    });
    root.addEventListener("pointermove", (e) => {
      if (!dragging || stateAt(current).phase !== "before") return;
      const p = toMaths(e);
      if (!p) return;
      dragged = paramOf(curve, p);
      paint(stateAt(current));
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
        stopGlide();
        const s = stateAt(current);

        // Only the forward step into `move` glides: the curve morphs to the fixed curve
        // and point 0 slides to its fixed place. Every other change snaps.
        if (
          current === MOVE_INDEX &&
          previous === MOVE_INDEX - 1 &&
          !reducedMotion()
        ) {
          const from = setting(stateAt(previous));
          const to = setting(s);
          const at = (t: number) => ({
            c: { a: lerp(from.c.a, to.c.a, t), b: lerp(from.c.b, to.c.b, t) },
            u: lerp(from.u, to.u, t),
          });
          stopGlide = tween(GLIDE_MS, (t) =>
            paint(s, t < 1 ? at(easeInOut(t)) : undefined),
          );
          return;
        }
        paint(s);
      },
      dispose() {
        stopGlide();
        host.replaceChildren();
      },
    };
  },
};
