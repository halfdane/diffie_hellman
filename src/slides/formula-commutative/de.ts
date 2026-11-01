import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Die Formel (gemeinsamer Schlüssel)",
  steps: {
    main: {
      show: { formula: "f(a) = g^a mod p" },
      speak: `
        - deswegen sieht die Formel aus wie sie aussieht
        - alice und bob einigen sich auf gleiches g und p
        - hoch a: damit die beiden den gemeinsamen Schlüssel berechnen können
        - Modulo macht das ganze sicher wenn sie ihre Zwischenergebnisse austauschen
      `,
      read: `
        Jetzt wird klar, warum die Formel so aussieht: **f(a) = g^a mod p**.

        - Alice und Bob einigen sich auf dieselben Zahlen g und p. Die dürfen alle kennen.
        - Jeder wählt seine eigene geheime Zahl a.
        - "Hoch a" sorgt dafür, dass beide am Ende denselben gemeinsamen Schlüssel ausrechnen können, egal in welcher Reihenfolge.
        - "Modulo p" sorgt dafür, dass es sicher bleibt, wenn sie ihre Zwischenergebnisse austauschen.
      `,
    },
  },
};
