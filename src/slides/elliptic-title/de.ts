import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Elliptische Kurven",
  steps: {
    main: {
      show: { heading: "Elliptische Kurven" },
      speak: `
        So, und jetzt haben wir vielleicht noch ein bisschen Zeit um einen ganz schnellen Blick auf elliptische Kurven zu werfen.
        Denn die ursprüngliche Diffie-Hellman Funktion und fast alles,
        worüber wir in der letzten Stunde gesprochen haben, ist bereits seit mehreren Jahrzehnten veraltet.

        Aber die Grundidee nicht: eine Einweg-Funktion die kommutativ ist.

        Und damit
      `,
      cue: "Optional, je nach verbleibender Zeit.",
    },
  },
};
