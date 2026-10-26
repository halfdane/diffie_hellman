import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Die Formel",
  steps: {
    main: {
      show: { formula: "f(a) = g^a mod p" },
      speak: `
        Und so sieht die Formel dann aus. So, das war's: ein netter, kurzer Vortrag, schönen Feierabend.
        Nein, natürlich geht's jetzt erst richtig los, denn auch wenn die Formel gefährlich aussieht,
        kann sie doch verstanden werden.
        Wir nehmen die einfach Schritt für Schritt auseinander und schauen uns die Einzelteile an.
        Und dann ist sie auch nicht mehr so schlimm.

        Also, das 'f' hier ist der Name der Funktion.
        Da steckt man eine Zahl rein, das ist hier das 'a' in den Klammern dahinter.
        Das ist auch das gleiche 'a' wie hinter dem Gleichheitszeichen.
        Man steckt also eine Zahl rein, z.B. meine Geheimzahl für {shop}, oder James Bond's Goldschatz-Koordinaten,
        und heraus kommt dann das ergebnis der Funktion.
        Und hier rechts steht dann, wie man das Ergebnis berechnet: g hoch a modulo p.

        Das g steht für Generator - was das genau heißt lassen wir mal weg,
        sonst wird das doch noch eine Mathe-Vorlesung mit abel'schen Gruppen und so.
        Für uns reicht's dass das eine kleine Zahl wie 3, 5 oder 16 ist.

        Und das p steht für Primzahl, und ist genau das: eine sehr, sehr große Primzahl.
        ja okay, die muss auch noch ganz, ganz bestimmte Eigenschaften erfüllen,
        aber für uns reicht aus dass das eine große Zahl ist.

        was es mit dem "hoch" und dem "modulo" genau auf sich hat, schauen wir uns jetzt mal an.
      `,
      cue: "Die Reaktion im Publikum ist meist geschockt oder genervt. Auf die genannten Formelteile zeigen.",
    },
  },
};
