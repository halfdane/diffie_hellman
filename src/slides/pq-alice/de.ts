import type { SlideText } from "../../content/types";
import { pqWords } from "../pq-words-de";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "1. Alice erzeugt ein Schlüsselpaar",
  steps: {
    secret: {
      show: {
        ...pqWords,
        heading: "1. Alice erzeugt ein Schlüsselpaar",
        capSecret: "Alice wählt zwei geheime Zahlen: x und y.",
        capRows:
          "Sie schreibt vier Gleichungen auf. Die Zahlen vor x und y wählt sie zufällig.",
        capExact:
          "Die rechte Seite rechnet sie mit ihrem Geheimnis aus: der Rest bei Teilung durch 97.",
        capErrors:
          "Dann verschiebt sie jede rechte Seite um einen kleinen Fehler: zwischen -5 und +5.",
        capPublic:
          "Die Gleichungen gibt sie öffentlich bekannt. Die Zahlen x und y und die Fehler bleiben geheim.",
      },
      speak: `
        - **x = 4, y = 7**: Alices Geheimnis
        - Beide Zahlen sind klein, damit alles nachrechenbar bleibt
      `,
      read: "Alice wählt zwei geheime Zahlen. In diesem Beispiel sind es x = 4 und y = 7.",
    },
    rows: {
      speak: `
        - Vier Zeilen mit **zufälligen** Zahlen vor x und y
        - Rechte Seite noch offen
      `,
      read: "Sie schreibt vier Gleichungen auf. Die Zahlen vor x und y sind zufällig gewählt.",
    },
    exact: {
      speak: `
        - Rechte Seite = **linke Seite** mit x = 4, y = 7
        - Beispiel Zeile 1: 31 mal 4 + 58 mal 7 = 530, Rest 45
      `,
      read: `
        Die rechte Seite rechnet Alice mit ihrem Geheimnis aus.
        In der ersten Zeile: 31 mal 4 plus 58 mal 7 ist 530, und der Rest bei Teilung durch 97 ist 45.
      `,
    },
    errors: {
      speak: `
        - Jetzt zu jeder rechten Seite einen **kleinen Fehler** addieren
        - Der Fehler ist Alices zweites Geheimnis
        - 45 + 3 = **48**
      `,
      read: `
        Jetzt addiert Alice zu jeder rechten Seite einen kleinen Fehler zwischen -5 und +5.
        In der ersten Zeile wird aus 45 die 48.
      `,
    },
    public: {
      speak: `
        - Die vier Gleichungen sind **öffentlich**: das ist der "öffentliche Schlüssel"
        - x und y sind **geheim**: das ist der "geheime Schlüssel"
        - Die Fehler muss niemand kennen
      `,
      read: `
        Die vier Gleichungen gibt Alice öffentlich bekannt.
        Sie bilden den öffentlichen Schlüssel.
        Die Zahlen x und y bleiben geheim, sie sind der geheime Schlüssel.
      `,
      cue: "Auf die Farben zeigen: grün und durchgezogen = öffentlich, rot und doppelt = geheim.",
    },
  },
};
