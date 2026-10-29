import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Selber machen",
  steps: {
    main: {
      show: { partnerA: "Partner A", partnerB: "Partner B" },
      speak: `
        - Taschenrechner-App reicht hier nicht: Wir brauchen Modulo-Rechnung
        - **Grün = öffentlich**, darf ausgetauscht werden; **rot = geheim**, nicht verraten
        - Beide einigen sich auf gemeinsames **g und p** und tragen dieselben Werte ein
        - Jede Person wählt ihr eigenes geheimes **a**
        - Das Formular berechnet **A**; diesen öffentlichen Wert der Partnerperson mitteilen
        - Den Wert der Partnerperson bei **B** eintragen; Formular berechnet den gemeinsamen Schlüssel **K**
        - K einmal vergleichen: kurz nachsehen ist erlaubt, aber nicht weitergeben
        - unten das naive Verschlüsselungsbeispiel ausprobieren
      `,
      read: ``,
    },
  },
};
