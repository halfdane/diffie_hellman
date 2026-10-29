import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Modulo 11 als Uhr",
  steps: {
    clock: {
      show: {
        heading: "Einwegfunktion: Potenzrechnung mit Modulo",
        subheading: "Modulo: Teilen mit Rest",
        center: "ZZ_{/11}",
      },
      speak: `
        - Funktioniert auch für die **11**
        - **Z/11** in der Mitte: alle Zahlen, die bei modulo 11 herauskommen können
      `,
      read: `
        Das funktioniert auch mit anderen Zahlen als der 3, zum Beispiel mit der 11.
        Auf dieser Uhr stehen alle Zahlen, die bei "modulo 11" als Rest herauskommen können: 0 bis 10.
        In der Mitte steht dafür die Schreibweise **Z/11**.
      `,
      cue: "Auf Z/11 in der Mitte zeigen.",
    },
    "hl-7": {
      speak: `
        - 18 mod 11 = **7**: die 11 passt einmal rein, 7 bleiben übrig.
        - Aber auch 29 mod 11 = **7**: die 11 passt zweimal rein, 7 bleiben übrig.
        - oder sogar 40 mod 11 = **7**: die 11 passt dreimal rein, 7 bleiben übrig.
      `,
      read: `
        Ein Beispiel: 18 mod 11.
        Die 11 passt einmal in die 18, und es bleiben 7 übrig.
        Also gilt: 18 mod 11 = 7.
        Auf der Uhr leuchtet die 7.
      `,
    },
    "hl-8": {
      speak: `
        - 19 mod 11 = **8**: die 11 passt einmal rein, 8 bleiben übrig.
        - Aber auch 30 mod 11 = **8**: die 11 passt zweimal rein, 8 bleiben übrig.
        - oder sogar 41 mod 11 = **8**: die 11 passt dreimal rein, 8 bleiben übrig.
      `,
      read: "Weiter geht es mit 19 mod 11 = 8.",
    },
    "hl-9": {
      speak: "20 mod 11 = **9**",
      read: "20 mod 11 = 9.",
    },
    "hl-10": {
      speak: "21 mod 11 = **10**",
      read: `
        21 mod 11 = 10.
        Das ist der größte mögliche Rest: Bei Modulo 11 gibt es nur die Reste 0 bis 10.
      `,
    },
    "hl-0": {
      speak: `
        - 22: die 11 passt zweimal glatt rein, **Rest 0**
        - Und so geht's weiter, immer im **Kreis**
      `,
      read: `
        In die 22 passt die 11 genau zweimal, es bleibt nichts übrig.
        Also gilt: 22 mod 11 = 0.
        Danach fängt es wieder von vorne an.
      `,
    },
    "hl-1": {
      speak: "",
      read: `
        23 mod 11 = 1.
        So geht es immer weiter im Kreis, egal wie groß die Zahl ist.
      `,
    },
  },
};
