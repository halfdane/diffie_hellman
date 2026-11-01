import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "2. Bob addiert Gleichungen",
  steps: {
    rows: {
      show: {
        heading: "2. Bob addiert Gleichungen",
        capRows: "Bob bekommt Alices vier Gleichungen.",
        capPick:
          "Er sucht sich zufällig einige aus: hier die erste, die dritte und die vierte.",
        capSum: "Er addiert sie, Spalte für Spalte.",
        capReduce: "Dann rechnet er modulo 97.",
        capError:
          "Die Fehler der drei Zeilen addieren sich mit. Bob kennt sie nicht, aber sie bleiben klein.",
      },
      speak: `
        - Das sind Alices vier **öffentliche** Gleichungen
        - Bob kennt weder x und y noch die Fehler
      `,
      read: "Bob bekommt Alices vier Gleichungen. Er kennt weder x und y noch die Fehler.",
    },
    pick: {
      speak: `
        - Bob wählt **zufällig** einige Zeilen aus: 1, 3 und 4
        - Andere Auswahl, andere Gleichung
      `,
      read: "Bob sucht sich zufällig einige Zeilen aus, hier die erste, dritte und vierte.",
    },
    sum: {
      speak: `
        - **Spalte für Spalte** addieren
        - Das ist die Rechenregel von vorhin
      `,
      read: "Er addiert die drei Zeilen Spalte für Spalte. Das ist die Rechenregel von vorhin.",
    },
    reduce: {
      speak: `
        - Modulo 97: 211 -> **17**, 173 -> **76**
        - Die 84 bleibt
      `,
      read: "Modulo 97 wird aus 211 die 17 und aus 173 die 76. Die 84 bleibt.",
    },
    error: {
      speak: `
        - Die Fehler addieren sich **mit**: 3 + 2 + 4 = 9
        - Bob sieht sie nicht, aber sie bleiben **klein**
        - Alice liest richtig, solange die Summe unter **24** bleibt: das ist der halbe Weg von 0 zu 48
        - Deshalb wählt Bob nur wenige Zeilen
      `,
      read: `
        Die Fehler der drei Zeilen addieren sich ebenfalls: 3 plus 2 plus 4 ist 9.
        Bob sieht sie nicht, aber sie bleiben klein.
        Alice liest richtig, solange die Summe unter 24 bleibt, dem halben Weg von 0 zu 48.
      `,
      cue: "Der Fehler 9 ist nur für uns sichtbar. Bob kennt ihn nicht.",
    },
  },
};
