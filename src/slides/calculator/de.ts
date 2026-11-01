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
      read: `
        Das Formular zum Ausprobieren findest du unter der Adresse auf der Folie.
        Du brauchst dafür Internetzugang.

        Dort kannst du den Schlüsseltausch durchspielen, und auch einen Man-in-the-Middle-Angriff nachstellen: Dabei sitzt jemand in der Mitte und gibt sich gegenüber beiden Seiten als die jeweils andere aus.

        Wichtig: Das Formular zeigt nur, wie der Mechanismus funktioniert.
        Die Verschlüsselung dort ist nicht sicher, zum Beispiel sind die Zahlen keine Primzahlen.
        Und für echte Anwendungen gilt: Baue deine Verschlüsselung nie selbst. Nimm geprüfte Bausteine.
      `,
    },
  },
};
