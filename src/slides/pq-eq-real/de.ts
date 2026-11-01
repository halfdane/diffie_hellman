import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Gleichungen mit zwei Unbekannten",
  steps: {
    eq1: {
      show: {
        heading: "Gleichungen mit zwei Unbekannten",
        plotLabel:
          "Ein Raster aus Zahlenpaaren. Die Paare einer Gleichung liegen auf einer Linie. Zwei Linien treffen sich in genau einem Punkt.",
        xAxis: "x",
        yAxis: "y",
        note1: "Alle Paare (x, y), für die das stimmt.",
        note2: "Alle Paare für die zweite Gleichung.",
        noteSolution: "Nur ein Paar passt zu beiden.",
      },
      speak: `
        - Zwei Unbekannte: **x** und **y**
        - **Eine** Gleichung hat viele passende Paare, zum Beispiel (0, 15), (4, 7), (7, 1)
        - Alle liegen auf einer Linie
      `,
      read: `
        Eine Gleichung mit zwei Unbekannten hat viele Lösungen.
        Jedes Paar (x, y), das passt, ist ein Punkt im Raster.
        Alle diese Punkte liegen auf einer Linie.
      `,
      cue: "Schulwissen: nicht lange verweilen.",
    },
    eq2: {
      speak: `
        - Eine **zweite** Gleichung, eine zweite Linie
        - Das kennt ihr aus der Schule: Gleichungssystem
      `,
      read: "Die zweite Gleichung hat ebenfalls viele Lösungen, die auf einer zweiten Linie liegen.",
    },
    solution: {
      speak: `
        - Die Linien treffen sich in **einem** Punkt: x = 4, y = 7
        - Zwei Gleichungen reichen für zwei Unbekannte
      `,
      read: `
        Die beiden Linien treffen sich in genau einem Punkt.
        Dieses Paar passt zu beiden Gleichungen: x = 4 und y = 7.
      `,
    },
  },
};
