import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Modulo: Teilen mit Rest",
  steps: {
    intro: {
      show: {
        heading: "Einwegfunktion: Potenzrechnung mit Modulo",
        subheading: "Modulo: Teilen mit Rest",
      },
      speak: `
        Modulo ist eigentlich nur ein hochtrabender Name für Teilen mit Rest.
        Das haben die allermeisten von uns das letzte mal in der ersten oder zweiten Klasse gemacht,
        also hier eine kleine Erinnerung
      `,
    },
    "mod-4-3": {
      show: { line: "4 mod 3 = 1" },
      speak: `
        wenn man versucht 4 durch 3 zu teilen, dann geht die drei genau einmal rein.
        Aber es bleibt ja noch was übrig: der Rest. Das ist 1
      `,
    },
    "mod-5-3": {
      show: { line: "5 mod 3 = 2" },
      speak:
        "Und in die fünf passt die drei auch nur einmal rein, aber es bleibt mehr übrig, nämlich 2 und bei sechs",
    },
    "mod-6-3": {
      show: { line: "6 mod 3 = 0" },
      speak: `
        ah, in die sechs passt die drei zweimal rein, und zwar glatt. Da bleibt nichts übrig, das heißt der Rest ist 0
      `,
    },
    "mod-7-3": {
      show: { line: "7 mod 3 = 1" },
      speak:
        "und dann geht's so weiter: in die sieben zweimal, und 1 bleibt übrig",
    },
    "mod-8-3": {
      show: { line: "8 mod 3 = 2" },
      speak: `
        bei der 8 bleibt als Rest 2. Und so weiter, und so weiter.
        Und weil das immer wieder von vorne anfängt, wird das auch gerne als Kreis dargestellt.
      `,
    },
  },
};
