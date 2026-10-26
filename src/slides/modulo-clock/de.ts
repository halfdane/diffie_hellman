import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Modulo 11 als Uhr",
  steps: {
    clock: {
      show: {
        heading: "Einwegfunktion: Potenzrechnung mit Modulo",
        subheading: "Modulo: Teilen mit Rest",
        center: "ZZ_{/11}",
      },
      speak: `
        Das funktioniert auch für andere Zahlen.
        zum beispiel die 11. Und das hier (zeigt auf Z/11) heißt dass hier alle Zahlen zu sehen sind, die bei modulo 11 rauskommen.
      `,
      cue: "Auf Z/11 in der Mitte zeigen.",
    },
    "hl-7": {
      speak:
        "18 modulo 11 wäre z.B. 7, weil die 11 einmal reinpasst und dann 7 übrigbleibt.",
    },
    "hl-8": { speak: "19 modulo 11 ist 8" },
    "hl-9": { speak: "20" },
    "hl-10": { speak: "21" },
    "hl-0": {
      speak: `
        und in die 22 passt die elf dann wieder genau rein und es bleibt nichts übrig.

        Und so geht's dann weiter, immer im Kreis
      `,
    },
    "hl-1": {
      speak: "",
      cue: "Bewusst ohne Text: das Highlight läuft weiter, während wir uns den Exponentialfunktionen zuwenden.",
    },
  },
};
