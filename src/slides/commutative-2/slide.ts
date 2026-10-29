import type { SlideModule } from "../define";
import { el } from "../dom";
import { formula } from "../formula-markup";
import "./slide.css";

export const stepIds = [
  "intro",
  "heads",
  "alice",
  "bob",
  "swap",
  "result",
] as const;
export type StepId = (typeof stepIds)[number];
export type Slot = "heading" | "headAlice" | "headBob";

// Alice and Bob take their colours from the theme (accent A and B, formula markup [a:] and [b:]).
// They are also labelled by text and by column, so colour is not the only cue.
const A = (x: string) => `[a:${x}]`;
const B = (x: string) => `[b:${x}]`;

/** Language-neutral maths. Alice's secret is 4, Bob's secret is 5, the base is 3. */
const MATH = {
  chain: `(3^{${A("4")}})^{${B("5")}} = (3^{${B("5")}})^{${A("4")}}`,
  ownAlice: `3^{${A("4")}}`,
  ownBob: `3^{${B("5")}}`,
  nequals: "≠",
  finalAlice: `(3^{${B("5")}})^{${A("4")}}`,
  finalBob: `(3^{${A("4")}})^{${B("5")}}`,
  equals: "=",
} as const;

type Part =
  | "chain"
  | "head-alice"
  | "head-bob"
  | "own-alice"
  | "own-bob"
  | "own-not-equals"
  | "recv-alice"
  | "recv-bob"
  | "final-alice"
  | "final-equals"
  | "final-bob";

/** Which parts are visible per step. This table is the whole behaviour of the slide. */
const VISIBLE: Record<StepId, readonly Part[]> = {
  intro: ["chain"],
  heads: ["chain", "head-alice", "head-bob"],
  alice: ["chain", "head-alice", "head-bob", "own-alice"],
  bob: [
    "chain",
    "head-alice",
    "head-bob",
    "own-alice",
    "own-not-equals",
    "own-bob",
  ],
  swap: [
    "chain",
    "head-alice",
    "head-bob",
    "own-alice",
    "own-bob",
    "recv-alice",
    "recv-bob",
  ],
  result: [
    "chain",
    "head-alice",
    "head-bob",
    "own-alice",
    "own-bob",
    "own-not-equals",
    "final-alice",
    "final-equals",
    "final-bob",
  ],
};

/**
 * Slide 12: Alice and Bob agree on a key. The DOM is built once. Steps only change
 * data attributes, so CSS transitions can animate the move between steps.
 */
export const commutative2Slide: SlideModule<StepId, Slot> = {
  id: "commutative-2",
  stepIds,
  create(host, text) {
    const show = text.steps.intro.show ?? {};
    const parts = new Map<Part, HTMLElement>();

    const part = (name: Part, node: HTMLElement): HTMLElement => {
      node.classList.add("commutative-2-part", `commutative-2-part--${name}`);
      node.dataset.part = name;
      node.dataset.shown = "false";
      parts.set(name, node);
      return node;
    };
    const formulaPart = (name: Part, src: string) =>
      part(name, formula(src, "commutative-2-formula"));

    const board = el("div", "commutative-2-board");
    board.append(
      part("head-alice", el("div", "commutative-2-head", show.headAlice ?? "")),
      part("head-bob", el("div", "commutative-2-head", show.headBob ?? "")),
      formulaPart("own-alice", MATH.ownAlice),
      formulaPart("own-bob", MATH.ownBob),
      formulaPart("own-not-equals", MATH.nequals),
      formulaPart("recv-alice", MATH.ownBob),
      formulaPart("recv-bob", MATH.ownAlice),
      formulaPart("final-alice", MATH.finalAlice),
      formulaPart("final-equals", MATH.equals),
      formulaPart("final-bob", MATH.finalBob),
    );

    const chain = el("div", "commutative-2-chain");
    chain.append(formulaPart("chain", MATH.chain));

    return {
      render(step) {
        if (host.firstChild === null) {
          host.append(el("h2", "", show.heading ?? text.title), chain, board);
        }
        const id = stepIds[
          Math.min(Math.max(step, 0), stepIds.length - 1)
        ] as StepId;
        const visible = new Set<Part>(VISIBLE[id]);
        for (const [name, node] of parts)
          node.dataset.shown = String(visible.has(name));
        // Stays true after the swap, so the faded-out values do not fly back in `result`.
        board.dataset.flown = String(
          stepIds.indexOf(id) >= stepIds.indexOf("swap"),
        );
      },
      dispose() {
        host.replaceChildren();
      },
    };
  },
};
