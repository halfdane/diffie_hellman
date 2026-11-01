import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Eine neue Einwegfunktion",
  steps: {
    intro: {
      show: { heading: "Wir brauchen eine neue Einwegfunktion" },
      speak: `
        - Das DH-Prinzip hat **zwei** Zutaten: eine Einwegfunktion und die Kommutativität
        - Quantencomputer greifen die **Einwegfunktion** an
      `,
      read: `
        Das Diffie-Hellman-Prinzip braucht eine Einwegfunktion: vorwärts leicht, rückwärts schwer.
        Genau diese Eigenschaft nutzt ein Quantencomputer aus.
      `,
    },
    old: {
      show: { line: "g^a mod p:  die Streifen verraten a" },
      speak: `
        - Potenzieren mit Modulo: Streifenmuster -> **a** wird abgelesen
        - Dasselbe Prinzip gilt für elliptische Kurven
      `,
      read: `
        Bei g hoch a mod p zeigen die Streifen die geheime Zahl a.
        Bei elliptischen Kurven ist es dasselbe Prinzip.
      `,
    },
    new: {
      show: {
        line: "Gleichungen mit kleinem Fehler:  keine solche Abkürzung bekannt",
      },
      speak: `
        - Eine andere Aufgabe: **Gleichungen mit kleinem Fehler**
        - Für sie ist bis heute **kein** schneller Quantenalgorithmus bekannt
        - Das ist ein Stand des Wissens, kein Beweis
      `,
      read: `
        Für Gleichungen mit kleinem Fehler kennt bisher niemand einen schnellen Weg, weder mit normalen Computern noch mit Quantencomputern.
        Das ist ein Stand des Wissens und kein Beweis.
        Auf dieser Aufgabe baut der Rest des Teils auf.
      `,
    },
  },
};
