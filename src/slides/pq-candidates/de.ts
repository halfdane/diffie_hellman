import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Wie viele Paare passen noch?",
  steps: {
    all: {
      show: {
        heading: "Wie viele Paare passen noch?",
        canvasLabel:
          "Ein Feld aus 97 mal 97 Zellen. Mit jeder Gleichung bleiben weniger Zellen markiert, am Ende vier.",
        xAxis: "x",
        yAxis: "y",
        counter: "Passende Paare:",
        tolerance: "Fehler",
        noteAll: "Alle 97 mal 97 Paare sind noch möglich.",
        noteLast: "Vier Paare passen gleich gut. Welches ist das echte?",
      },
      speak: `
        - Wir probieren **alle** Paare durch: **9 409** Stück
        - Jede Gleichung streicht die Paare, die sie **nicht** erfüllen, auch mit erlaubtem Fehler
      `,
      read: `
        Wer das Geheimnis finden will, probiert alle 9 409 Paare durch.
        Jede Gleichung streicht die Paare, die sie nicht erfüllen, auch wenn ein Fehler bis 5 erlaubt ist.
      `,
    },
    eq1: {
      speak: `
        - Gleichung 1, Fehler bis 5 erlaubt: noch **1 067** Paare
        - Der Fehler macht die Probe **großzügig**: viele falsche Paare bleiben stehen
      `,
      read: `
        Nach der ersten Gleichung bleiben 1 067 Paare übrig.
        Weil ein Fehler bis 5 erlaubt ist, besteht ein falsches Paar die Probe leichter.
      `,
    },
    eq2: {
      speak: "Gleichung 2: noch **121** Paare",
      read: "Nach der zweiten Gleichung bleiben 121 Paare übrig.",
    },
    eq3: {
      speak: "Gleichung 3: noch **14** Paare",
      read: "Nach der dritten Gleichung bleiben 14 Paare übrig.",
    },
    eq4: {
      speak: `
        - Gleichung 4: noch **4** Paare
        - Alle vier passen **gleich gut**: man kann nicht sagen, welches das echte ist
        - Der Fehler macht das Geheimnis **unscharf**
        - Mit weiteren Gleichungen würde es eindeutig, aber bei mehr Unbekannten bleiben sehr viele Paare
      `,
      read: `
        Nach der vierten Gleichung bleiben 4 Paare übrig.
        Alle vier passen gleich gut, und man kann nicht sagen, welches das echte ist.
        Der Fehler macht das Geheimnis unscharf.
        Mit weiteren Gleichungen würde es eindeutig, bei mehr Unbekannten bleiben aber sehr viele Paare.
      `,
    },
  },
};
