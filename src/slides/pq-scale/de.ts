import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Mehr Unbekannte, mehr Paare",
  steps: {
    n2: {
      show: {
        heading: "Mehr Unbekannte, mehr Möglichkeiten",
        colUnknowns: "Unbekannte",
        colPairs: "mögliche Werte",
        honest:
          "In diesem Workshop gibt es nur 2 Unbekannte: das ist viel zu wenig. Echte Verfahren haben mehrere Hundert.",
      },
      speak: `
        - Jede neue Unbekannte multipliziert die Möglichkeiten mit **97**
        - n Unbekannte: 97 hoch n
        - Zwei: 9 409
      `,
      read: `
        Mit jeder weiteren Unbekannten wächst die Zahl der Möglichkeiten auf das 97-Fache.
        Bei n Unbekannten sind es 97 hoch n.
      `,
    },
    n3: {
      speak: "Drei: knapp eine Million",
      read: "Bei drei Unbekannten sind es 912 673 Möglichkeiten.",
    },
    n10: {
      speak: "Zehn: schon eine Zahl mit 20 Stellen",
      read: "Bei zehn Unbekannten sind es etwa 7 mal 10 hoch 19 Möglichkeiten.",
    },
    n256: {
      speak: `
        - 256 Unbekannte: eine Zahl mit **509 Stellen**
        - Zum Vergleich: im sichtbaren Universum gibt es rund 10 hoch 80 Atome
      `,
      read: "Bei 256 Unbekannten sind es etwa 4 mal 10 hoch 508 Möglichkeiten: eine Zahl mit 509 Stellen.",
    },
    honest: {
      speak: `
        - Ehrlich sein: hier nur **2** Unbekannte, das ist zu klein
        - Echtes ML-KEM: 768 Unbekannte (3 mal 256)
        - Es gibt schlauere Angriffe als Durchprobieren: die Größe wird so gewählt, dass auch sie scheitern
      `,
      read: `
        In diesem Workshop gibt es nur zwei Unbekannte, und das ist viel zu wenig.
        Echte Verfahren haben mehrere Hundert Unbekannte.
        Die Größe der Aufgabe ist ihre Stärke.
      `,
    },
  },
};
