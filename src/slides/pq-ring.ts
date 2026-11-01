/**
 * The ring of residues 0..96 as an SVG: ticks, two zones (bit 0 and bit 1) and a pointer.
 * Built once. `set` only changes attributes, so the pointer can glide with a CSS transition.
 */
import { HALF, Q } from "../math/lwe";

const NS = "http://www.w3.org/2000/svg";

export interface RingState {
  /** Residue the pointer shows, or null for no pointer. */
  pointer: number | null;
  /** Shade the two zones. */
  zones: boolean;
  /** Residues that get a marker dot. */
  marks: readonly number[];
  /** Text in the middle. */
  center: string;
}

export interface RingText {
  label: string;
  zone0: string;
  zone1: string;
}

export interface Ring {
  el: SVGSVGElement;
  set(state: RingState): void;
}

const R_TICK_OUT = 100;
const R_TICK_IN = 91;
const R_MARK = 80;
const R_ZONE_OUT = 70;
const R_ZONE_IN = 42;
const R_LABEL = 114;
const R_NEEDLE_FROM = 28;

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

const fmt = (v: number): string => String(Math.round(v * 100) / 100);

/** Angle of a residue in radians: 0 at the top, clockwise. */
const angle = (v: number): number => (v / Q) * 2 * Math.PI - Math.PI / 2;
const at = (v: number, r: number): [number, number] => [
  Math.cos(angle(v)) * r,
  Math.sin(angle(v)) * r,
];

/** A ring sector from residue `from` to `to` (to > from), between two radii. */
function sector(from: number, to: number, rIn: number, rOut: number): string {
  const [x1, y1] = at(from, rOut);
  const [x2, y2] = at(to, rOut);
  const [x3, y3] = at(to, rIn);
  const [x4, y4] = at(from, rIn);
  const large = to - from > Q / 2 ? 1 : 0;
  return `M${fmt(x1)},${fmt(y1)}A${rOut},${rOut} 0 ${large} 1 ${fmt(x2)},${fmt(y2)}L${fmt(x3)},${fmt(y3)}A${rIn},${rIn} 0 ${large} 0 ${fmt(x4)},${fmt(y4)}Z`;
}

export function createRing(text: RingText): Ring {
  const root = svg("svg", "pq-ring", {
    viewBox: "-130 -130 260 260",
    role: "img",
    "aria-label": text.label,
  });

  // Zone 0 reaches 24.5 values to both sides of 0, zone 1 sits around 48.
  const edge = (Q - 1) / 4 + 0.5;
  const zones = svg("g", "pq-ring-zones");
  zones.dataset.shown = "false";
  zones.append(
    svg("path", "pq-ring-zone pq-ring-zone--0", {
      d: sector(Q - edge, Q + edge, R_ZONE_IN, R_ZONE_OUT),
    }),
    svg("path", "pq-ring-zone pq-ring-zone--1", {
      d: sector(edge, Q - edge, R_ZONE_IN, R_ZONE_OUT),
    }),
  );
  const zoneLabel = (cls: string, v: number, s: string) => {
    const [x, y] = at(v, (R_ZONE_IN + R_ZONE_OUT) / 2);
    const t = svg("text", `pq-ring-zone-label ${cls}`, {
      x: fmt(x),
      y: fmt(y),
      "font-size": 13,
    });
    t.textContent = s;
    return t;
  };
  zones.append(
    zoneLabel("pq-ring-zone-label--0", 0, text.zone0),
    zoneLabel("pq-ring-zone-label--1", HALF, text.zone1),
  );

  const ticks = svg("g", "pq-ring-ticks");
  const long = new Set([0, 24, HALF, 72]);
  for (let v = 0; v < Q; v++) {
    const [x1, y1] = at(v, long.has(v) ? R_TICK_IN - 5 : R_TICK_IN);
    const [x2, y2] = at(v, R_TICK_OUT);
    ticks.append(
      svg("line", "pq-ring-tick", {
        x1: fmt(x1),
        y1: fmt(y1),
        x2: fmt(x2),
        y2: fmt(y2),
      }),
    );
  }

  const labels = svg("g", "pq-ring-labels");
  for (const v of [0, 24, HALF, 72]) {
    const [x, y] = at(v, R_LABEL);
    const t = svg("text", "pq-ring-label", {
      x: fmt(x),
      y: fmt(y),
      "font-size": 14,
    });
    t.textContent = String(v);
    labels.append(t);
  }

  const marks = svg("g", "pq-ring-marks");
  const centerText = svg("text", "pq-ring-center", {
    x: 0,
    y: 6,
    "font-size": 20,
  });

  const pointer = svg("g", "pq-ring-pointer");
  pointer.dataset.shown = "false";
  pointer.append(
    svg("line", "pq-ring-needle", {
      x1: 0,
      y1: -R_NEEDLE_FROM,
      x2: 0,
      y2: -R_TICK_IN,
    }),
    svg("circle", "pq-ring-head", { cx: 0, cy: -R_TICK_IN, r: 6 }),
  );

  root.append(zones, ticks, labels, marks, pointer, centerText);

  return {
    el: root,
    set(state) {
      zones.dataset.shown = String(state.zones);
      if (state.pointer === null) {
        pointer.dataset.shown = "false";
        delete pointer.dataset.value;
        pointer.removeAttribute("style");
      } else {
        pointer.dataset.shown = "true";
        pointer.dataset.value = String(state.pointer);
        pointer.style.transform = `rotate(${fmt((state.pointer / Q) * 360)}deg)`;
      }
      marks.replaceChildren(
        ...state.marks.map((v) => {
          const [x, y] = at(v, R_MARK);
          return svg("circle", "pq-ring-mark", {
            cx: fmt(x),
            cy: fmt(y),
            r: 3.2,
          });
        }),
      );
      centerText.textContent = state.center;
    },
  };
}
