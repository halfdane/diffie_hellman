export interface StepContent {
  /** Named text slots that the slide module renders. */
  show?: Record<string, string>;
  /** Author narration in spoken form. */
  speak: string;
  /** Written text for self-learners. */
  read?: string;
  /** Extra for maths-minded readers. */
  aside?: string;
  /** Stage direction for the author. */
  cue?: string;
}

export interface SlideContent {
  title: string;
  steps: StepContent[];
}
