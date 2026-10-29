import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Die Formel",
  steps: {
    main: {
      show: { formula: "f(a) = g^a mod p" },
      speak: `
        - **f**: der Name der Funktion
        - **a**: die Zahl, die ich reinstecke (z.B. meine Geheimzahl für {shop} oder Bonds Koordinaten). Dasselbe a steht rechts vom Gleichheitszeichen
        - Rechts steht, wie man das Ergebnis berechnet: **g hoch a modulo p**
        - **g** = Generator. Was das heißt, lassen wir weg. Für uns: eine kleine Zahl wie 3, 5 oder 16
        - **p** = Primzahl: eine sehr, sehr große. Sie braucht noch besondere Eigenschaften, für uns reicht: große Zahl
        - Das nehmen wir genüsslich auseinander.
      `,
      read: `
        Das ist die Formel von Diffie und Hellman: **f(a) = g^a mod p**.
        Sie sieht gefährlich aus, lässt sich aber Schritt für Schritt verstehen.
        Wir nehmen sie in ihre Einzelteile auseinander:

        - **f** ist der Name der Funktion.
        - **a** ist die Zahl, die du in die Funktion steckst. Sie steht in den Klammern und noch einmal rechts vom Gleichheitszeichen. Zum Beispiel ist das deine Geheimzahl für {shop}.
        - Rechts vom Gleichheitszeichen steht, wie das Ergebnis berechnet wird: g hoch a, modulo p.
        - **g** steht für *Generator*. Was das genau bedeutet, brauchen wir hier nicht. Für uns reicht: g ist eine kleine Zahl, zum Beispiel 3, 5 oder 16.
        - **p** ist eine *Primzahl*, und zwar eine sehr, sehr große. In der Praxis muss sie noch besondere Eigenschaften haben. Für uns reicht: p ist eine große Zahl.

        Was "hoch" und "modulo" bedeuten, sehen wir uns als Nächstes an.
      `,
    },
  },
};
