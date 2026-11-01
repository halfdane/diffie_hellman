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
      read: `
        Die Formel von eben ist in der Praxis überholt.
        Das Prinzip dahinter ist es nicht: Eine Einwegfunktion, bei der die Reihenfolge egal ist.

        Browser nutzen heute meist elliptische Kurven.
        Wie das aussieht, zeigen wir jetzt.
      `,
    },
  },
};
