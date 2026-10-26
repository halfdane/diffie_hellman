import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Ausgangssituation",
  steps: {
    intro: {
      show: {
        heading: "Ausgangssituation",
        key: "Der gemeinsame Schlüssel darf nicht über die Leitung gehen",
      },
      speak:
        "Gehen wir das nochmal durch: der key von {shop} und mir darf nicht durchs Internet übertragen werden,",
    },
    plaintext: {
      show: { plaintext: "weil HTTP ein Plaintext-Protokoll ist" },
      speak: `
        weil alle Leute das dann mitlesen könnten.
        Das Wort "Plaintext" heißt genau das: die Daten werden wie mit einer Postkarte verschickt,
        und an jeder Zwischenstation können sie dann auch gelesen werden.
      `,
    },
    request: {
      show: {
        requestLabel:
          "Eine HTTP-Anfrage beim Einloggen, so wie sie über die Leitung geht",
        requestLine: "POST /login HTTP/1.1",
        host: "unsichere-seite.example",
        credentials: "jbond:goldfinger",
      },
      speak: `
        Ich hab mal den Netzwerk-Traffic von meinem Rechner mitgeschnitten,
        während ich mich auf einer unsicheren Seite eingeloggt habe.
      `,
      cue: `
        Nachgestellte Anfrage, kein echter Mitschnitt.
        Das Kauderwelsch hinter Basic sieht verschlüsselt aus, ist es aber nicht.
      `,
    },
    decoded: {
      show: { decodedLabel: "Base64 dekodiert:" },
      speak: `
        Hier sieht man also meinen Benutzernamen, und daneben auch mein Password.
        Und genauso könnte das auch jeder andere sehen.
      `,
      aside: `
        Base64 ist keine Verschlüsselung, sondern nur eine andere Schreibweise.
        Jeder kann es ohne Schlüssel zurückverwandeln.
      `,
    },
    "same-key": {
      show: {
        sameKey:
          "es reicht, wenn {shop} und ich uns auf den gleichen Schlüssel einigen",
      },
      speak: "{shop} und ich müssen auf jeden Fall denselben Key haben",
    },
    "other-ways": {
      show: {
        otherWays:
          "auch wenn wir auf verschiedenen Wegen zum selben Ziel kommen",
      },
      speak:
        "aber wir müssen nicht denselben Weg benutzen um diesen Key zu bekommen",
    },
    scope: {
      show: {
        scope:
          "Das Ziel ist ein sicherer Kanal, nicht die Authentifizierung von {shop} oder mir - dazu werden Zertifikate benutzt",
      },
      speak: `
        und ganz wichtig: hiermit kann ich nicht beweisen dass am anderen Ende auch wirklich {shop}, bzw. 'M', sitzt.
        Hier geht's wirklich nur darum dass zwischendrin niemand mitlesen kann.
        Zertifikate sind damit auch verwandt, aber damit bechäftigen wir uns heute nicht.

        Ohne Zertifikate sind dann so spannende Angriffe wie Man-In-The-Middle möglich -
        vielleicht haben wir später genug zeit das einmal gemeinsam durchzuspielen.
      `,
    },
  },
};
