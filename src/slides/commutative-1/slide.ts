import { revealLinesSlide } from "../reveal-lines";

export const stepIds = [
  "intro",
  "power-of-power",
  "product-of-powers",
  "grouped-pairs",
  "no-brackets",
  "grouped-fours",
  "product-of-fours",
  "swapped",
] as const;
export type StepId = (typeof stepIds)[number];
export type { RevealSlot as Slot } from "../reveal-lines";

/** Slide 11: sketch that exponentiation is commutative, with the base 8. */
export const commutative1Slide = revealLinesSlide("commutative-1", stepIds);
