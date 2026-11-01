import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Nah beieinander auf dem Ring",
  steps: {
    ring: {
      show: {
        heading: "Nah beieinander auf dem Ring",
        ringLabel:
          "Ein Ring mit den Zahlen von 0 bis 96. Die 96 liegt direkt neben der 0.",
        zone0: "Bit 0",
        zone1: "Bit 1",
        intro:
          "Modulo 97: nach der 96 kommt wieder die 0. Die Zahlen liegen auf einem Ring.",
        nearZero:
          "73 bis 96 und 0 bis 24 liegen nah bei 0. Alle sind höchstens 24 Schritte von der 0 entfernt.",
        nearHalf:
          "25 bis 72 liegen nah bei 48. Alle sind höchstens 24 Schritte von der 48 entfernt. 48 ist ungefähr die Hälfte von 97.",
        zoneNote:
          "Näher an 0: das steht für Bit 0. Näher an 48: das steht für Bit 1. Ein Bit ist eine Zahl, die nur 0 oder 1 sein kann.",
      },
      speak: `
        - Die **Uhr** von vorhin, nur mit 97 Zahlen
        - 96 und 0 sind **Nachbarn**
      `,
      read: `
        Modulo 97 bilden die Zahlen von 0 bis 96 einen Ring, so wie die Zahlen auf einer Uhr.
        Nach der 96 kommt wieder die 0.
      `,
    },
    "near-zero": {
      speak: `
        - 73 bis 96 und 0 bis 24: alle **nah bei 0**
        - Abstand zählt auf dem Ring, nicht auf dem Zahlenstrahl
      `,
      read: "Die Zahlen 73 bis 96 und 0 bis 24 liegen nah bei 0, weil sich der Ring schließt: höchstens 24 Schritte sind es bis zur 0.",
    },
    "near-half": {
      speak: `
        - 48 ist ungefähr die **Hälfte** von 97
        - 25 bis 72: höchstens 24 Schritte von der 48 entfernt
      `,
      read: "48 liegt ungefähr gegenüber der 0. Auch hier gibt es eine Nachbarschaft: 25 bis 72 sind höchstens 24 Schritte von der 48 entfernt.",
    },
    zones: {
      speak: `
        - Ein **Bit** ist eine Zahl, die nur 0 oder 1 sein kann
        - Zwei Zonen: nah an 0 = **Bit 0**, nah an 48 = **Bit 1**
        - Ein kleiner Fehler schiebt eine Zahl nur ein Stück: sie bleibt in ihrer **Zone**
        - Das brauchen wir gleich zum Auslesen
      `,
      read: `
        Wir teilen den Ring in zwei Zonen.
        Jede Zone steht für ein Bit. Ein Bit ist eine Zahl, die nur 0 oder 1 sein kann.
        Wer nah an 0 liegt, steht für das Bit 0.
        Wer nah an 48 liegt, steht für das Bit 1.
        Ein kleiner Fehler schiebt eine Zahl nur ein kleines Stück, sie bleibt in ihrer Zone.
      `,
    },
  },
};
