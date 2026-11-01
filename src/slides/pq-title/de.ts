import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Nach dem Quantencomputer",
  steps: {
    main: {
      show: { heading: "Und wenn es Quantencomputer gibt?" },
      speak: `
        - Neuer Teil: **post-quantum**-Kryptografie
        - DH und elliptische Kurven sind heute Standard
        - Frage: Was passiert, wenn jemand einen **Quantencomputer** baut?
        - Ziel: den **Mechanismus** eines neuen Verfahrens verstehen, wieder mit Schulmathe
      `,
      read: `
        Bis hierher hat der Workshop gezeigt, wie zwei Personen über eine offene Leitung einen gemeinsamen Schlüssel erzeugen.
        Jetzt geht es um eine Frage, die in den nächsten Jahren wichtig wird: Was passiert mit diesem Verfahren, wenn es Quantencomputer gibt?
        Und welches Verfahren ersetzt es?
      `,
      cue: "Kurze Pause nach dem Titel.",
    },
  },
};
