import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Einkaufen im Internet",
  steps: {
    client: {
      show: { clientAlt: "Ein Mensch mit einem Einkaufswagen" },
      speak: "Wenn ich im Internet Einkaufen will",
    },
    shop: {
      show: {
        shopAlt: "Ein Laden mit dem Schild {shop}: der Server des Shops",
        shopSign: "{shop}",
      },
      speak: `
        z.B. bei {shop}, dann gibt es dabei einen Zeitpunkt, wo ich dann {shop} auch sagen muss, wie ich bezahlen will.
      `,
      cue: "Der Laden heißt hier {shop}. Ein anderer Name für diesen Workshop: ?shop=Name in der URL.",
    },
    secret: {
      show: { secret: "7626" },
      speak: `
        Dazu muss ich dann beispielsweise die geheimnummer meiner Kreditkarte übertragen, oder ein ähnliches Geheimnis.
        Und das soll dann zu {shop}
      `,
      cue: "7626 ist das Geheimnis, das übertragen werden soll.",
    },
    line: {
      speak:
        "aber das internet ist ja nun keine direkte Verbindung, wie ein Telefon.",
    },
    "to-middle": { speak: "Statt dessen gibt es viele Zwischenschritte," },
    tap: {
      speak:
        "und an jedem dieser Zwischenschritte können die übertragenen Daten angeschaut werden",
    },
    hacker: {
      show: {
        hackerAlt:
          "Ein Hacker mit Sturmhaube vor einem grünen Hintergrund, der die Leitung abhört",
      },
      speak: `
        zum Beispiel auch von Hackern. Die erkennt man ja bekanntermaßen daran dass sie mit Maske am Computer sitzen.
      `,
    },
    leak: {
      speak:
        "Und das Geheimnis, die eigentlich nur zu {shop} sollte, landet plötzlich in den händen von Kriminellen.",
      cue: "Eine Kopie von 7626 wandert zum Hacker, das Original zu {shop}.",
    },
    agent: {
      show: {
        agentAlt:
          "Ein Geheimagent im Smoking mit Fliege, die Pistole erhoben neben dem Gesicht",
      },
      speak: "Wären wir in den 50-er Jahren, und ich wäre James Bond,",
      cue: "Szenenwechsel.",
    },
    hq: {
      show: { hqAlt: "Der Chef des Geheimdienstes, der Agent M" },
      speak:
        "und ich würde versuchen die geheimen koordinaten eines Goldschatzes oder so zu übertragen,",
    },
    villain: {
      show: {
        villainAlt:
          "Ein glatzköpfiger Bösewicht mit einer weißen Katze auf dem Schoß",
      },
      speak:
        "und blofeld würde versuchen die Leitung abzuhören, um den Schatz schnell zu rauben,",
    },
    codebooks: {
      show: { codebookAlt: "Ein kleines Codebuch mit Zahlenkolonnen" },
      speak: `
        dann hätte ich von 'M' im vorfeld ein kleines Codebuch bekommen, und er hätte eine identische Kopie behalten.

        Und damit könnte ich die richtige zahl für den heutigen Tag da heraussuchen und zu den koordinaten drauf-addieren
      `,
    },
    sum: {
      show: { sum: "7626 + 60811 = 68437" },
      speak:
        "60811 ist in diesem Beispiel also der schlüssel, den ich benutze um die Koordinaten zu verschlüsseln.",
    },
    encrypted: {
      show: { encrypted: "68437" },
      speak: `
        Die Verschlüsselte Zahl ist dann 68437. Und nur diese Verschlüsselte Zahl schicke ich dann auch tatsächlich über
        die Leitung zu 'M'
      `,
    },
    "enc-middle": { speak: "Und wenn blofeld das jetzt abhört" },
    "enc-leak": {
      speak: `
        dann hat er ja im gegensatz zu 'M' kein geheimes Codebuch,
        aus dem er die richtige Zahl für den heutigen Tag raussuchen kann.
        'M' macht das aber, und führt die umgekehrte Operation aus, also eine Subtraktion
      `,
    },
    decrypt: {
      show: { decrypt: "68437 - 60811" },
      speak:
        "und wenn er dann einmal Minus gerechnet hat, kommt natürlich wieder die ursprüngliche zahl raus",
    },
    decrypted: {
      speak:
        "und der Bösewicht nur irgendeine Zahl hat, mit der er nichts anfangen kann.",
      cue: "Bei M steht wieder 7626, beim Bösewicht bleibt 68437.",
    },
    present: {
      speak: "Nun sind aber nicht die 50-er Jahre und ich bin nicht James Bond",
      cue: "Szenenwechsel.",
    },
    "no-codebooks": {
      speak:
        "Und obwohl ich nachgefragt habe, wollte mir {shop} nicht so ein Codebuch schicken.",
    },
    key: {
      show: { withKey: "7626 + Key", key: "Key" },
      speak: `
        also müssen {shop} und ich uns auf irgendeine andere Weise auf ein und dieselbe Zahl einigen,
        damit mein Geheimnis nicht bei Kriminellen landet.

        Und übrigens: dieser Key darf natürlich nicht selbst über die Leitung geschickt werden,
        denn sonst würde der Hacker den ja auch wieder kennen.
      `,
      cue: "Danach direkt weiter zur Folie 'Ausgangssituation'.",
    },
  },
};
