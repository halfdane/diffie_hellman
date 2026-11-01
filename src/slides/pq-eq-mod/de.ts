import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Dasselbe modulo 97",
  steps: {
    field: {
      show: {
        heading: "Dasselbe modulo 97",
        canvasLabel:
          "Ein Feld aus 97 mal 97 Zellen. Jede Gleichung markiert 97 verstreute Zellen. Zwei Gleichungen haben genau eine Zelle gemeinsam.",
        xAxis: "x",
        yAxis: "y",
        question: "Welche Paare (x, y) von 0 bis 96 passen?",
        mod: "mod 97",
        note1:
          "97 Paare passen. Sie liegen verstreut, weil bei 97 wieder von vorn gezählt wird.",
        note2: "Wieder 97 Paare.",
        noteSolution: "Genau ein Paar passt zu beiden: die Lösung.",
      },
      speak: `
        - Gleiches Spiel, aber **modulo 97**: nach der 96 kommt wieder die 0
        - Jede Zahl von 0 bis 96 ist möglich: 97 mal 97 = **9 409** Paare
      `,
      read: `
        Jetzt dasselbe modulo 97.
        x und y können jede Zahl von 0 bis 96 sein.
        Es gibt also 97 mal 97 = 9 409 mögliche Paare.
      `,
    },
    eq1: {
      speak: `
        - Gleichung 1: **97** Paare passen
        - Statt einer Linie: verstreute Punkte, weil die Linie sich um den Kreis **wickelt**
      `,
      read: `
        Die erste Gleichung ist für 97 Paare erfüllt.
        Sie liegen nicht mehr auf einer Linie, weil beim Rechnen modulo 97 wieder von vorn gezählt wird.
      `,
    },
    eq2: {
      speak: "Gleichung 2: wieder 97 Paare",
      read: "Die zweite Gleichung passt ebenfalls zu 97 Paaren.",
    },
    solution: {
      speak: `
        - Genau **ein** gemeinsames Paar: x = 4, y = 7
        - Das wird gleich Alices **Geheimnis**
        - Mit exakten Gleichungen wäre es sofort verraten
      `,
      read: `
        Genau ein Paar passt zu beiden Gleichungen: x = 4 und y = 7.
        Wären die Gleichungen exakt, wäre das Geheimnis sofort verraten.
        Deshalb kommt gleich ein kleiner Fehler ins Spiel.
      `,
    },
  },
};
