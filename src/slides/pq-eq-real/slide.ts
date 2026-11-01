import {
  REAL_EQUATIONS,
  REAL_RANGE,
  SECRET,
  solutionsReal,
} from "../../math/lwe";
import { el } from "../dom";
import { formula } from "../formula-markup";
import { partsSlide, slot } from "../pq-parts";
import "./slide.css";

export const stepIds = ["eq1", "eq2", "solution"] as const;
export type StepId = (typeof stepIds)[number];
export type Slot =
  | "heading"
  | "plotLabel"
  | "xAxis"
  | "yAxis"
  | "note1"
  | "note2"
  | "noteSolution";

const NS = "http://www.w3.org/2000/svg";
const N = REAL_RANGE;

function svg<K extends keyof SVGElementTagNameMap>(
  tag: K,
  cls: string,
  attrs: Record<string, string | number> = {},
): SVGElementTagNameMap[K] {
  const node = document.createElementNS(NS, tag);
  if (cls) node.setAttribute("class", cls);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
}

/** y points up: the cell (x, y) sits at (x, N - y) in SVG coordinates. */
const py = (y: number): number => N - y;

/** `2 * x + y = 15` as formula markup. */
const equationText = (cx: number, cy: number, rhs: number): string =>
  `${cx === 1 ? "" : `${cx} * `}x + ${cy === 1 ? "" : `${cy} * `}y = ${rhs}`;

/** Slide: one equation with two unknowns has many solutions, two equations have one. */
export const pqEqRealSlide = partsSlide<StepId, Slot>({
  id: "pq-eq-real",
  stepIds,
  visible: {
    eq1: ["eq1"],
    eq2: ["eq1", "eq2"],
    solution: ["eq1", "eq2", "solution"],
  },
  build({ show, part }) {
    const board = svg("svg", "pq-eq-real-board", {
      viewBox: `-1.6 -1.2 ${N + 2.8} ${N + 3}`,
      role: "img",
      "aria-label": slot(show, "plotLabel"),
    });
    const dots = svg("g", "pq-eq-real-backdrop");
    for (let x = 0; x <= N; x++)
      for (let y = 0; y <= N; y++)
        dots.append(
          svg("circle", "pq-eq-real-dot", { cx: x, cy: py(y), r: 0.09 }),
        );

    const axes = svg("g", "pq-eq-real-axes");
    axes.append(
      svg("line", "pq-eq-real-axis", {
        x1: -0.7,
        y1: N + 0.7,
        x2: N + 0.7,
        y2: N + 0.7,
      }),
      svg("line", "pq-eq-real-axis", {
        x1: -0.7,
        y1: N + 0.7,
        x2: -0.7,
        y2: -0.7,
      }),
    );
    const axisLabel = (x: number, y: number, key: string) => {
      const t = svg("text", "pq-eq-real-axis-label", {
        x,
        y,
        "font-size": 0.9,
      });
      t.textContent = slot(show, key);
      return t;
    };
    axes.append(
      axisLabel(N + 0.9, N + 1.6, "xAxis"),
      axisLabel(-1.4, -0.9, "yAxis"),
    );

    const layer1 = part("eq1", svg("g", "pq-eq-real-layer"));
    for (const [x, y] of solutionsReal(REAL_EQUATIONS[0]))
      layer1.append(
        svg("circle", "pq-eq-real-one", { cx: x, cy: py(y), r: 0.32 }),
      );
    const layer2 = part("eq2", svg("g", "pq-eq-real-layer"));
    for (const [x, y] of solutionsReal(REAL_EQUATIONS[1]))
      layer2.append(
        svg("rect", "pq-eq-real-two", {
          x: x - 0.28,
          y: py(y) - 0.28,
          width: 0.56,
          height: 0.56,
        }),
      );
    const hit = part("solution", svg("g", "pq-eq-real-layer"));
    hit.append(
      svg("circle", "pq-eq-real-ring-halo", {
        cx: SECRET.x,
        cy: py(SECRET.y),
        r: 0.85,
      }),
      svg("circle", "pq-eq-real-ring", {
        cx: SECRET.x,
        cy: py(SECRET.y),
        r: 0.85,
      }),
    );
    board.append(dots, axes, layer1, layer2, hit);

    const side = el("div", "pq-eq-real-side");
    const line = (
      key: string,
      marker: "one" | "two",
      eq: number,
      note: string,
    ) => {
      const item = el("div", "pq-eq-real-item");
      item.append(
        el("span", `pq-eq-real-marker pq-eq-real-marker--${marker}`),
        formula(
          equationText(
            REAL_EQUATIONS[eq]?.cx ?? 0,
            REAL_EQUATIONS[eq]?.cy ?? 0,
            REAL_EQUATIONS[eq]?.rhs ?? 0,
          ),
          "pq-eq-real-equation",
        ),
        el("p", "pq-eq-real-note", slot(show, note)),
      );
      return part(key, item);
    };
    const answer = el("div", "pq-eq-real-item pq-eq-real-item--answer");
    answer.append(
      formula(`x = ${SECRET.x},  y = ${SECRET.y}`, "pq-eq-real-equation"),
      el("p", "pq-eq-real-note", slot(show, "noteSolution")),
    );
    side.append(
      line("eq1", "one", 0, "note1"),
      line("eq2", "two", 1, "note2"),
      part("solution", answer),
    );

    const row = el("div", "pq-eq-real-row");
    row.append(board, side);
    return { nodes: [row] };
  },
});
