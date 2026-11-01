import { mod, Q, ROWS, SECRET } from "../../math/lwe";
import { el } from "../dom";
import { formula } from "../formula-markup";
import { box, equationRow, num, partsSlide, signed, slot } from "../pq-parts";
import "./slide.css";

export const stepIds = ["secret", "rows", "exact", "errors", "public"] as const;
export type StepId = (typeof stepIds)[number];
export type Slot =
  | "heading"
  | "tagPublic"
  | "tagSecret"
  | "capSecret"
  | "capRows"
  | "capExact"
  | "capErrors"
  | "capPublic";

const FIRST = ROWS[0];
const rawLeft = (FIRST?.cx ?? 0) * SECRET.x + (FIRST?.cy ?? 0) * SECRET.y;

/** The formula line under the caption of a step, if there is one. */
const FORMULA: Partial<Record<StepId, string>> = {
  exact: `${FIRST?.cx} * ${SECRET.x} + ${FIRST?.cy} * ${SECRET.y} = ${rawLeft} = ${mod(rawLeft)} mod ${Q}`,
  errors: `${FIRST?.exact} ${FIRST && FIRST.error < 0 ? "-" : "+"} ${Math.abs(FIRST?.error ?? 0)} = ${FIRST?.rhs}`,
};

/** Slide: Alice picks her secret and publishes four equations that it almost solves. */
export const pqAliceSlide = partsSlide<StepId, Slot>({
  id: "pq-alice",
  stepIds,
  visible: {
    secret: ["secret", "cap-secret"],
    rows: ["secret", "rows", "q", "cap-rows"],
    exact: ["secret", "rows", "exact", "cap-exact"],
    errors: ["secret", "rows", "final", "chips", "cap-errors"],
    public: ["secret", "rows", "final", "frame", "cap-public"],
  },
  build({ show, part }) {
    const secret = part(
      "secret",
      box(
        "secret",
        slot(show, "tagSecret"),
        el("div", "pq-alice-secret", `x = ${SECRET.x},  y = ${SECRET.y}`),
      ),
    );

    const list = el("div", "pq-alice-list");
    for (const row of ROWS) {
      const eq = equationRow(row.cx, row.cy, "");
      const swap = el("span", "pq-swap");
      swap.append(
        part("q", num("?", "pq-alice-q")),
        part("exact", num(row.exact)),
        part("final", num(row.rhs, "pq-alice-final")),
      );
      eq.rhs.replaceChildren(swap);
      eq.row.append(part("chips", el("span", "pq-chip", signed(row.error))));
      list.append(part("rows", eq.row));
    }
    const frame = part("frame", el("div", "pq-alice-frame"));
    frame.dataset.kind = "public";
    frame.append(el("span", "pq-tag", slot(show, "tagPublic")));
    const rows = el("div", "pq-alice-rows");
    rows.append(frame, list);

    const captions = el("div", "pq-alice-captions");
    const captionTexts: Record<StepId, string> = {
      secret: slot(show, "capSecret"),
      rows: slot(show, "capRows"),
      exact: slot(show, "capExact"),
      errors: slot(show, "capErrors"),
      public: slot(show, "capPublic"),
    };
    for (const id of stepIds) {
      const cap = el("div", "pq-alice-caption");
      cap.append(el("p", "pq-alice-text", captionTexts[id]));
      const f = FORMULA[id];
      if (f) cap.append(formula(f, "pq-alice-formula"));
      captions.append(part(`cap-${id}`, cap));
    }

    const top = el("div", "pq-alice-top");
    top.append(secret, rows);
    return { nodes: [top, captions] };
  },
});
