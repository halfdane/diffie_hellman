import type { StepText } from "../content/types";

/** A mounted slide instance. See specs/01-navigation.md. */
export interface Slide {
  /** Draws the state for a step. Pure in `step`, idempotent. */
  render(step: number): void;
  /** Stops timers, animation frames and listeners. */
  dispose(): void;
}

/** What the deck runtime sees: a slide with its text resolved for one language. */
export interface SlideDef {
  id: string;
  title: string;
  stepIds: readonly string[];
  /** Text per step, in the order of `stepIds`. */
  steps: StepText[];
  create(host: HTMLElement): Slide;
}

export const stepCountOf = (def: SlideDef): number => def.stepIds.length;
