export interface StepText<Slot extends string = string> {
  /** Named text slots that the slide renders. */
  show?: Partial<Record<Slot, string>>;
  /** Author narration in spoken form. */
  speak: string;
  /** Written text for self-learners. */
  read?: string;
  /** Extra for maths-minded readers. */
  aside?: string;
  /** Stage direction for the author. */
  cue?: string;
}

export interface SlideText<Id extends string, Slot extends string> {
  title: string;
  /** Exactly the step ids the slide declares. */
  steps: Record<Id, StepText<Slot>>;
}

export type Lang = "de";
