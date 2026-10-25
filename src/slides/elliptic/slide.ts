import { easeInOut, progressAt, reducedMotion } from "../anim";
import type { SlideModule } from "../define";
import { el } from "../dom";
import { formula } from "../formula-markup";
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
  type Start,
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
  | "meFirst"
  | "youFirst"
  | "modLabel";

const NS = "http://www.w3.org/2000/svg";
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
    "font-size": 0.45,
    x: fmt(sx(p) + 0.18),
    y: fmt(sy(p) - 0.18),
  });
  t.textContent = String(n);
  return t;
}

/** Modulo view: residues 0..p-1, drawn with y up. Units are residues. */
const MOD_PAD = 5;
const mx = (p: ModPt) => p.x;
const my = (p: ModPt) => P_MOD - 1 - p.y;

function modArrow(from: ModPt, to: ModPt, old: boolean): SVGElement[] {
  const x1 = mx(from);
  const y1 = my(from);
  const dx = mx(to) - x1;
  const dy = my(to) - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const gap = 2.6;
  const ex = mx(to) - ux * gap;
  const ey = my(to) - uy * gap;
  const head = 2.4;
  const cls = old ? " elliptic-mod-jump--old" : "";
  return [
    svg("line", `elliptic-mod-jump${cls}`, {
      x1: fmt(x1 + ux * gap),
      y1: fmt(y1 + uy * gap),
      x2: fmt(ex),
      y2: fmt(ey),
    }),
    svg("path", `elliptic-mod-arrow${cls}`, {
      d: `M${fmt(ex + ux * head)},${fmt(ey + uy * head)}L${fmt(ex - uy * head * 0.5)},${fmt(ey + ux * head * 0.5)}L${fmt(ex + uy * head * 0.5)},${fmt(ey - ux * head * 0.5)}z`,
    }),
  ];
}

function modLabel(p: ModPt, n: number): SVGTextElement {
  const t = svg("text", "elliptic-mod-label", {
    "font-size": 5,
    x: fmt(mx(p) + 2),
    y: fmt(my(p) - 2),
  });
  t.textContent = String(n);
  return t;
}

/**
 * Dev only: `?curve=a,b,x,upper|lower` replaces the fixed curve and start, to try values.
 * The slider and drag values are printed to the console in dev builds for the same reason.
 */
function fixedSetting(): typeof SAFE {
  if (!import.meta.env.DEV) return SAFE;
  const raw = new URLSearchParams(location.search).get("curve");
  const [a, b, x, half] = raw?.split(",") ?? [];
  const n = [a, b, x].map(Number);
  if (n.length !== 3 || !n.every(Number.isFinite)) return SAFE;
  const curve = {
    a: Math.round(n[0] as number),
    b: Math.round(n[1] as number),
  };
  // The modulo view needs integer a, b and a start on the curve modulo 97. Take the first good one.
  const mod =
    modPoints(curve).find((p) => modChain(curve, p, 5).length === 5) ??
    SAFE.mod;
  return {
    curve: { a: n[0] as number, b: n[1] as number },
    start: { x: n[2] as number, half: half === "lower" ? "lower" : "upper" },
    mod,
  };
}

function logSetting(c: Curve, p: Pt): void {
  if (!import.meta.env.DEV) return;
  const half = p.y < 0 ? "lower" : "upper";
  console.info(`elliptic: ?curve=${fmt(c.a)},${fmt(c.b)},${fmt(p.x)},${half}`);
}

const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
const MAX_MOD_JUMPS = 5;

/** Slide 17: bouncing along an elliptic curve. Built by hand in SVG, no graph library. */
export const ellipticSlide: SlideModule<StepId, Slot> = {
  id: "elliptic",
  stepIds,
  create(host, text) {
    const show = text.steps.curve.show ?? {};
    const end = text.steps.commute.show ?? {};
    const fixed = fixedSetting();
    const fixedParam = startParam(fixed.curve, fixed.start);

    // Inputs of the slide before `move`. `render` is pure in (step, inputs).
    // The sliders start at the fixed curve, so nothing jumps at `move` when they were not touched.
    const curve: Curve = { ...fixed.curve };
    let dragged: number | null = null;
    let current = 0;
    let frame = 0;

    const plot = el("div", "elliptic-plot");
    const root = svg("svg", "elliptic-svg", {
      viewBox: `${-LIM} ${-LIM} ${2 * LIM} ${2 * LIM}`,
      role: "img",
      "aria-label": show.plotLabel ?? "",
    });
    const modRoot = svg("svg", "elliptic-mod-svg", {
      viewBox: `${-MOD_PAD} ${-MOD_PAD} ${P_MOD - 1 + 2 * MOD_PAD} ${P_MOD - 1 + 2 * MOD_PAD}`,
      role: "img",
      "aria-label": text.steps["mod-space"].show?.modLabel ?? "",
    });
    const equation = formula(show.equation ?? "", "elliptic-equation");
    plot.append(root, modRoot, equation);

    // The modulo view uses the fixed curve only: it is independent of the slider inputs.
    const modCurve = fixed.curve;
    const modAll = modPoints(modCurve);
    const modStart = fixed.mod;
    const modJumps = modChain(modCurve, modStart, MAX_MOD_JUMPS);

    const legend = el("div", "elliptic-legend");
    legend.append(
      el("p", "elliptic-legend-line", end.meFirst ?? ""),
      el("p", "elliptic-legend-line", end.youFirst ?? ""),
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
        paint(stateAt(current));
        logSetting(curve, pointAt(curve, beforeParam()));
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
        : { c: fixed.curve, u: fixedParam });

    const paint = (s: StepState, glide?: { c: Curve; u: number }): void => {
      const { c, u } = setting(s, glide);
      const nodes: SVGElement[] = [
        svg("line", "elliptic-axis", { x1: -LIM, y1: 0, x2: LIM, y2: 0 }),
        svg("line", "elliptic-axis", { x1: 0, y1: -LIM, x2: 0, y2: LIM }),
        ...curvePaths(c).map((d) => svg("path", "elliptic-curve", { d })),
      ];
      // The formula belongs to the sliders: both go when the curve becomes fixed.
      controls.hidden = !s.sliders;
      equation.hidden = !s.sliders;
      legend.dataset.shown = String(s.commute);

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
              svg("circle", "elliptic-hit", {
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
        const startDot = svg("circle", "elliptic-start", {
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
        svg("line", "elliptic-mod-axis", {
          x1: -1,
          y1: last + 1,
          x2: last + 1,
          y2: last + 1,
        }),
        svg("line", "elliptic-mod-axis", {
          x1: -1,
          y1: -1,
          x2: -1,
          y2: last + 1,
        }),
        ...modAll.map((p) =>
          svg("circle", "elliptic-mod-dot", { cx: mx(p), cy: my(p), r: 0.8 }),
        ),
      ];
      const front: SVGElement[] = [];
      const shown = modJumps.slice(0, s.jumps);
      shown.forEach((j, i) => {
        nodes.push(...modArrow(j.from, j.land, i < shown.length - 1));
        front.push(
          svg("circle", "elliptic-mod-land", {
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
            svg(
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
        svg("circle", "elliptic-mod-start", {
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
      if (dragging) logSetting(curve, pointAt(curve, beforeParam()));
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

        // Only the forward step into `move` glides: the curve morphs to the fixed curve
        // and point 0 slides to its fixed place. Every other change snaps.
        if (
          current === MOVE_INDEX &&
          previous === MOVE_INDEX - 1 &&
          !reducedMotion()
        ) {
          const from = setting(stateAt(previous));
          const to = setting(s);
          const t0 = performance.now();
          const at = (t: number) => ({
            c: { a: lerp(from.c.a, to.c.a, t), b: lerp(from.c.b, to.c.b, t) },
            u: lerp(from.u, to.u, t),
          });
          const tick = (now: number): void => {
            const t = progressAt(now - t0, GLIDE_MS);
            paint(s, t < 1 ? at(easeInOut(t)) : undefined);
            if (t < 1) frame = requestAnimationFrame(tick);
          };
          paint(s, at(0));
          frame = requestAnimationFrame(tick);
          return;
        }
        paint(s);
      },
      dispose() {
        cancelAnimationFrame(frame);
        host.replaceChildren();
      },
    };
  },
};
