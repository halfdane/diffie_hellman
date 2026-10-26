import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Kommutativ: Alice und Bob",
  steps: {
    intro: {
      show: {
        heading: "Kommutativ",
        headAlice: "ALICE (4)",
        headBob: "BOB (5)",
      },
      speak: `
        Nur um mal zu zeigen dass das auch mit anderen Zahlen funktioniert....
        Nein, jetzt schauen wir mal was die Kommutativität für eine Bedeutung im Schlüsselaustausch hat.

        da wir für die drei und die vier und die fünf den gleichen Beweisansatz wie eben durchspielen könnten,
        heißt dass, das dies hier gleich ist.
      `,
    },
    heads: {
      speak: `
        Und wenn wir jetzt sagen, dass 4 der key von Alice ist, und 5 der key von Bob, dann ist das ziel ja immer noch,
        dass die beiden sich auf denselben gemeinsamen schlüssel einigen.
      `,
    },
    alice: { speak: "wenn alice jetzt mit ihrem key 3 hoch 4 rechnet" },
    bob: { speak: "und bob mit seinem key 3 hoch 5" },
    swap: {
      speak: `
        und die tauschen nur das ergebnis aus, dann müssen die das jeweils mit ihrem key nur nochmal potenzieren.
        Also alice hoch 4 und bob hoch 5
      `,
      cue: "Die beiden Ergebnisse wandern jeweils auf die andere Seite.",
    },
    result: {
      speak: `
        dann ergibt das auf bei Alice drei hoch fünf hoch vier und bei bob drei hoch vier hoch fünf.
        Und das ist, wie wir oben ja schon gesehen haben, genau das gleiche.

        Die beiden haben sich also jetzt auf denselben gemeinsamen Key geeinigt,
        ohne dass dieser exakte Key ausgetauscht werden musste.
      `,
    },
  },
};
