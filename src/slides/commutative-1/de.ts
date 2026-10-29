import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Kommutativ",
  steps: {
    intro: {
      show: { heading: "Kommutativ" },
      speak: `
        - **kommutativ** heißt, die Reihenfolge ist egal
        - Das sieht bei Potenzen so aus
      `,
      read: `
        **Kommutativ** bedeutet: Die Reihenfolge einer Operation ändert das Ergebnis nicht.
        Wir prüfen das hier an einem Beispiel mit verschachtelten Potenzen: (8^2)^4 und (8^4)^2.
        Beide ergeben dasselbe, weil sie acht Achter miteinander multiplizieren.

        Das heißt nicht, dass Potenzieren allgemein kommutativ ist.
        Es geht um diese besondere Form: Eine Potenz wird noch einmal potenziert.
      `,
    },
    "power-of-power": {
      show: { line: "(8^2)^4 =" },
      speak: `
        - acht hoch zwei hoch vier
        - eine Zahl viermal mit sich selbst multiplizieren
        - welche Zahl? acht hoch zwei 
      `,
      read: `
        
      `,
    },
    "product-of-powers": {
      show: { line: "8^2 * 8^2 * 8^2 * 8^2 =" },
      speak: `
        - achtHochZwei mal achtHochZwei mal achtHochZwei mal achtHochZwei
        - und acht hoch zwei: die acht zweimal mit sich selbst multiplizieren
      `,
      read: `
      `,
    },
    "grouped-pairs": {
      show: {
        line: "(8 * 8) * (8 * 8) * (8 * 8) * (8 * 8) =",
      },
      speak: `
        - achtMalAcht mal achtMalAcht mal achtMalAcht mal achtMalAcht
        - Klammern darf man beim Multiplizieren weglassen
      `,
      read: `
      `,
      cue: "Rhythmisch vorlesen.",
    },
    "no-brackets": {
      show: {
        line: "8 * 8 * 8 * 8 * 8 * 8 * 8 * 8 =",
      },
      speak: `
        - oder auch anders setzen
      `,
      read: `
      `,
    },
    "grouped-fours": {
      show: {
        line: "(8 * 8 * 8 * 8) * (8 * 8 * 8 * 8) =",
      },
      speak: `
        - achtMalAchtMalAchtMalAcht mal achtMalAchtMalAchtMalAcht
        - jeweils vier gleiche Zahlen (die Achten) miteinander multipliziert
        - also **hoch 4**
      `,
      read: `
      `,
    },
    "product-of-fours": {
      show: { line: "8^4 * 8^4 =" },
      speak: `
        - acht hoch vier mal acht hoch vier
        - zwei gleiche Zahlen (acht hoch vier) miteinander multipliziert
        - also nochmal **hoch 2**
      `,
      read: `
      `,
    },
    swapped: {
      show: { line: "(8^4)^2" },
      speak: `
        - Vergleich: **(8^2)^4 = (8^4)^2**
        - egal ob ich erst acht hoch vier rechne, und dann hoch zwei,
        - oder ob ich mit acht hoch zwei anfange und dann hoch vier nehme
        - funktioniert auch im Modulo-Raum
        - das ist kein allgemeiner Beweis, sondern zeigt die Idee
        - Das ist der Mechanismus für den Schlüsseltausch
      `,
      read: `
      `,
    },
  },
};
