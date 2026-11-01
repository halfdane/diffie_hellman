import { Q } from "../../math/lwe";
import { el } from "../dom";
import { partsSlide, slot } from "../pq-parts";
import { createRing, type RingState } from "../pq-ring";
import "./slide.css";

export const stepIds = ["ring", "near-zero", "near-half", "zones"] as const;
export type StepId = (typeof stepIds)[number];
export type Slot =
  | "heading"
  | "ringLabel"
  | "zone0"
  | "zone1"
  | "intro"
  | "nearZero"
  | "nearHalf"
  | "zoneNote";

const range = (from: number, to: number): number[] =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i);

/** The two zones of the ring (edge at 24.5): up to 24 steps from 0, or from 48. */
const NEAR_ZERO = [...range(73, 96), ...range(0, 24)];
const NEAR_HALF = range(25, 72);

const STATES: Record<StepId, RingState> = {
  ring: { pointer: null, zones: false, marks: [], center: String(Q) },
  "near-zero": { pointer: null, zones: false, marks: NEAR_ZERO, center: "" },
  "near-half": { pointer: null, zones: false, marks: NEAR_HALF, center: "" },
  zones: { pointer: null, zones: true, marks: [], center: "" },
};

/** Slide: the numbers 0 to 96 on a ring. Near 0 means bit 0, near 48 means bit 1. "Near" is at most 24 steps. */
export const pqDistanceSlide = partsSlide<StepId, Slot>({
  id: "pq-distance",
  stepIds,
  visible: {
    ring: ["intro"],
    "near-zero": ["nearZero"],
    "near-half": ["nearHalf"],
    zones: ["zoneNote"],
  },
  build({ show, part }) {
    const ring = createRing({
      label: slot(show, "ringLabel"),
      zone0: slot(show, "zone0"),
      zone1: slot(show, "zone1"),
    });
    const wrap = el("div", "pq-distance-ring");
    wrap.append(ring.el);

    const side = el("div", "pq-distance-side");
    side.append(
      part("intro", el("p", "pq-distance-text", slot(show, "intro"))),
      part("nearZero", el("p", "pq-distance-text", slot(show, "nearZero"))),
      part("nearHalf", el("p", "pq-distance-text", slot(show, "nearHalf"))),
      part("zoneNote", el("p", "pq-distance-text", slot(show, "zoneNote"))),
    );

    const row = el("div", "pq-distance-row");
    row.append(wrap, side);
    return { nodes: [row], onStep: (id) => ring.set(STATES[id]) };
  },
});
