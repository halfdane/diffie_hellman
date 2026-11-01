import type { SlideText } from "../../content/types";
import { pqWords } from "../pq-words-de";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "2. Bob versteckt sein Bit",
  steps: {
    sum: {
      show: {
        ...pqWords,
        heading: "2. Bob versteckt sein Bit",
        bitLabel: "Bit",
        bit0: "Bit 0:",
        bit1: "Bit 1:",
        toAlice: "geht an Alice",
        capSum: "Das ist Bobs Summe aus dem Schritt davor.",
        capBit:
          "Bob wählt ein Bit: 0 oder 1. Hier ist es die 1. Das Bit bleibt bei ihm.",
        capShift:
          "Bei einer 1 addiert er 48 zur rechten Seite. Bei einer 0 addiert er nichts.",
        capBoth:
          "Mit Bit 0 steht dort die eine Zahl, mit Bit 1 die andere. Von außen sieht man nur eine davon und nicht, zu welchem Bit sie gehört.",
        capSend:
          "Bob schickt Alice nur die Gleichung. Sein Bit ist nie über die Leitung gegangen.",
      },
      speak: `
        - Das ist Bobs **Summe** von eben
        - Jetzt kommt sein Geheimnis dazu
      `,
      read: "Das ist Bobs Summe aus dem Schritt davor.",
    },
    bit: {
      speak: `
        - Bob wählt **ein Bit**: 0 oder 1
        - Das ist der Schlüssel, den er übertragen will
        - Hier: die **1**
      `,
      read: "Bob wählt ein Bit, 0 oder 1. Das ist der Schlüssel, den er übertragen will. Hier ist es die 1.",
    },
    shift: {
      speak: `
        - Bei **1**: 48 auf die rechte Seite addieren
        - 76 + 48 = 124, Rest 97 -> **27**
        - Bei 0 bliebe die 76
        - 48 ist ungefähr die **Hälfte** von 97: der größtmögliche Abstand
      `,
      read: `
        Bei einer 1 addiert Bob 48 zur rechten Seite: 76 plus 48 ist 124, und modulo 97 ist das 27.
        Bei einer 0 würde die 76 bleiben.
        48 ist ungefähr die Hälfte von 97, also der größtmögliche Abstand auf dem Ring.
      `,
    },
    both: {
      speak: `
        - Zwei Möglichkeiten nebeneinander: **76** oder **27**
        - Von außen: nur eine Zahl, ohne zu wissen, welches Bit
        - Ohne x und y kann man das nicht prüfen
      `,
      read: `
        Mit Bit 0 stünde dort die 76, mit Bit 1 die 27.
        Von außen sieht man nur eine dieser Zahlen und weiß nicht, zu welchem Bit sie gehört.
        Prüfen könnte man es nur mit x und y.
      `,
      cue: "Hier kurz warten: das ist der Kern des Verfahrens.",
    },
    send: {
      speak: `
        - Auf die Leitung geht nur: **84, 17 und 27**
        - Das Bit selbst bleibt bei Bob
      `,
      read: `
        Bob schickt Alice nur die Gleichung mit den Zahlen 84, 17 und 27.
        Sein Bit hat die Leitung nie verlassen.
      `,
    },
  },
};
