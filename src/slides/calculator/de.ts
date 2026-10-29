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
        - QR-Code oder Kurz-URL öffnen lassen; **Internetzugang** nötig
        - Optional: Man-in-the-Middle-Angriff auf der vorigen Folie ausprobieren
        - Abschluss: Das zeigt nur den **Wirkmechanismus**, keine sichere Verschlüsselung
        - z.B. keine Primzahlen
        - **Never roll your own crypto**: echte Kryptografie nicht selbst implementieren
      `,
      read: ``,
      cue: "Warten, bis alle das Formular geöffnet haben. Vielleicht herumgehen und helfen.",
    },
  },
};
