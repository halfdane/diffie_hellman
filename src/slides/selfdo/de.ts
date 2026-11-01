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
        - Zum Ausprobieren: g = 5, p = 23. Mit a = 6 und b = 15 kommt A = 8, B = 19 und K = 2 heraus
        - K einmal vergleichen: kurz nachsehen ist erlaubt, aber nicht weitergeben
        - unten das naive Verschlüsselungsbeispiel ausprobieren
      `,
      read: `
        Jetzt bist du dran: Probiere den Schlüsseltausch mit einer zweiten Person aus.
        Ihr braucht dafür ein Formular, das Modulo rechnen kann. Ein normaler Taschenrechner reicht nicht.

        - Grüne Felder sind öffentlich. Die dürft ihr einander sagen.
        - Rote Felder sind geheim. Die behält jeder für sich.

        So geht ihr vor:

        - Einigt euch auf dieselben Zahlen g und p und tragt sie beide ein.
        - Jeder denkt sich eine eigene Geheimzahl a aus.
        - Das Formular rechnet daraus den öffentlichen Wert A aus. Den sagt ihr einander.
        - Tragt den Wert der anderen Person bei B ein.
        - Das Formular rechnet den gemeinsamen Schlüssel K aus. Er sollte bei euch beiden gleich sein.

        Falls ihr nicht wisst, womit ihr anfangen sollt: Nehmt g = 5 und p = 23.
        Mit den Geheimzahlen a = 6 und a = 15 kommen die öffentlichen Werte 8 und 19 heraus, und der gemeinsame Schlüssel ist 2.

        Unten kannst du noch ausprobieren, wie man mit dem gemeinsamen Schlüssel Nachrichten verschlüsselt.
      `,
    },
  },
};
