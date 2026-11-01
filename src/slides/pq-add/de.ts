import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Gleichungen addieren",
  steps: {
    two: {
      show: {
        heading: "Gleichungen addieren",
        intro:
          "Zwei wahre Gleichungen ergeben addiert wieder eine wahre Gleichung.",
        reduceNote: "108 geteilt durch 97: Rest 11.",
        checkNote: "Die Probe mit x = 4 und y = 7 stimmt.",
      },
      speak: `
        - Zwei Gleichungen von eben, noch **ohne Fehler**
        - Beide stimmen für x = 4, y = 7
      `,
      read: "Hier stehen zwei Gleichungen, die beide für x = 4 und y = 7 stimmen.",
    },
    sum: {
      speak: `
        - Spalte für Spalte **addieren**
        - 31 + 77 = 108, 58 + 12 = 70, 45 + 4 = 49
        - Das ist eine neue Gleichung
      `,
      read: `
        Wir addieren beide Gleichungen Spalte für Spalte.
        Die Zahlen vor x ergeben 108, die vor y ergeben 70 und die rechten Seiten ergeben 49.
      `,
    },
    reduce: {
      speak: `
        - Modulo 97: aus 108 wird **11**
        - Die Gleichung wird kürzer, nicht anders
      `,
      read: "Modulo 97 wird aus der 108 eine 11: Der Rest bei Teilung durch 97.",
    },
    check: {
      speak: `
        - Probe: 11 mal 4 + 70 mal 7 = 534, Rest **49**
        - Stimmt: die Summe ist wieder eine **wahre** Gleichung
        - Das ist die Rechenregel, auf der der Rest beruht
      `,
      read: `
        Wir setzen x = 4 und y = 7 in die neue Gleichung ein: 11 mal 4 plus 70 mal 7 ist 534, und 534 hat modulo 97 den Rest 49.
        Die Summe ist also wieder eine wahre Gleichung.
        Auf dieser Rechenregel baut alles Weitere auf.
      `,
    },
  },
};
