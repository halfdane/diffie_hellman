import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Elliptische Kurve: Billard",
  steps: {
    curve: {
      show: {
        equation: "y^2 = x^3 + ax + b",
        sliderA: "a",
        sliderB: "b",
        plotLabel:
          "Eine elliptische Kurve in einem Koordinatensystem ohne Achsenbeschriftung",
      },
      speak: `
        - Form zeigen: **y^2 = x^3 + ax + b**
        - Schieberegler **a** und **b** verändern die Form
        - Eigenschaft: (über mehrere Schritte erklären)
      `,
      read: ``,
    },
    point: {
      speak: "an jedem Punkt kann man eine Tangente durchziehen",
      read: ``,
    },
    tangent: {
      speak: `
        - Tangente trifft die Kurve noch genau ein zweites Mal
        - die kommutative Einwegfunktion: vom zweiten Schnittpunkt aus 
        - (über mehrere Schritte erklären)
      `,
      read: ``,
    },
    "hit-1": {
      speak: `wird auf die andere Seite gesprungen`,
      read: ``,
    },
    "jump-1": {
      speak: `
        - das ist der zweite Punkt
        - Startpunkt gleitet an eine günstige Stelle
      ·`,
      read: ``,
    },
    move: {
      speak: `dort eine weitere Tangente ziehen`,
      read: ``,
    },
    "tangent-2": {
      speak: `Am zweiten Schnittpunkt zum nächsten Punkt springen (Nr 3)`,
      read: ``,
    },
    "jump-2": {
      speak: `dort eine weitere Tangente ziehen`,
      read: ``,
    },
    "tangent-3": {
      speak: `und so weiter`,
      read: ``,
    },
    "jump-3": {
      speak: `Punkt 4`,
      read: ``,
    },
    "tangent-4": {
      speak: ``,
      read: ``,
    },
    "jump-4": {
      speak: `
        - Punkt 5
        - wie ein verrücktes Billardspiel
      `,
      read: ``,
    },
    "tangent-5": {
      speak: `bei dem der Ball an einer gekrümmten Wand abgeprallt wird.`,
      read: ``,
    },
    "jump-5": {
      speak: `
        - Punkt 6
        - letzter Sprung
      `,
      read: ``,
    },
    commute: {
      speak: `
        - Angreifer kennt Start und Ende, soll erraten wer wie oft gesprungen ist
        - Zwei Sprünge von mir, drei vom Gegenüber - oder umgekehrt: **derselbe Endpunkt**
        - 2 + 3 Sprünge = 3 + 2 Sprünge = 5 Sprünge insgesamt
        - Präzisieren: bei echter ECDH wird nicht nur einmal gesprungen
      `,
      read: ``,
    },
    "mod-space": {
      show: {
        modLabel:
          "Dieselbe Kurve modulo 97: verstreute Punkte, zwischen denen Linien von den Punkten 0 bis 5 wild hin und her springen",
      },
      speak: `
        - Jetzt Modulo dazunehmen - wie bei der Exponentialfunktion
        - Die glatte Kurve wird eine **endliche Punktmenge**
      `,
      read: ``,
    },
    "mod-commute": {
      speak: `
        - Auch modulo bleibt die Reihenfolge egal: gleicher **Endpunkt**
        - Abschluss: Browser nutzen elliptischen Schlüsseltausch; Zertifikate prüfen weiterhin die Gegenstelle
      `,
      read: ``,
    },
  },
};
