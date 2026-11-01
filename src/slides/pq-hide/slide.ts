import { combine, HALF, hide, ROUNDS, ROWS } from "../../math/lwe";
import { el } from "../dom";
import { formula } from "../formula-markup";
import { box, equationRow, num, partsSlide, slot } from "../pq-parts";
import "./slide.css";

export const stepIds = ["sum", "bit", "shift", "both", "send"] as const;
export type StepId = (typeof stepIds)[number];
export type Slot =
  | "heading"
  | "tagPublic"
  | "tagSecret"
  | "bitLabel"
  | "bit0"
  | "bit1"
  | "toAlice"
  | "capSum"
  | "capBit"
  | "capShift"
  | "capBoth"
  | "capSend";

const ROUND = ROUNDS[0];
const BIT = ROUND?.bit ?? 1;
const SUM = combine(ROWS, ROUND?.pick ?? []);
const HIDDEN = hide(SUM, BIT);

/** Slide: Bob adds 0 or 48 to the right side. The sender sees only one number. */
export const pqHideSlide = partsSlide<StepId, Slot>({
  id: "pq-hide",
  stepIds,
  visible: {
    sum: ["eq", "base", "cap-sum"],
    bit: ["eq", "base", "bit", "cap-bit"],
    shift: ["eq", "hidden", "bit", "shift", "cap-shift"],
    both: ["both", "cap-both"],
    send: ["eq", "hidden", "bit", "frame", "wire", "cap-send"],
  },
  build({ show, part }) {
    const stage = el("div", "pq-hide-stage");

    const main = equationRow(SUM.cx, SUM.cy, "");
    const swap = el("span", "pq-swap");
    swap.append(
      part("base", num(SUM.rhs)),
      part("hidden", num(HIDDEN.rhs, "pq-hide-hidden")),
    );
    main.rhs.replaceChildren(swap);
    const eq = part("eq", main.row);
    eq.classList.add("pq-hide-main");

    const frame = part("frame", el("div", "pq-hide-frame"));
    frame.dataset.kind = "public";
    frame.append(el("span", "pq-tag", slot(show, "tagPublic")));

    const both = part("both", el("div", "pq-hide-both"));
    for (const b of [0, 1] as const) {
      const eqb = equationRow(SUM.cx, SUM.cy, hide(SUM, b).rhs);
      const line = el("div", "pq-hide-both-line");
      line.append(
        el("span", "pq-hide-both-label", slot(show, b === 0 ? "bit0" : "bit1")),
        eqb.row,
      );
      both.append(line);
    }
    stage.append(frame, eq, both);

    const bit = part(
      "bit",
      box(
        "secret",
        slot(show, "tagSecret"),
        el("span", "pq-hide-bit", `${slot(show, "bitLabel")} ${BIT}`),
      ),
    );
    const shift = part(
      "shift",
      formula(
        `${SUM.rhs} + ${HALF} = ${SUM.rhs + HALF} = ${HIDDEN.rhs} mod 97`,
        "pq-hide-shift",
      ),
    );
    const wire = part("wire", el("p", "pq-hide-wire", slot(show, "toAlice")));

    const aside = el("div", "pq-hide-aside");
    aside.append(bit, shift, wire);

    const captions = el("div", "pq-hide-captions");
    const caps: [StepId, Slot][] = [
      ["sum", "capSum"],
      ["bit", "capBit"],
      ["shift", "capShift"],
      ["both", "capBoth"],
      ["send", "capSend"],
    ];
    for (const [id, key] of caps)
      captions.append(
        part(`cap-${id}`, el("p", "pq-hide-text", slot(show, key))),
      );

    return { nodes: [stage, aside, captions] };
  },
});
