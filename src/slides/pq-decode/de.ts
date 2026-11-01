import type { SlideText } from "../../content/types";
import { pqWords } from "../pq-words-de";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "3. Alice liest das Bit aus",
  steps: {
    receive: {
      show: {
        ...pqWords,
        heading: "3. Alice liest das Bit aus",
        ringLabel:
          "Ein Ring mit den Zahlen von 0 bis 96, in zwei Zonen für Bit 0 und Bit 1 geteilt",
        zone0: "Bit 0",
        zone1: "Bit 1",
        capReceive:
          "Alice hat Bobs Gleichung. Ihr Geheimnis x = 4, y = 7 kennt nur sie.",
        capInsert:
          "Sie setzt x und y in die linke Seite ein und rechnet modulo 97.",
        capDiff:
          "Dann zieht sie das Ergebnis von der rechten Seite ab: das ist die Differenz.",
        capRing:
          "Die Differenz liegt in der Zone für Bit 1. Alice liest eine 1.",
        capOther:
          "Hätte Bob das Bit 0 versteckt, läge die Differenz nahe bei 0. Alice läse eine 0.",
      },
      speak: `
        - Alice hat Bobs Gleichung: 84, 17 und **27**
        - Ihr Vorteil: sie kennt **x und y**
      `,
      read: "Alice hat Bobs Gleichung bekommen. Sie hat einen Vorteil: Sie kennt x und y.",
    },
    insert: {
      speak: `
        - x = 4 und y = 7 **einsetzen**
        - 84 mal 4 + 17 mal 7 = 455, Rest **67**
      `,
      read: "Sie setzt x = 4 und y = 7 in die linke Seite ein: 84 mal 4 plus 17 mal 7 ist 455, und der Rest modulo 97 ist 67.",
    },
    diff: {
      speak: `
        - Rechte Seite minus linke Seite: 27 - 67 = -40
        - Modulo 97: **57**
        - Ohne Fehler und ohne Bit wäre das 0
      `,
      read: `
        Jetzt zieht sie das Ergebnis von der rechten Seite ab: 27 minus 67 ist minus 40, und modulo 97 ist das 57.
        Ohne Bit und ohne Fehler wäre die Differenz 0.
      `,
    },
    ring: {
      speak: `
        - 57 auf dem Ring: **nah bei 48**, also Bit **1**
        - Der Fehler (+9) schiebt die Zahl um neun Stück, aber die **Zone** bleibt
      `,
      read: `
        Die 57 liegt auf dem Ring nah bei 48, also in der Zone für Bit 1.
        Der Fehler hat die Zahl um neun Stück verschoben, aber nicht aus der Zone heraus.
        Alice liest eine 1: genau das Bit, das Bob versteckt hat.
      `,
    },
    other: {
      speak: `
        - Zur Probe: hätte Bob **0** versteckt: rechte Seite 76, Differenz **9**
        - Nah bei 0, also Bit 0
      `,
      read: "Zur Probe: Hätte Bob das Bit 0 versteckt, wäre die rechte Seite 76 und die Differenz 9. Das liegt nah bei 0, also liest Alice eine 0.",
    },
  },
};
