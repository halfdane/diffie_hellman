import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Acht Runden, acht Bit",
  steps: {
    "row-1": {
      show: {
        heading: "Acht Runden, acht Bit",
        colRound: "Nr.",
        colPick: "Bob wählt",
        colBit: "Bit",
        colSent: "gesendet",
        colDiff: "Diff.",
        colRead: "Bit",
        bandBob: "bleibt bei Bob",
        bandWire: "auf der Leitung",
        bandAlice: "Alice liest",
        keyLabel: "Schlüssel:",
        ringLabel:
          "Ein Ring mit den Zahlen von 0 bis 96, in zwei Zonen für Bit 0 und Bit 1 geteilt",
        zone0: "Bit 0",
        zone1: "Bit 1",
      },
      speak: `
        - Ein Bit ist noch kein Schlüssel: wir brauchen **mehrere**
        - Runde 1 ist das Beispiel von eben: Auswahl 1, 3, 4, Bit **1**
        - Der **Zeiger** im Ring ist die Differenz, die Alice ausrechnet: 57
        - Der **Punkt** zeigt, wohin Bob gezielt hat (48). Den kennt Alice nicht: das ist unsere Sicht von außen
        - Der Abstand von Punkt und Zeiger ist die Summe der Fehler
      `,
      read: `
        Ein einzelnes Bit ist noch kein Schlüssel.
        Die erste Zeile ist das Beispiel von eben.
        Der Zeiger im Ring ist die Differenz, die Alice ausrechnet.
        Der Punkt zeigt, wohin Bob mit seinem Bit gezielt hat.
        Alice kennt diesen Punkt nicht, wir sehen ihn nur von außen.
        Der Abstand zwischen Punkt und Zeiger ist die Summe der Fehler.
      `,
      cue: "Langsam durchgehen: Auswahl, Bit, gesendete Zahlen, Differenz, Zeiger.",
    },
    "row-2": {
      speak: `
        - Runde 2: **andere Auswahl** (2 und 4), Bit **0**
        - Differenz 1: ganz **nah bei 0**, Alice liest eine 0
      `,
      read: "Runde 2: Bob wählt die Zeilen 2 und 4 und das Bit 0. Die Differenz ist 1, also nah bei 0.",
    },
    "row-3": {
      speak: `
        - Runde 3: Auswahl 1, 2, 3, Bit **1**
        - Differenz 50: nah bei 48
      `,
      read: "Runde 3: Auswahl 1, 2 und 3, Bit 1. Die Differenz ist 50, nah bei 48.",
    },
    "row-4": {
      speak: "Runde 4: Bit **1**, Differenz 55",
      read: "Runde 4: Bit 1, Differenz 55.",
    },
    "row-5": {
      speak: "Runde 5: Bit **0**, Differenz 6",
      read: "Runde 5: Bit 0, Differenz 6.",
    },
    "row-6": {
      speak: `
        - Runde 6: Bit **0**, Differenz **96**
        - Links neben der 0: der Ring schließt sich, wie auf der Folie vorhin
        - Die Zone stimmt trotzdem
      `,
      read: `
        Runde 6: Bit 0, Differenz 96.
        Das liegt direkt links neben der 0, weil sich der Ring schließt.
        Alice liest trotzdem die richtige Zone.
      `,
    },
    "row-7": {
      speak: "Runde 7: Bit **1**, Differenz 52",
      read: "Runde 7: Bit 1, Differenz 52.",
    },
    "row-8": {
      speak: `
        - Runde 8: Bit **0**, Differenz 5
        - In jeder Runde liest Alice das Bit von Bob
        - Die **fetten Spalten** sind die Ergebnisse: Bobs Bits links, Alices Bits rechts
      `,
      read: `
        Runde 8: Bit 0, Differenz 5.
        In jeder Runde liest Alice das Bit, das Bob versteckt hat.
        Die fett gedruckten Spalten sind das Ergebnis: links Bobs Bits, rechts Alices Bits.
      `,
    },
    wire: {
      speak: `
        - **Leitung**: nur die drei Zahlen pro Runde
        - **Bob**: Auswahl und Bit bleiben bei ihm
        - **Alice**: Differenz und Bit rechnet sie selbst aus
        - Bob schickt alle acht Zeilen auf einmal: die Tabelle ordnet sie nur untereinander
      `,
      read: `
        Über die Leitung gehen nur die drei Zahlen jeder Runde.
        Bobs Auswahl und sein Bit bleiben bei ihm.
        Die Differenz und das Bit rechnet Alice selbst aus.
      `,
    },
    key: {
      speak: `
        - Die acht Bit sind der **gemeinsame Schlüssel**
        - Er ist **nie** über die Leitung gegangen
        - Echt: 256 Bit in einem Durchgang, damit kann man dann normal verschlüsseln
      `,
      read: `
        Die acht Bit bilden den gemeinsamen Schlüssel.
        Er ist nie über die Leitung gegangen.
        Bei einem echten Verfahren sind es 256 Bit in einem Durchgang.
        Mit diesem Schlüssel kann man danach ganz normal verschlüsseln.
      `,
    },
  },
};
