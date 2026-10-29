import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Die Formel (Einwegfunktion)",
  steps: {
    main: {
      show: { formula: "f(a) = g^a mod p" },
      speak: `
        - **g hoch a modulo p**
        - in die eine Richtung leicht, und die andere Richtung sehr, sehr schwer
        - Genau die Einwegfunktion, die wir gesucht haben
        - Den Modulo-Teil kennen wir jetzt; als Nächstes: **Potenzrechnung**
      `,
      read: `
        Die Formel **f(a) = g^a mod p** beschreibt die Funktion, die wir gesucht haben.
        Du setzt a ein, berechnest g hoch a und bildest davon den Rest bei der Division durch p.
        Diese Rechnung ist vorwärts gut machbar.

        Die schwierige Aufgabe ist die Umkehrung: Selbst wenn du g, p und das Ergebnis kennst, 
        ist es sehr aufwendig, a zu finden.
        Das funktioniert nur mit passend gewählten, sehr großen Parametern.
        Unsere kleinen Zahlen im Workshop zeigen die Idee, bieten aber keine echte Sicherheit.

        Den Modulo-Teil haben wir uns angesehen.
        Als Nächstes schauen wir uns genauer an, was Potenzieren bedeutet.
      `,
    },
  },
};
