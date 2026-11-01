import { HALF, KEY, ROUNDS, ROWS, read, sentIn } from "../../math/lwe";
import { el } from "../dom";
import { partsSlide, slot } from "../pq-parts";
import { createRing, type RingState } from "../pq-ring";
import "./slide.css";

export const stepIds = [
  "row-1",
  "row-2",
  "row-3",
  "row-4",
  "row-5",
  "row-6",
  "row-7",
  "row-8",
  "wire",
  "key",
] as const;
export type StepId = (typeof stepIds)[number];
export type Slot =
  | "heading"
  | "colRound"
  | "colPick"
  | "colBit"
  | "colSent"
  | "colDiff"
  | "colRead"
  | "bandBob"
  | "bandWire"
  | "bandAlice"
  | "keyLabel"
  | "ringLabel"
  | "zone0"
  | "zone1";

/** The rows that show in a step: rows 1 to n. */
const rowsUpTo = (n: number): string[] =>
  ROUNDS.slice(0, n).map((_, i) => `row-${i}`);

const ALL_ROWS = rowsUpTo(ROUNDS.length);

/** Round index of a row step (`row-3` is 2), or null for the other steps. */
const roundOf = (id: StepId): number | null => {
  const m = /^row-(\d+)$/.exec(id);
  return m ? Number(m[1]) - 1 : null;
};

/**
 * Slide: eight rounds give an eight bit key. Only the equations travel.
 * One round per step. The ring shows the difference that Alice reads, the dot is the value Bob aimed at.
 */
export const pqKeySlide = partsSlide<StepId, Slot>({
  id: "pq-key",
  stepIds,
  visible: {
    "row-1": [...rowsUpTo(1), "ring"],
    "row-2": [...rowsUpTo(2), "ring"],
    "row-3": [...rowsUpTo(3), "ring"],
    "row-4": [...rowsUpTo(4), "ring"],
    "row-5": [...rowsUpTo(5), "ring"],
    "row-6": [...rowsUpTo(6), "ring"],
    "row-7": [...rowsUpTo(7), "ring"],
    "row-8": [...rowsUpTo(8), "ring"],
    wire: [...ALL_ROWS, "bands", "ring"],
    key: [...ALL_ROWS, "bands", "keyline", "ring"],
  },
  build({ show, part }) {
    const table = el("div", "pq-key-table");

    const bands = part("bands", el("div", "pq-key-bands"));
    for (const [cls, key] of [
      ["bob", "bandBob"],
      ["wire", "bandWire"],
      ["alice", "bandAlice"],
    ] as const)
      bands.append(
        el("span", `pq-key-band pq-key-band--${cls}`, slot(show, key)),
      );
    table.append(bands);

    const head = el("div", "pq-key-row pq-key-row--head");
    for (const key of [
      "colRound",
      "colPick",
      "colBit",
      "colSent",
      "colDiff",
      "colRead",
    ] as const)
      head.append(
        el("span", `pq-key-cell pq-key-cell--${key}`, slot(show, key)),
      );
    table.append(head);

    const rows: HTMLElement[] = [];
    ROUNDS.forEach((round, i) => {
      const sent = sentIn(round);
      const got = read(sent);
      const row = el("div", "pq-key-row");

      const pick = el("span", "pq-key-cell pq-key-pick");
      ROWS.forEach((_, r) => {
        const sq = el("span", "pq-key-square");
        sq.dataset.on = String(round.pick.includes(r));
        pick.append(sq);
      });

      const sentCell = el("span", "pq-key-cell pq-key-sent");
      for (const n of [sent.cx, sent.cy, sent.rhs])
        sentCell.append(el("span", "pq-key-num", String(n)));

      row.append(
        el("span", "pq-key-cell pq-key-index", String(i + 1)),
        pick,
        el("span", "pq-key-cell pq-key-bit pq-key-bit--bob", String(round.bit)),
        sentCell,
        el("span", "pq-key-cell pq-key-diff", String(got.d)),
        el("span", "pq-key-cell pq-key-bit pq-key-bit--alice", String(got.bit)),
      );
      rows.push(row);
      table.append(part(`row-${i}`, row));
    });

    const keyline = part("keyline", el("div", "pq-key-keyline"));
    keyline.append(
      el("span", "pq-key-keylabel", slot(show, "keyLabel")),
      el("span", "pq-key-keybits", KEY.split("").join(" ")),
    );

    const left = el("div", "pq-key-left");
    left.append(table, keyline);

    const ring = createRing({
      label: slot(show, "ringLabel"),
      zone0: slot(show, "zone0"),
      zone1: slot(show, "zone1"),
    });
    const ringBox = part("ring", el("div", "pq-key-ring"));
    ringBox.append(ring.el);

    const layout = el("div", "pq-key-layout");
    layout.append(left, ringBox);

    return {
      nodes: [layout],
      onStep(id) {
        const round = roundOf(id);
        rows.forEach((row, i) => {
          row.dataset.current = String(i === round);
        });
        const state: RingState =
          round === null
            ? { pointer: null, zones: true, marks: [], center: "" }
            : (() => {
                const r = ROUNDS[round];
                const d = r ? read(sentIn(r)).d : 0;
                return {
                  pointer: d,
                  zones: true,
                  marks: [(r?.bit ?? 0) * HALF],
                  center: String(d),
                };
              })();
        ring.set(state);
      },
    };
  },
});
