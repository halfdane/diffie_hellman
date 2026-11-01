import {
  combine,
  FIRST_ROUND,
  hide,
  mod,
  Q,
  ROWS,
  read,
  SECRET,
} from "../../math/lwe";
import { el } from "../dom";
import { formula } from "../formula-markup";
import { box, captions, equationRow, partsSlide, slot } from "../pq-parts";
import { createRing, type RingState } from "../pq-ring";
import "./slide.css";

export const stepIds = ["receive", "insert", "diff", "ring", "other"] as const;
export type StepId = (typeof stepIds)[number];
export type Slot =
  | "heading"
  | "tagPublic"
  | "tagSecret"
  | "ringLabel"
  | "zone0"
  | "zone1"
  | "capReceive"
  | "capInsert"
  | "capDiff"
  | "capRing"
  | "capOther";

const SUM = combine(ROWS, FIRST_ROUND.pick);
const SENT = hide(SUM, FIRST_ROUND.bit);
const ALT = hide(SUM, FIRST_ROUND.bit === 1 ? 0 : 1);
const READ = read(SENT);
const READ_ALT = read(ALT);
const RAW_LEFT = SENT.cx * SECRET.x + SENT.cy * SECRET.y;

const RING: Record<StepId, RingState> = {
  receive: { pointer: null, zones: false, marks: [], center: "" },
  insert: { pointer: null, zones: false, marks: [], center: "" },
  diff: { pointer: null, zones: false, marks: [], center: "" },
  ring: { pointer: READ.d, zones: true, marks: [], center: String(READ.d) },
  other: {
    pointer: READ_ALT.d,
    zones: true,
    marks: [],
    center: String(READ_ALT.d),
  },
};

/** Slide: Alice puts her secret into the received equation and reads the bit off the difference. */
export const pqDecodeSlide = partsSlide<StepId, Slot>({
  id: "pq-decode",
  stepIds,
  visible: {
    receive: ["eq", "secret", "cap-receive"],
    insert: ["eq", "secret", "left", "cap-insert"],
    diff: ["eq", "secret", "left", "diff", "cap-diff"],
    ring: ["eq", "secret", "left", "diff", "ring", "cap-ring"],
    other: ["eqAlt", "secret", "left", "diffAlt", "ring", "cap-other"],
  },
  build({ show, part }) {
    const ring = createRing({
      label: slot(show, "ringLabel"),
      zone0: slot(show, "zone0"),
      zone1: slot(show, "zone1"),
    });
    const ringBox = part("ring", el("div", "pq-decode-ring"));
    ringBox.append(ring.el);

    const received = el("div", "pq-decode-received");
    const frame = box("public", slot(show, "tagPublic"));
    frame.classList.add("pq-box--overlay");
    received.append(
      frame,
      part("eq", equationRow(SENT.cx, SENT.cy, SENT.rhs).row),
      part("eqAlt", equationRow(ALT.cx, ALT.cy, ALT.rhs).row),
    );

    const secret = part(
      "secret",
      box(
        "secret",
        slot(show, "tagSecret"),
        el("span", "pq-decode-secret", `x = ${SECRET.x},  y = ${SECRET.y}`),
      ),
    );

    const calc = el("div", "pq-decode-calc");
    calc.append(
      part(
        "left",
        formula(
          `${SENT.cx} * ${SECRET.x} + ${SENT.cy} * ${SECRET.y} = ${RAW_LEFT} = ${READ.left} mod ${Q}`,
          "pq-decode-formula",
        ),
      ),
      part(
        "diff",
        formula(
          `${SENT.rhs} - ${READ.left} = ${SENT.rhs - READ.left} = ${READ.d} mod ${Q}`,
          "pq-decode-formula",
        ),
      ),
      part(
        "diffAlt",
        formula(
          `${ALT.rhs} - ${READ_ALT.left} = ${mod(ALT.rhs - READ_ALT.left)} mod ${Q}`,
          "pq-decode-formula",
        ),
      ),
    );

    const caps = captions(part, "pq-decode", [
      { step: "receive", text: slot(show, "capReceive") },
      { step: "insert", text: slot(show, "capInsert") },
      { step: "diff", text: slot(show, "capDiff") },
      { step: "ring", text: slot(show, "capRing") },
      { step: "other", text: slot(show, "capOther") },
    ]);

    const left = el("div", "pq-decode-left");
    left.append(received, secret, calc, caps);
    const row = el("div", "pq-decode-row");
    row.append(left, ringBox);

    return { nodes: [row], onStep: (id) => ring.set(RING[id]) };
  },
});
