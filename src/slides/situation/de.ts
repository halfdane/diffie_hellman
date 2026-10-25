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
        "Gehen wir das nochmal durch: der key von ebay und mir darf nicht durchs Internet übertragen werden,",
    },
    plaintext: {
      show: { plaintext: "weil HTTP ein Plaintext-Protokoll ist" },
      speak:
        'weil alle Leute das dann mitlesen könnten. Das Wort "Plaintext" heißt genau das: die Daten werden wie mit einer Postkarte verschickt, und an jeder Zwischenstation können sie dann auch gelesen werden.',
    },
    screenshot: {
      show: {
        screenshotAlt:
          "Wireshark-Mitschnitt eines Login-Requests mit Benutzername und Passwort im Klartext",
      },
      speak:
        "Ich hab mal den Netzwerk-Traffic von meinem Rechner mitgeschnitten, während ich mich auf einer unsicheren Seite eingeloggt habe. Hier sieht man also meinen Benutzernamen, und daneben auch mein Password. Und genauso könnte das auch jeder andere sehen.",
      cue: "Platzhalter: der Screenshot wird neu erstellt (neutraler Benutzername, besser lesbar).",
    },
    "same-key": {
      show: {
        sameKey:
          "es reicht, wenn {shop} und ich uns auf den gleichen Schlüssel einigen",
      },
      speak: "ebay und ich müssen auf jeden Fall denselben Key haben",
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
      speak:
        "und ganz wichtig: hiermit kann ich nicht beweisen dass am anderen Ende auch wirklich ebay, bzw. 'M', sitzt. Hier geht's wirklich nur darum dass zwischendrin niemand mitlesen kann. Zertifikate sind damit auch verwandt, aber damit bechäftigen wir uns heute nicht.\n\nOhne Zertifikate sind dann so spannende Angriffe wie Man-In-The-Middle möglich - vielleicht haben wir später genug zeit das einmal gemeinsam durchzuspielen.",
    },
  },
};
