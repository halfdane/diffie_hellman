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
        "Der Key von {shop} und mir darf **nicht durchs Internet** übertragen werden.",
      read: `
        Fassen wir die Ausgangslage zusammen.
        Du und {shop} brauchen einen gemeinsamen Schlüssel, aber dieser Schlüssel darf nicht durchs Internet übertragen werden.
      `,
    },
    plaintext: {
      show: { plaintext: "weil HTTP ein Plaintext-Protokoll ist" },
      speak: `
        - Sonst könnten alle Leute **mitlesen**.
        - "Plaintext" heißt: wie eine **Postkarte** und sind an jeder Zwischenstation lesbar.
      `,
      read: `
        Der Grund: HTTP ist ein **Plaintext-Protokoll**.
        Die Daten werden wie auf einer Postkarte verschickt.
        An jeder Zwischenstation kann sie jemand lesen.
        Ein Schlüssel, der so übertragen wird, ist kein Geheimnis mehr.
      `,
    },
    request: {
      show: {
        requestLabel:
          "Eine HTTP-Anfrage beim Einloggen, so wie sie über die Leitung geht",
        requestLine: "POST /login HTTP/1.1",
        host: "unsichere-seite.example",
        credentials: "tvollert:streng_geheim",
      },
      speak: `
        - Netzwerk-Traffic beim Login auf einer **unsicheren Seite**.
        - base64 ist trotzdem Klartext
      `,
      read: `
        Hier siehst du eine HTTP-Anfrage, wie sie beim Einloggen über die Leitung geht.
        Hinter "Authorization: Basic" steht eine Zeichenfolge, die verschlüsselt aussieht.
      `,
    },
    decoded: {
      show: { decodedLabel: "Base64 dekodiert:" },
      speak: `
        Hier steht mein **Benutzername** und daneben mein **Passwort**.
        Jeder andere könnte das genauso sehen.
      `,
      read: `
        Sie ist es aber nicht.
        Dekodiert ergibt sie den Benutzernamen und das Passwort.
        Jeder, der die Anfrage unterwegs mitliest, kann das ebenfalls.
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
      speak: "{shop} und ich müssen auf jeden Fall **denselben Key** haben.",
      read: `
        Was wir brauchen, ist einfach: Du und {shop} müsst am Ende denselben Schlüssel haben.
      `,
    },
    "other-ways": {
      show: {
        otherWays:
          "auch wenn wir auf verschiedenen Wegen zum selben Ziel kommen",
      },
      speak:
        "Aber wir müssen nicht **denselben Weg** benutzen, um ihn zu bekommen.",
      read: `
        Ihr müsst nicht beide denselben Rechenweg gehen.
        Wichtig ist nur, dass am Ende bei beiden derselbe Schlüssel herauskommt.
      `,
    },
    scope: {
      show: {
        scope:
          "Das Ziel ist ein sicherer Kanal, nicht die Authentifizierung von {shop} oder mir - dazu werden Zertifikate benutzt",
      },
      speak: `
        - Wichtig: Damit kann ich **nicht beweisen**, dass am anderen Ende wirklich {shop} (bzw. 'M') sitzt.
        Es geht nur darum, dass **niemand mitliest**.
        - Zertifikate sind verwandt, aber heute kein Thema.
        - Ohne Zertifikate sind Angriffe wie **Man-in-the-Middle** möglich.
        Vielleicht spielen wir das später gemeinsam durch, wenn die Zeit reicht.
      `,
      read: `
        Das Ziel ist ein **sicherer Kanal**, in dem niemand mitlesen kann.
        Du kannst damit nicht beweisen, dass am anderen Ende wirklich {shop} sitzt.
        Dafür werden Zertifikate benutzt.
        Mit ihnen beschäftigen wir uns hier nicht.

        Ohne Zertifikate sind Angriffe wie *Man-in-the-Middle* möglich.
        Dabei schaltet sich ein Angreifer zwischen euch und gibt sich jeweils als der andere aus.
      `,
    },
  },
};
