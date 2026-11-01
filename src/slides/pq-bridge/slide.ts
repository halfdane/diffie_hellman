import { revealLinesSlide } from "../reveal-lines";
import "./slide.css";

export const stepIds = ["intro", "old", "new"] as const;
export type StepId = (typeof stepIds)[number];
export type { RevealSlot as Slot } from "../reveal-lines";

/** Closing of the "why" block: the old one-way function falls, a new one is needed. */
export const pqBridgeSlide = revealLinesSlide("pq-bridge", stepIds);
