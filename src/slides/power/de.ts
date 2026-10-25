import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Potenzrechnung",
  steps: {
    intro: {
      show: { heading: "Potenzrechnung" },
      speak:
        "Machen wir mal weiter mit dem anderen Teil, nämlich der Potenzrechnung. So nennt man das, wenn eine Zahl mit sich selber malgenommen wird",
    },
    "power-2": {
      show: { line: "8^2 = 8 \\cdot 8" },
      speak:
        "Wenn da hoch zwei steht, hat man also zwei achten, die miteinander multipliziert werden",
    },
    "power-3": {
      show: { line: "8^3 = 8 \\cdot 8 \\cdot 8" },
      speak: "bei hoch drei sind das schon drei achten und",
    },
    "power-4": {
      show: { line: "8^4 = 8 \\cdot 8 \\cdot 8 \\cdot 8" },
      speak: "so weiter",
    },
  },
};
