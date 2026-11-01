import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Referenzen",
  steps: {
    main: {
      show: {
        heading: "Referenzen",
        presentation: "Diese Präsentation",
        repo: "Github Repo",
        rfcs: "RFCs",
        more: "Mehr",
      },
      speak: `
        Falls ihr den Workshop mal selbst durchführen wollt, oder nachlesen möchtet wie's wirklich ist, ganz ohne vereinfachung.

        Und das war's. Das ist der Workshop.

        Eindrücke? Fragen?
      `,
      read: `
        Hier findest du diese Präsentation und ihren Quelltext.
        Wenn du den Workshop selbst durchführen willst, kannst du beides nutzen.
        Außerdem gibt es Verweise auf die Original-Dokumente und weiterführende Artikel, falls du nachlesen willst, wie es in Wirklichkeit funktioniert.
      `,
    },
  },
};
