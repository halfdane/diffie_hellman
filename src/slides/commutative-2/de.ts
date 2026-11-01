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
      read: `
        Dasselbe Spiel geht auch mit anderen Zahlen, zum Beispiel 3, 4 und 5.
        Die Frage ist: Wie können zwei Personen das nutzen, um einen gemeinsamen Schlüssel zu bekommen?
      `,
    },
    heads: {
      speak: `
        - Kryptografen nennen die beiden **Alice** und **Bob**, wer heimlich mitliest heißt **Eve**
        - Alice wählt die geheime Zahl **4**, Bob die geheime Zahl **5**
        - Die **3** ist die gemeinsame Ausgangszahl
        - die hat sich einer von beiden ausgesucht
        - Ziel bleibt: ein gemeinsamer Schlüssel
      `,
      read: `
        In der Kryptografie heißen die beiden Personen traditionell Alice und Bob.
        Wer heimlich mitliest, heißt Eve (von "eavesdropper", Lauscher).

        Alice wählt eine geheime Zahl: die 4.
        Bob wählt ebenfalls eine geheime Zahl: die 5.
        Dazu gibt es eine gemeinsame Ausgangszahl, die 3. Die hat sich einer von beiden ausgesucht und der anderen Person gesagt.
        Das Ziel bleibt: ein gemeinsamer Schlüssel, den niemand sonst kennt.
      `,
    },
    alice: {
      speak: `
        - Alice wendet ihre geheime Zahl an: **3 hoch 4**
        - Dieses **Zwischenergebnis** gibt sie später weiter
      `,
      read: `
        Alice rechnet "3 hoch 4" und bekommt 81.
        Das ist ihr Zwischenergebnis. Es darf jeder sehen.
        Ihre geheime Zahl 4 verrät sie nicht.
      `,
    },
    bob: {
      speak: `
        - Bob macht dasselbe mit seiner geheimen Zahl: **3 hoch 5**
        - Auch dieses **Zwischenergebnis** wird weitergegeben
        - Die Zwischenergebnisse sind verschieden 
      `,
      read: `
        Bob macht dasselbe mit seiner geheimen Zahl: "3 hoch 5" ergibt 243.
        Das ist sein Zwischenergebnis, und es ist ein anderes als das von Alice.
      `,
    },
    swap: {
      speak: `
        - Sie tauschen **Zwischenergebnisse**, nicht ihre geheimen Zahlen
        - Jede Seite potenziert das erhaltene Ergebnis mit der eigenen geheimen Zahl
        - Alice rechnet hoch 4, Bob hoch 5
      `,
      read: `
        Alice und Bob tauschen ihre Zwischenergebnisse aus: 81 und 243.
        Ihre geheimen Zahlen 4 und 5 verraten sie nicht.

        Jetzt nimmt jeder das erhaltene Zwischenergebnis und rechnet mit der eigenen geheimen Zahl weiter.
        Alice rechnet hoch 4, Bob rechnet hoch 5.
      `,
    },
    result: {
      speak: `
        - Alice: **(3 hoch 5) hoch 4**; Bob: **(3 hoch 4) hoch 5**
        - Gleicher Wert: die Reihenfolge von 4 und 5 ändert das Produkt nicht
        - Gemeinsamer Schlüssel berechnet, aber nicht direkt übertragen
        - So ist das unsicher, aber wie eben gesehen: modulo kann die Potenzierung sicher machen
      `,
      read: `
        Alice rechnet "3 hoch 5, das Ganze hoch 4".
        Bob rechnet "3 hoch 4, das Ganze hoch 5".
        Beide bekommen dieselbe Zahl, nämlich 3 hoch 20, das sind 3 486 784 401.
        Das liegt an der Idee von eben: Die Reihenfolge von 4 und 5 ist egal.

        Der gemeinsame Schlüssel ist entstanden, ohne dass er je übertragen wurde.

        So, wie es hier steht, wäre es noch unsicher.
        Eve sieht die 81 und kann leicht herausfinden, dass sie aus "3 hoch 4" entsteht.
        Erst mit Modulo wird es sicher, denn dann gibt es dieses Chaos, das wir vorhin gesehen haben.
      `,
    },
  },
};
