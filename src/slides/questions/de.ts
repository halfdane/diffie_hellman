import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Fragen?",
  steps: {
    main: {
      show: { heading: "Fragen?" },
      speak: "Gibt's noch Fragen?",
      cue: "Kann bei Zeitknappheit entfallen.",
    },
  },
};
