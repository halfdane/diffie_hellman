import { FIRST_ROUND, ROWS } from "../../math/lwe";
import { el } from "../dom";
import { formula } from "../formula-markup";
import { box, partsSlide, slot } from "../pq-parts";
import "./slide.css";

export const stepIds = ["roles", "one", "two", "three", "done"] as const;
export type StepId = (typeof stepIds)[number];
export type Slot =
  | "heading"
  | "tagPublic"
  | "tagSecret"
  | "wireTitle"
  | "s1Title"
  | "s1Secret"
  | "s1Wire"
  | "s2Title"
  | "s2Secret"
  | "s2Wire"
  | "s3Title"
  | "s3Result"
  | "doneText";

const BIT = FIRST_ROUND.bit;

/** Slide: the three steps of the exchange between Alice and Bob, from the top down. */
export const pqOverviewSlide = partsSlide<StepId, Slot>({
  id: "pq-overview",
  stepIds,
  visible: {
    roles: ["head"],
    one: ["head", "s1", "w1"],
    two: ["head", "s1", "w1", "s2", "w2"],
    three: ["head", "s1", "w1", "s2", "w2", "s3"],
    done: ["head", "s1", "w1", "s2", "w2", "s3", "done"],
  },
  build({ show, part }) {
    const tag = (kind: "public" | "secret") =>
      slot(show, kind === "public" ? "tagPublic" : "tagSecret");
    const place = <T extends HTMLElement>(
      node: T,
      row: number,
      col: number,
    ): T => {
      node.style.gridRow = String(row);
      node.style.gridColumn = String(col);
      return node;
    };
    const step = (title: string, ...children: HTMLElement[]) => {
      const card = el("div", "pq-overview-card");
      card.append(el("h3", "pq-overview-title", title), ...children);
      return card;
    };
    const wire = (dir: "right" | "left", ...kids: HTMLElement[]) => {
      const w = el("div", "pq-overview-wire");
      w.dataset.dir = dir;
      w.append(...kids, el("span", "pq-overview-arrow"));
      return w;
    };

    const grid = el("div", "pq-overview-grid");
    const heads = el("div", "pq-overview-heads");
    heads.append(
      formula("[a:Alice]", "pq-overview-name"),
      el("span", "pq-overview-wire-title", slot(show, "wireTitle")),
      formula("[b:Bob]", "pq-overview-name"),
    );

    grid.append(
      place(
        part(
          "s1",
          step(
            slot(show, "s1Title"),
            box(
              "secret",
              tag("secret"),
              el("span", "", slot(show, "s1Secret")),
            ),
          ),
        ),
        1,
        1,
      ),
      place(
        part(
          "w1",
          wire(
            "right",
            box(
              "public",
              tag("public"),
              el("span", "", `${ROWS.length} ${slot(show, "s1Wire")}`),
            ),
          ),
        ),
        1,
        2,
      ),
      place(
        part(
          "w2",
          wire(
            "left",
            box("public", tag("public"), el("span", "", slot(show, "s2Wire"))),
          ),
        ),
        2,
        2,
      ),
      place(
        part(
          "s2",
          step(
            slot(show, "s2Title"),
            box(
              "secret",
              tag("secret"),
              el("span", "", `${slot(show, "s2Secret")} ${BIT}`),
            ),
          ),
        ),
        2,
        3,
      ),
      place(
        part(
          "s3",
          step(
            slot(show, "s3Title"),
            box(
              "secret",
              tag("secret"),
              el("span", "", `${slot(show, "s3Result")} ${BIT}`),
            ),
          ),
        ),
        3,
        1,
      ),
    );

    const done = part(
      "done",
      el("p", "pq-overview-done", slot(show, "doneText")),
    );
    return { nodes: [part("head", heads), grid, done] };
  },
});
