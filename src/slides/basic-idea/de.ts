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
        In den **70ern** haben Diffie und Hellman genau dieses Problem gelöst.
        Ihre Lösung ist eine Funktion mit **zwei Eigenschaften**.
      `,
      read: `
        Genau dieses Problem haben Whitfield Diffie und Martin Hellman 1976 gelöst.
        Ihre Idee: Man benutzt eine Funktion mit zwei besonderen Eigenschaften.
      `,
    },
    "one-way": {
      show: {
        oneWay:
          "In die eine Richtung ist sie einfach, in die andere Richtung sehr, sehr schwer (Einweg-Funktion)",
      },
      speak: `
        - Plus und Minus: beide nicht so schwer. Mal: geht noch. **Teilen**: für viele schon richtig schwer
        - Für Computer ist das alles leicht, aber es gibt Aufgaben, die auch für sie schwer sind
      `,
      read: `
        Die erste Eigenschaft: Die Funktion ist in die eine Richtung **leicht** und in die andere Richtung **sehr, sehr schwer**.

        Ein Beispiel aus der Schule: Addieren und Subtrahieren sind in beide Richtungen leicht.
        Multiplizieren ist auch noch leicht.
        Dividieren von Hand ist schon mühsamer.

        Für Computer ist das alles leicht.
        Es gibt aber Rechnungen, die auch für Computer in die eine Richtung leicht und in die andere Richtung so aufwendig sind, dass man sie praktisch nicht lösen kann.
        Solche Funktionen heißen **Einwegfunktionen**.
        Genau so eine brauchen wir.
      `,
    },
    commutative: {
      show: {
        commutative:
          "Wer von uns sie zuerst ausführt ist egal, solange beide sie ausführen (kommutativ)",
      },
      speak: `
        - Außerdem **kommutativ**: egal, ob erst {shop} und dann ich, oder erst ich und dann {shop}
        - Wie das aussieht, schauen wir uns gleich genauer an
      `,
      read: `
        Die zweite Eigenschaft: Die Funktion ist **kommutativ**.
        Es ist egal, wer von euch sie zuerst ausführt, solange beide sie ausführen.
        Du und {shop} kommt zum selben Ergebnis, ob erst du dran bist oder erst {shop}.

        Wie das aussehen kann, schauen wir uns gleich genauer an.
      `,
    },
  },
};
