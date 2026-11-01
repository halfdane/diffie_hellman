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
          "92 bis 96 und 0 bis 5 liegen nah bei 0. Alle sind höchstens 5 von der 0 entfernt.",
        nearHalf:
          "43 bis 53 liegen nah bei 48. 48 ist ungefähr die Hälfte von 97.",
        zoneNote:
          "Näher an 0: das steht für Bit 0. Näher an 48: das steht für Bit 1.",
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
        - 92 bis 96 und 0 bis 5: alle **nah bei 0**
        - Abstand zählt auf dem Ring, nicht auf dem Zahlenstrahl
      `,
      read: "92 bis 96 und 0 bis 5 liegen nah bei 0, weil der Ring sich schließt.",
    },
    "near-half": {
      speak: `
        - 48 ist ungefähr die **Hälfte** von 97
        - 43 bis 53: nah bei 48
      `,
      read: "48 liegt ungefähr gegenüber der 0. Auch hier gibt es eine Nachbarschaft: 43 bis 53.",
    },
    zones: {
      speak: `
        - Zwei Zonen: nah an 0 = **Bit 0**, nah an 48 = **Bit 1**
        - Ein kleiner Fehler schiebt eine Zahl nur ein Stück: sie bleibt in ihrer **Zone**
        - Das brauchen wir gleich zum Auslesen
      `,
      read: `
        Wir teilen den Ring in zwei Zonen.
        Wer nah an 0 liegt, steht für das Bit 0.
        Wer nah an 48 liegt, steht für das Bit 1.
        Ein kleiner Fehler schiebt eine Zahl nur ein kleines Stück, sie bleibt in ihrer Zone.
      `,
    },
  },
};
