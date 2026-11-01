import type { SlideText } from "../../content/types";
import { pqWords } from "../pq-words-de";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Der Ablauf",
  steps: {
    roles: {
      show: {
        ...pqWords,
        heading: "Der Ablauf",
        wireTitle: "Leitung",
        s1Title: "1. Alice erzeugt ein Schlüsselpaar",
        s1Secret: "x und y",
        s1Wire: "Gleichungen",
        s2Title: "2. Bob wählt ein Bit und versteckt es",
        s2Secret: "Bit",
        s2Wire: "neue Gleichung",
        s3Title: "3. Alice liest das Bit aus",
        s3Result: "Bit",
        doneText:
          "Beide kennen jetzt dasselbe Bit. Es ist nie über die Leitung gegangen.",
      },
      speak: `
        - Anders als bei DH: die **Reihenfolge** ist festgelegt
        - **Alice** fängt an, **Bob** antwortet
        - Rot = geheim, grün = öffentlich, wie im Rechner
      `,
      read: `
        Der Ablauf hat drei Schritte, und die Reihenfolge ist festgelegt: Alice fängt an, Bob antwortet.
        Rot steht für geheim, grün für öffentlich.
      `,
    },
    one: {
      speak: `
        - Alice wählt zwei **geheime Zahlen** x und y
        - Daraus macht sie vier **öffentliche Gleichungen**, die nur ungefähr stimmen
        - Die Gleichungen gehen an Bob
      `,
      read: `
        Alice wählt zwei geheime Zahlen x und y.
        Daraus baut sie vier öffentliche Gleichungen, die nur ungefähr stimmen, und schickt sie an Bob.
      `,
    },
    two: {
      speak: `
        - Bob wählt ein **Bit**: das ist sein Geheimnis
        - Er baut aus den Gleichungen **eine** neue, und versteckt sein Bit darin
        - Er schickt sie an Alice
      `,
      read: `
        Bob wählt ein Bit, das sein Geheimnis ist.
        Aus Alices Gleichungen baut er eine neue und versteckt sein Bit darin.
        Diese Gleichung schickt er an Alice.
      `,
    },
    three: {
      speak: `
        - Alice nutzt x und y, um das Bit **auszulesen**
        - Niemand sonst kann das: ohne x und y sind es nur Zahlen
      `,
      read: `
        Alice nutzt ihre geheimen Zahlen x und y und liest das Bit aus.
        Wer x und y nicht kennt, sieht nur Zahlen.
      `,
    },
    done: {
      speak: `
        - Am Ende hat **Alice Bobs Geheimnis**
        - Bei DH kennt keiner das Geheimnis des anderen, nur ein **gemeinsames**
        - Fachwort für dieses Verfahren: **KEM** (Key Encapsulation Mechanism), die echte Version heißt **ML-KEM**
        - Im Netz ist Alice meist der **Client**, Bob der **Server**
      `,
      read: `
        Am Ende kennt Alice Bobs Bit, und das Bit ist nie über die Leitung gegangen.
        Bei Diffie-Hellman kennt keiner das Geheimnis des anderen, nur ein gemeinsames.
        Ein solches Verfahren, mit dem zwei Seiten einen gemeinsamen Schlüssel vereinbaren, heißt Key Encapsulation Mechanism, kurz KEM.
        Die echte Version heißt ML-KEM.
      `,
    },
  },
};
