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
        **Kommutativ** ist ein Fachwort und bedeutet nur: Die Reihenfolge ist egal.
        Bei 2 + 3 und 3 + 2 kommt dasselbe heraus.
        Wir schauen jetzt, wie das bei Potenzen aussieht: erst hoch 2 und dann hoch 4, oder erst hoch 4 und dann hoch 2.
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
        Wir starten mit "8 hoch 2, das Ganze hoch 4".
        Das heißt: Nimm die Zahl "8 hoch 2" und multipliziere sie viermal mit sich selbst.
      `,
    },
    "product-of-powers": {
      show: { line: "8^2 * 8^2 * 8^2 * 8^2 =" },
      speak: `
        - achtHochZwei mal achtHochZwei mal achtHochZwei mal achtHochZwei
        - und acht hoch zwei: die acht zweimal mit sich selbst multiplizieren
      `,
      read: `
        Ausgeschrieben sind das vier mal die Zahl "8 hoch 2", miteinander multipliziert.
        Und "8 hoch 2" ist ja einfach 8 mal 8.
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
        Wir ersetzen jede "8 hoch 2" durch 8 * 8.
        Beim Multiplizieren sind Klammern egal, wir dürfen sie also weglassen.
      `,
    },
    "no-brackets": {
      show: {
        line: "8 * 8 * 8 * 8 * 8 * 8 * 8 * 8 =",
      },
      speak: `
        - oder auch anders setzen
      `,
      read: `
        Ohne Klammern stehen da acht Achten, alle miteinander multipliziert.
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
        Dieselben acht Achten können wir auch anders zusammenfassen: zweimal vier Achten.
        Vier Achten miteinander multipliziert ist "8 hoch 4".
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
        Zweimal "8 hoch 4" miteinander multipliziert, das ist "8 hoch 4, das Ganze hoch 2".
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
        Wir haben also gezeigt: "8 hoch 2, hoch 4" ist dasselbe wie "8 hoch 4, hoch 2".
        Es ist egal, ob du zuerst hoch 2 rechnest und dann hoch 4, oder umgekehrt.
        Beide Wege führen zu acht Achten, die miteinander multipliziert werden.

        Das gilt auch, wenn wir am Ende modulo rechnen.
        Streng bewiesen haben wir das hier nicht, es soll nur die Idee zeigen.
        Genau diese Idee steckt im Schlüsseltausch.
      `,
    },
  },
};
