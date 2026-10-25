import { revealLinesSlide } from "../reveal-lines";

export const stepIds = [
  "intro",
  "mod-4-3",
  "mod-5-3",
  "mod-6-3",
  "mod-7-3",
  "mod-8-3",
] as const;
export type StepId = (typeof stepIds)[number];
export type { RevealSlot as Slot } from "../reveal-lines";

/** Slide 6: headings, then one `mod` line per step. */
export const moduloSlide = revealLinesSlide("modulo", stepIds);
