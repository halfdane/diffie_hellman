import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Taschenrechner",
  steps: {
    main: {
      show: {
        heading: "Taschenrechner",
        url: "https://halfdane.github.io/diffie_hellman/calc.html",
        shortUrl: "https://tinyurl.com/y4mua3o8",
        qrAlt: "QR-Code zur Kurz-URL des Taschenrechners",
      },
      speak: `
        So, jetzt geht's gleich los mit dem interaktiven Teil.
        Dazu muss die Formel durchgerechnet werden, und eigentlich sollte man meinen,
        dass die Taschenrechner-App auf euerm Handy dazu geeignet ist, aber die kann leider kein modulo.
        Nein, auch nicht die vom iPhone.

        Deswegen habe ich ein kleines Internetformular vorbereitet, dass euch dabei hilft,
        mit euren Sitznachbarn diesen Schlüsseltausch einmal auszuprobieren.
        Ihr müsst euch also auch paarweise zusammentun.
      `,
      cue: "Warten, bis alle das Formular geöffnet haben. Vielleicht herumgehen und helfen.",
    },
  },
};
