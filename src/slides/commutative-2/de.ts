import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Kommutativ: Alice und Bob",
  steps: {
    intro: {
      show: {
        heading: "Kommutativ -> Idee für Schlüsseltausch",
        headAlice: "ALICE (4)",
        headBob: "BOB (5)",
      },
      speak: `
        - Diesen Beweisansatz kann man auch mit 3, 4 und 5 machen
        - das sind also zwei gleiche Zahlen
        - wie kann man das zum Schlüsseltausch nutzen?
      `,
      read: ``,
    },
    heads: {
      speak: `
        - Alice wählt die geheime Zahl **4**, Bob die geheime Zahl **5**
        - Die **3** ist die gemeinsame Ausgangszahl
        - die hat sich einer von beiden ausgesucht
        - Ziel bleibt: ein gemeinsamer Schlüssel
      `,
      read: `      `,
    },
    alice: {
      speak: `
        - Alice wendet ihre geheime Zahl an: **3 hoch 4**
        - Dieses **Zwischenergebnis** gibt sie später weiter
      `,
      read: `
      `,
    },
    bob: {
      speak: `
        - Bob macht dasselbe mit seiner geheimen Zahl: **3 hoch 5**
        - Auch dieses **Zwischenergebnis** wird weitergegeben
        - Die Zwischenergebnisse sind verschieden 
      `,
      read: `      `,
    },
    swap: {
      speak: `
        - Sie tauschen **Zwischenergebnisse**, nicht ihre geheimen Zahlen
        - Jede Seite potenziert das erhaltene Ergebnis mit der eigenen geheimen Zahl
        - Alice rechnet hoch 4, Bob hoch 5
      `,
      read: `      `,
    },
    result: {
      speak: `
        - Alice: **(3 hoch 5) hoch 4**; Bob: **(3 hoch 4) hoch 5**
        - Gleicher Wert: die Reihenfolge von 4 und 5 ändert das Produkt nicht
        - Gemeinsamer Schlüssel berechnet, aber nicht direkt übertragen
        - So ist das unsicher, aber wie eben gesehen: modulo kann die Potenzierung sicher machen
      `,
      read: `      `,
    },
  },
};
