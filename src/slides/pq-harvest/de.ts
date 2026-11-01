import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Mitschneiden jetzt, lesen später",
  steps: {
    today: {
      show: {
        heading: "Warum jetzt schon?",
        c1Title: "Heute",
        c1Text:
          "Jemand schneidet verschlüsselten Datenverkehr mit und speichert ihn. Lesen kann er ihn nicht.",
        c2Title: "Später",
        c2Text:
          "Es gibt einen Quantencomputer, der DH und elliptische Kurven bricht.",
        c3Title: "Dann",
        c3Text: "Der gespeicherte Verkehr von heute lässt sich lesen.",
      },
      speak: `
        - Heute: Verkehr wird **mitgeschnitten** und gespeichert
        - Verschlüsselt, also vorerst unlesbar
        - Speicher ist billig, die Daten liegen jahrelang
      `,
      read: `
        Wer heute verschlüsselten Datenverkehr mitschneidet, kann ihn zwar nicht lesen.
        Speichern kann er ihn aber trotzdem, und Speicherplatz ist billig.
      `,
    },
    later: {
      speak: `
        - Irgendwann gibt es einen **Quantencomputer**, der das Schlüsselverfahren bricht
        - Wann, weiß niemand
      `,
      read: `
        Eines Tages gibt es vielleicht einen Quantencomputer, der den Schlüsseltausch von heute brechen kann.
        Wann das so weit ist, weiß niemand.
      `,
    },
    after: {
      speak: `
        - Dann wird der **alte** Mitschnitt lesbar
        - Deshalb muss der **Schlüsseltausch** früh ersetzt werden, nicht erst am Tag X
        - Gilt vor allem für Daten, die lange geheim bleiben müssen
      `,
      read: `
        Dann wird der alte Mitschnitt nachträglich lesbar.
        Deshalb muss der Schlüsseltausch früh ersetzt werden, und nicht erst an dem Tag, an dem es den Quantencomputer gibt.
      `,
    },
  },
};
