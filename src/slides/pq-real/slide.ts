import { SIZES } from "../../math/lwe";
import { el } from "../dom";
import { compareTable } from "../pq-compare";
import { partsSlide, slot } from "../pq-parts";
import "./slide.css";

export const stepIds = ["table", "sizes", "block"] as const;
export type StepId = (typeof stepIds)[number];
export type Slot =
  | "heading"
  | "colA"
  | "colB"
  | "label1"
  | "a1"
  | "b1"
  | "label2"
  | "a2"
  | "b2"
  | "label3"
  | "a3"
  | "b3"
  | "label4"
  | "a4"
  | "b4"
  | "barPublic"
  | "barCipher"
  | "barX25519"
  | "blockText"
  | "unitBytes";

const BARS = [
  { key: "barPublic", bytes: SIZES.mlkemPublic },
  { key: "barCipher", bytes: SIZES.mlkemCipher },
  { key: "barX25519", bytes: SIZES.x25519 },
] as const;
const LONGEST = Math.max(...BARS.map((b) => b.bytes));

/** Slide: the toy model next to ML-KEM, and the sizes of the keys (ML-KEM-768 and X25519). */
export const pqRealSlide = partsSlide<StepId, Slot>({
  id: "pq-real",
  stepIds,
  visible: {
    table: ["head", "row1", "row2", "row3", "row4"],
    sizes: ["head", "row1", "row2", "row3", "row4", "bars"],
    block: ["head", "row1", "row2", "row3", "row4", "bars", "block"],
  },
  build(api) {
    const { show, part } = api;
    const table = compareTable(api, 4, "pq-real-table");

    const bars = part("bars", el("div", "pq-real-bars"));
    for (const bar of BARS) {
      const row = el("div", "pq-real-bar");
      row.append(el("span", "pq-real-bar-label", slot(show, bar.key)));
      const track = el("span", "pq-real-bar-track");
      const fill = el("span", "pq-real-bar-fill");
      fill.style.setProperty("--share", String(bar.bytes / LONGEST));
      track.append(fill);
      row.append(
        track,
        el(
          "span",
          "pq-real-bar-value",
          `${bar.bytes} ${slot(show, "unitBytes")}`,
        ),
      );
      bars.append(row);
    }
    const block = part(
      "block",
      el("p", "pq-real-block", slot(show, "blockText")),
    );
    return { nodes: [table, bars, block] };
  },
});
