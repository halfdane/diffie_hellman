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
        Erinnerst du dich? Der Schlüsseltausch braucht zwei Zutaten: eine Einwegfunktion (vorwärts leicht, rückwärts schwer) und die Kommutativität.
        Ein Quantencomputer greift die erste Zutat an, die Einwegfunktion.
      `,
    },
    old: {
      show: { line: "g^a mod p:  für Quantencomputer nicht mehr schwer" },
      speak: `
        - Die Formeln von vorhin sind **nicht quantensicher**: g hoch a modulo p
        - Ein Quantencomputer kann sie rückwärts rechnen und findet **a**
        - Dasselbe gilt für elliptische Kurven
      `,
      read: `
        Die Rechnung g hoch a modulo p ist nicht quantensicher.
        Ein Quantencomputer kann sie rückwärts rechnen und findet die geheime Zahl a.
        Für elliptische Kurven gilt dasselbe.
        Die Einwegfunktion ist dann keine mehr.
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
