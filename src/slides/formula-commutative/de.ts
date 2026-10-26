import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Die Formel (gemeinsamer Schlüssel)",
  steps: {
    main: {
      show: { formula: "f(a) = g^a mod p" },
      speak: `
        und das ist der grund warum die Formel genauso aussieht wie sie aussieht: hoch a sorgt dafür dass alice und bob
        sich auf einen gemeinsamen key einigen können, und das modulo muss dabei sein damit das ganze sicher ist wenn
        sie ihren ersten teil austauschen.

        Nochmal: Potenzierung für die einigung auf einen gemeinsamen key,
        modulo dafür dass ein Hacker das nicht einfach erraten kann - es ist zu chaotisch.
      `,
      aside: `
        Auch mit Modulo gilt: (g^a mod p)^b mod p = g^(a*b) mod p.
        Deshalb funktioniert die Einigung auf einen gemeinsamen Schlüssel weiterhin.
      `,
    },
  },
};
