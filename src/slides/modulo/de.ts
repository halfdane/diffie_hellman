import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Modulo: Teilen mit Rest",
  steps: {
    intro: {
      show: {
        heading: "Einwegfunktion: Potenzrechnung mit Modulo",
        subheading: "Modulo: Teilen mit Rest",
      },
      speak: `
        - **Modulo** = hochtrabender Name für **Teilen mit Rest**
        - Das haben die meisten zuletzt in der ersten oder zweiten Klasse gemacht: kleine Erinnerung
      `,
      read: `
        Modulo ist nur ein anderer Name für **Teilen mit Rest**.
        Das kennst du aus der Grundschule.
        Wir frischen es kurz auf.
      `,
    },
    "mod-4-3": {
      show: { line: "4 mod 3 = 1" },
      speak:
        "4 durch 3: die 3 passt **einmal** rein und 1 bleibt übrig: **Rest 1**.",
      read: `
        Teile 4 durch 3.
        Die 3 passt einmal in die 4, und es bleibt 1 übrig.
        Dieser Rest ist das Ergebnis von "4 mod 3".
        Also gilt: 4 mod 3 = 1.
      `,
    },
    "mod-5-3": {
      show: { line: "5 mod 3 = 2" },
      speak:
        "In die 5 passt die 3 auch nur einmal, aber es bleibt mehr übrig: **Rest 2**.",
      read: `
        In die 5 passt die 3 ebenfalls nur einmal.
        Es bleiben aber 2 übrig.
        Also gilt: 5 mod 3 = 2.
      `,
    },
    "mod-6-3": {
      show: { line: "6 mod 3 = 0" },
      speak:
        "In die 6 passt die 3 **zweimal glatt**: nichts bleibt übrig, **Rest 0**.",
      read: `
        In die 6 passt die 3 zweimal, und zwar glatt.
        Es bleibt nichts übrig, der Rest ist 0.
        Also gilt: 6 mod 3 = 0.
      `,
    },
    "mod-7-3": {
      show: { line: "7 mod 3 = 1" },
      speak: "In die 7 passt die 3 zweimal, **Rest 1**.",
      read: `
        In die 7 passt die 3 zweimal, und es bleibt 1 übrig.
        Also gilt: 7 mod 3 = 1.
      `,
    },
    "mod-8-3": {
      show: { line: "8 mod 3 = 2" },
      speak: `
        - 8 mod 3 = 2, und so weiter
        - Es fängt immer wieder **von vorne** an: darum zeichnet man es gerne als **Kreis**
      `,
      read: `
        Und so geht es weiter: 8 mod 3 = 2.

        Beim Teilen durch **3** ist der Rest immer 0, 1 oder 2.
        Danach fängt es wieder von vorne an: 1, 2, 0, 1, 2, 0 und so weiter.
        Weil sich die Reste so wiederholen, zeichnet man Modulo gerne als Kreis.
        Das sehen wir als Nächstes.
      `,
    },
  },
};
