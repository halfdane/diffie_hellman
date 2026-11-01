import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Gleichungen mit kleinem Fehler",
  steps: {
    exact: {
      show: {
        heading: "Gleichungen mit kleinem Fehler",
        captionExact:
          "So sähen vier exakte Gleichungen aus. Mit zwei davon findet jeder x und y.",
        captionErrors:
          "Jede rechte Seite ist um höchstens 5 verschoben: zwischen -5 und +5.",
        captionUnknown:
          "Von außen sieht man nur die Zahlen, nicht die Fehler. Welches Paar (x, y) steckt dahinter?",
        chipLabel: "Fehler",
      },
      speak: `
        - Vier Gleichungen, alle **exakt** für x = 4, y = 7
        - Mit zwei davon ist das Geheimnis sofort **verraten**
      `,
      read: `
        Das sind vier exakte Gleichungen.
        Zwei davon reichen, um x und y auszurechnen.
      `,
    },
    "error-1": {
      speak: `
        - Zur **ersten** Gleichung einen kleinen **Fehler** addieren: hier +3
        - Aus 45 wird **48**
        - Fehler liegen immer zwischen -5 und +5
      `,
      read: `
        Zur rechten Seite der ersten Gleichung addieren wir einen kleinen Fehler.
        Hier ist es +3, aus 45 wird also 48.
        Ein Fehler liegt immer zwischen -5 und +5.
      `,
    },
    "error-2": {
      speak: `
        - Zweite Gleichung: Fehler **-3**
        - Aus 4 wird **1**
      `,
      read: "Bei der zweiten Gleichung ist der Fehler -3: aus 4 wird 1.",
    },
    "error-3": {
      speak: `
        - Dritte Gleichung: Fehler **+2**
        - Aus 34 wird **36**
      `,
      read: "Bei der dritten Gleichung ist der Fehler +2: aus 34 wird 36.",
    },
    "error-4": {
      speak: `
        - Vierte Gleichung: Fehler **+4**
        - Aus 85 wird **89**
        - Alle Gleichungen stimmen jetzt nur noch **ungefähr**
        - Das ist das ganze Geheimnis von "learning with errors"
      `,
      read: `
        Bei der vierten Gleichung ist der Fehler +4: aus 85 wird 89.
        Alle vier Gleichungen stimmen jetzt nur noch ungefähr.
        Dieses Verfahren heißt "learning with errors", also Lernen mit Fehlern.
      `,
    },
    unknown: {
      speak: `
        - Die Fehler sieht von außen **niemand**
        - Frage: welches (x, y) steckt dahinter?
        - Leicht, wenn man es weiß, schwer, wenn man raten muss
      `,
      read: `
        Von außen sieht man nur die Zahlen, nicht die Fehler.
        Welches Paar (x, y) steckt dahinter?
      `,
    },
  },
};
