import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Elliptische Kurven",
  steps: {
    main: {
      show: { heading: "Elliptische Kurven" },
      speak: `
        - Genug Zeit für **elliptische Kurven**?
        - Dies DH Formel von eben ist **überholt**
        - das DH-Prinzip nicht: kommutative Einwegfunktion 
      `,
      read: ``,
    },
  },
};
