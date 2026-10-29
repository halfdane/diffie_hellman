import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: 'Das "S" in HTTPS',
  steps: {
    main: {
      cue: "Laden in diesem Workshop: {shop}. Ändern mit ?shop=Name in der URL (zum Beispiel ?shop=otto.de).",
      show: { heading: 'Das "S" in HTTPS' },
      speak: `
        - Thema: das **"S"** in HTTPS = "sicher" = Verschlüsselung
        - Mein Ärgernis: wirkt unnahbar und hoch-mathematisch, nichts ohne Algebra-Vorlesung
        - These: **stimmt nicht**, der Beweis folgt heute
        - Keine Metaphern nötig (Farbtöpfe, Zahnpastatuben): **Schulmathe reicht**
        - Schulzeit lange her? Wir gehen alles gemeinsam in Ruhe durch
      `,
      read: `
        Das "S" in HTTPS steht für "Secure", also "sicher".
        Es bedeutet: Die Verbindung zwischen deinem Browser und einer Website ist **verschlüsselt**.

        Verschlüsselung wirkt oft wie ein hoch-mathematisches Thema, das man ohne eine Vorlesung 
        in Algebra niemals verstehen kann, aber das stimmt nicht.

        Um die grundlegenden Mechanismen zu verstehen, reicht **Mathematik aus der Schule**.
        Du brauchst weder Gruppentheorie noch Vergleiche mit Farbtöpfen oder Zahnpastatuben.
        Wir rechnen mit echten Zahlen und sehen selbst, wie es funktioniert.

        Dein Mathe-Unterricht ist schon länger her? Kein Problem.
        Wir gehen alle Grundlagen Schritt für Schritt durch.
      `,
    },
  },
};
