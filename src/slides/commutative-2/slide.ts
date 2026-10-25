import type { SlideModule } from "../define";
import { el, math } from "../dom";
import "./slide.css";

export const stepIds = [
  "intro",
  "equal",
  "heads",
  "alice",
  "bob",
  "swap",
  "result",
] as const;
export type StepId = (typeof stepIds)[number];
export type Slot = "heading" | "headAlice" | "headBob";

// Okabe-Ito blue and orange. Safe for red-green colour blindness. The people are also labelled by text and column.
const A = (tex: string) => `\\textcolor{#0072B2}{${tex}}`;
const B = (tex: string) => `\\textcolor{#D55E00}{${tex}}`;

/** Language-neutral maths. Alice's secret is 4, Bob's secret is 5, the base is 3. */
const TEX = {
  chainStart: `(3^{${A("4")}})^{${B("5")}}`,
  chainFull: `(3^{${A("4")}})^{${B("5")}} = 3^{${A("4")} \\cdot ${B("5")}} = 3^{${B("5")} \\cdot ${A("4")}} = (3^{${B("5")}})^{${A("4")}}`,
  ownAlice: `3^{${A("4")}}`,
  ownBob: `3^{${B("5")}}`,
  finalAlice: `(3^{${B("5")}})^{${A("4")}}`,
  finalBob: `(3^{${A("4")}})^{${B("5")}}`,
  equals: "=",
} as const;

type Part =
  | "chain-start"
  | "chain-full"
  | "head-alice"
  | "head-bob"
  | "own-alice"
  | "own-bob"
  | "recv-alice"
  | "recv-bob"
  | "final-alice"
  | "final-equals"
  | "final-bob";

/** Which parts are visible per step. This table is the whole behaviour of the slide. */
const VISIBLE: Record<StepId, readonly Part[]> = {
  intro: ["chain-start"],
  equal: ["chain-full"],
  heads: ["chain-full", "head-alice", "head-bob"],
  alice: ["chain-full", "head-alice", "head-bob", "own-alice"],
  bob: ["chain-full", "head-alice", "head-bob", "own-alice", "own-bob"],
  swap: [
    "chain-full",
    "head-alice",
    "head-bob",
    "own-alice",
    "own-bob",
    "recv-alice",
    "recv-bob",
  ],
  result: [
    "chain-full",
    "head-alice",
    "head-bob",
    "own-alice",
    "own-bob",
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
    const formula = (name: Part, tex: string) =>
      part(name, math(tex, "commutative-2-formula"));

    const board = el("div", "commutative-2-board");
    board.append(
      part("head-alice", el("div", "commutative-2-head", show.headAlice ?? "")),
      part("head-bob", el("div", "commutative-2-head", show.headBob ?? "")),
      formula("own-alice", TEX.ownAlice),
      formula("own-bob", TEX.ownBob),
      formula("recv-alice", TEX.ownBob),
      formula("recv-bob", TEX.ownAlice),
      formula("final-alice", TEX.finalAlice),
      formula("final-equals", TEX.equals),
      formula("final-bob", TEX.finalBob),
    );

    const chain = el("div", "commutative-2-chain");
    chain.append(
      formula("chain-start", TEX.chainStart),
      formula("chain-full", TEX.chainFull),
    );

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
