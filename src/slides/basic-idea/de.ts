import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Grundidee von Diffie-Hellman",
  steps: {
    intro: {
      show: {
        heading: "Grundidee von Diffie-Hellman",
        lead: "Wir benutzen einfach eine Funktion, die zwei Sachen kann:",
        cite: "Whitfield Diffie und Martin Hellman 1976",
      },
      speak: `
        In den siebziger Jahren des letzten Jahrhunderts haben zwei Mathematiker, Diffie und Hellman,
        sich mit genau diesem Problem beschäftigt. Und eine Lösung gefunden, die diese zwei Eigenschaften hat:
      `,
    },
    "one-way": {
      show: {
        oneWay:
          "In die eine Richtung ist sie einfach, in die andere Richtung sehr, sehr schwer (Einweg-Funktion)",
      },
      speak: `
        sie soll in die eine Richtung leicht sein, und in die andere Richtung sehr, sehr schwer.
        Für mich ist beispielsweise Addition, also Plus-Rechnen, nicht so schwer, und die andere Richtung, als Minus,
        ist auch nicht so wahnsinnig schwer.
        Anders sieht's aus beim Mal-Rechnen: das bekomme ich auch noch ganz gut hin,
        aber Teilen ist schon richtig schwer - das konnte ich nie so richtig.

        Für Computer ist das natürlich beides ganz leicht, aber es gibt Sachen, die sind auch für Computer schwer,
        und genau darum geht's gleich.
        Das nennt sich dann Einwegfunktion, und offenbar gibt's sogar einige Bundesländer wo sowas schon in der Schule
        drankommt - davon war mein Mathe-Unterricht jedenfalls weit entfernt.
      `,
      cue: "Das Wort 'Trapdoor' wird nicht mehr benutzt (Entscheidung des Autors).",
    },
    commutative: {
      show: {
        commutative:
          "Wer von uns sie zuerst ausführt ist egal, solange beide sie ausführen (kommutativ)",
      },
      speak: `
        und außerdem soll die funktion Kommutativ sein, es soll also egal sein ob erst {shop} und dann ich sie ausführe,
        oder ob erst ich und dann {shop}. Wie sowas aussehen kann schauen wir uns gleich genauer an.
      `,
    },
  },
};
