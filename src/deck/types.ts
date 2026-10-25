import type { SlideContent } from "../content/types";

/** A mounted slide instance. See specs/01-navigation.md. */
export interface Slide {
  /** Draws the state for a step. Pure in `step`, idempotent. */
  render(step: number): void;
  /** Stops timers, animation frames and listeners. */
  dispose(): void;
}

export type SlideFactory = (host: HTMLElement, content: SlideContent) => Slide;

export interface SlideDef {
  id: string;
  content: SlideContent;
  create: SlideFactory;
}

export const stepCountOf = (def: SlideDef): number => def.content.steps.length;
