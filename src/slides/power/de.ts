import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Potenzrechnung",
  steps: {
    intro: {
      show: { heading: "Potenzrechnung" },
      speak:
        "**Potenzieren**: eine Zahl mehrfach mit sich selbst multiplizieren.",
      read: `
        Eine Potenz ist eine kurze Schreibweise für wiederholte Multiplikation.
        Statt dieselbe Zahl immer wieder aufzuschreiben, notierst du, wie oft sie als Faktor vorkommt.
      `,
    },
    "power-2": {
      show: { line: "8^2 = 8 * 8" },
      speak: "**8 hoch 2** bedeutet: zwei Achten miteinander multiplizieren.",
      read: `
        Bei 8 hoch 2 ist die 8 zweimal ein Faktor: 8 * 8.
        Die kleine hochgestellte 2 gibt an, wie oft die 8 mit sich selbst multipliziert wird.
      `,
    },
    "power-3": {
      show: { line: "8^3 = 8 * 8 * 8" },
      speak: "Bei **hoch 3** sind es drei Achten",
      read: `
        Bei 8 hoch 3 kommt eine dritte 8 als Faktor dazu: 8 * 8 * 8.
        Die Hochzahl zählt die Faktoren.
      `,
    },
    "power-4": {
      show: { line: "8^4 = 8 * 8 * 8 * 8" },
      speak: "Und bei **hoch 4** sind es vier Achten.",
      read: `
        Das Muster geht weiter: 8 hoch 4 bedeutet vier Achten miteinander zu multiplizieren.
        Allgemein steht die Hochzahl dafür, wie oft die Basis als Faktor vorkommt.
      `,
    },
  },
};
