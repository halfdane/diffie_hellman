import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Die Formel (Einwegfunktion)",
  steps: {
    main: {
      show: { formula: "f(a) = g^a mod p" },
      speak: `
        g hoch a modulo p. Die Funktion ist also in die eine Richtung leicht, und die andere Richtung sehr, sehr schwer.
        Genau wie wir das am Anfang ja auch wollten.

        Nachdem wir uns mit dem modulo-Teil der Formel beschäftigt haben,
      `,
    },
  },
};
