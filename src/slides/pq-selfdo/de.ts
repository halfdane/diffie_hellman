import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Selber machen: Bob spielen",
  steps: {
    task: {
      show: {
        heading: "Selber machen: Bob spielen",
        tagPublic: "öffentlich",
        step1: "Wähle 2 oder 3 der Gleichungen aus.",
        step2:
          "Addiere sie: die Zahlen vor x, die Zahlen vor y und die rechten Seiten. Ist eine Summe 97 oder mehr, ziehe 97 ab.",
        step3:
          "Denke dir ein Bit: 0 oder 1. Bei 1 addiere 48 zur rechten Seite (wieder minus 97, falls nötig).",
        step4:
          "Nenne drei Zahlen: vor x, vor y und die rechte Seite. Alice liest dein Bit.",
        formUrl:
          "Formular zum Rechnen: https://halfdane.github.io/diffie_hellman/bob.html",
        fieldCx: "Zahl vor x",
        fieldCy: "Zahl vor y",
        fieldRhs: "rechte Seite",
        hint: "Drei Zahlen eingeben: dann liest Alice das Bit.",
        resultDiff: "Differenz",
        resultBit: "Bit",
        ringLabel:
          "Ein Ring mit den Zahlen von 0 bis 96, in zwei Zonen für Bit 0 und Bit 1 geteilt",
        zone0: "Bit 0",
        zone1: "Bit 1",
      },
      speak: `
        - **Ihr seid Bob**, ich bin Alice
        - Nur Papier und Stift, **kein Rechner** nötig
        - Zahlen kleiner als 97 addieren: wenn es 97 oder mehr wird, 97 abziehen
        - Nicht verraten, welches Bit: nur **drei Zahlen** nennen
        - Wer lieber am Gerät rechnet: das **Bob-Formular** (bob.html) macht jeden Schritt sichtbar
      `,
      read: `
        Du spielst Bob.
        Wähle zwei oder drei von Alices Gleichungen und addiere sie.
        Wenn eine Summe 97 oder mehr ist, ziehst du 97 ab.
        Denk dir ein Bit aus.
        Bei einer 1 addierst du zusätzlich 48 auf die rechte Seite.
        Dann nennst du drei Zahlen.
        Wer Alices Geheimnis kennt, kann daraus dein Bit lesen.
      `,
      cue: "Freiwillige aufrufen. Jede Person rechnet für sich. Kein Wort über das Bit, bis Alice es liest. Dann weiter mit dem nächsten Schritt.",
    },
    alice: {
      speak: `
        - Ich bin **Alice** und kenne x und y
        - Drei Zahlen eintippen: der Rest passiert von selbst
        - Stimmt es mit dem **Bit** der Person überein?
        - Wenn nicht: **Rechenfehler** suchen, das Verfahren ist es nicht
      `,
      read: `
        Alice hat x und y und tippt die drei Zahlen ein.
        Sie liest daraus die Differenz und das Bit.
        Stimmt das Bit mit dem überein, das du dir ausgedacht hast, hast du alles richtig gemacht.
      `,
      cue: "Die Felder haben den Fokus: Pfeiltasten wirken in den Feldern. Zum Weiterschalten kurz auf den Hintergrund klicken.",
    },
  },
};
