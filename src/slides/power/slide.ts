import { revealLinesSlide } from "../reveal-lines";

export const stepIds = ["intro", "power-2", "power-3", "power-4"] as const;
export type StepId = (typeof stepIds)[number];
export type { RevealSlot as Slot } from "../reveal-lines";

/** Slide 10: power as repeated multiplication. */
export const powerSlide = revealLinesSlide("power", stepIds);
