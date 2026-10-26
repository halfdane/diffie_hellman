import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: 'Das "S" in HTTPS',
  steps: {
    main: {
      cue: "Laden in diesem Workshop: {shop}. Ändern mit ?shop=Name in der URL (zum Beispiel ?shop=otto.de).",
      show: { heading: 'Das "S" in HTTPS' },
      speak: `
        Ich möchte mit euch heute gerne über das "S" in HTTPS sprechen.
        Ja, das steht albernerweise tatsächlich für "sicher", weil es mit Verschlüsselung zu tun hat.

        Ich habe mich immer ein bisschen geärgert, dass verschlüsselung dargestellt wird als wäre es ein unnahbares
        hoch-mathematisches konzept, bei dem es für normale Menschen keine hoffnung gibt es jemals zu verstehen ohne
        eine Vorlesung in Algebra oder so zu besuchen.

        Das stimmt nämlich nicht, und gemeinsam werden wir heute den Beweis dazu antreten: es ist nicht nötig das ganze
        so weit zu abstrahieren, dass man über Farbtöpfe oder Zahnpastatuben spricht.
        Wenn es nur darum geht die grundlegenden Mechanismen zu verstehen, reicht aus was ihr in der Schule gelernt habt.
        Und weil das bei den ein oder anderen vielleicht auch nicht gerade gestern war,
        gehen wir die sachen auch nochmal gemeinsam in aller ruhe durch.
      `,
    },
  },
};
