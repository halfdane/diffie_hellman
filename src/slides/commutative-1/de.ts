import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Kommutativ",
  steps: {
    intro: {
      show: { heading: "Kommutativ" },
      speak: `
        das wort kommutativ hatten wir ganz am anfang schon mal kurz,
        das heißt es ist egal ob ich erst das eine oder erst das andere mache.
        Das sieht bei der Potenzierung zum beispiel so aus:
      `,
    },
    "power-of-power": {
      show: { line: "(8^2)^4 =" },
      speak: `
        Wenn hier 8 hoch 2 hoch 4 steht, dann bedeutet das ja, dass ich eine zahl viermal mit sich selbst malnehme.
        Welche Zahl? acht hoch zwei
      `,
    },
    "product-of-powers": {
      show: { line: "8^2 * 8^2 * 8^2 * 8^2 =" },
      speak: `
        das ist das gleiche wie acht hoch zwei mal acht hoch zwei mal acht hoch zwei mal acht hoch zwei.
        Und die acht hoch zwei bedeutet auch wieder nur, dass zwei achten miteinander malgenommen werden. Also
      `,
    },
    "grouped-pairs": {
      show: {
        line: "(8 * 8) * (8 * 8) * (8 * 8) * (8 * 8) =",
      },
      speak: `
        achtmalacht mal achtmalacht mal achtmalacht mal achtmalacht

        Vielleicht könnt ihr euch aus dem Matheunterricht noch daran erinnern,
        dass man beim malnehmen die Klammern auch weglassen kann
      `,
      cue: "Rhythmisch vorlesen.",
    },
    "no-brackets": {
      show: {
        line: "8 * 8 * 8 * 8 * 8 * 8 * 8 * 8 =",
      },
      speak: "oder sie auch anders setzen darf wenn man das möchte",
    },
    "grouped-fours": {
      show: {
        line: "(8 * 8 * 8 * 8) * (8 * 8 * 8 * 8) =",
      },
      speak: `
        achtmalachtmalachtmalacht mal achtmalachtmalachtmalacht.
        Also jeweils vier achten miteinander multipliziert, beziehungsweise hoch 4
      `,
    },
    "product-of-fours": {
      show: { line: "8^4 * 8^4 =" },
      speak: `
        das macht dann acht hoch vier mal acht hoch vier.
        Das sind ja ganz offensichtlich zwei gleiche Zahlen, die miteinander multpliziert werden.
        Da kann man ja dann genausogut hoch zwei schreiben, also
      `,
    },
    swapped: {
      show: { line: "(8^4)^2" },
      speak: `
        ihr seht also da oben die acht hoch zwei hoch vier, und hier unten die acht hoch vier hoch zwei.
        Und dazwischen überall die Gleichheitszeichen?
        Es ist also ganz offensichtlich egal ob ich erst acht hoch vier rechne, und dann hoch zwei,
        oder ob ich mit acht hoch zwei anfange und dann hoch vier nehme.

        Ja, das ist natürlich nicht wirklich ein Beweis, wie Mathematiker*innen ihn akzeptabel fänden,
        aber es zeigt zumindest in welche Richtung so ein beweis gehen müsste.
      `,
    },
  },
};
