import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Einkaufen im Internet",
  steps: {
    client: {
      show: {
        clientAlt: "Ein Mensch mit einem Einkaufswagen",
        pictureStyle: "{style}",
      },
      speak: "Ich will im Internet **einkaufen**.",
      read: "Du willst im Internet einkaufen.",
    },
    shop: {
      show: {
        shopAlt: "Ein Laden mit dem Schild {shop}: der Server des Shops",
        shopSign: "{shop}",
      },
      speak: "Irgendwann muss ich bei {shop} **bezahlen**.",
      read: `
        Stell dir vor, du kaufst im Internet ein, zum Beispiel bei {shop}.
        Irgendwann musst du angeben, wie du bezahlen willst.
      `,
    },
    secret: {
      show: { secret: "7626" },
      speak:
        "Dafür muss ich ein **Geheimnis** übertragen, z.B. die Geheimnummer der Kreditkarte.",
      read: `
        Dafür musst du ein Geheimnis übertragen, zum Beispiel die Geheimnummer deiner Kreditkarte.
        In unserem Beispiel ist das die Zahl **7626**.
        Sie soll nur bei {shop} ankommen und bei niemandem sonst.
      `,
    },
    line: {
      speak:
        "Aber: Das Internet ist **keine direkte Verbindung**, anders als beim Telefon.",
      read: "Aber das Internet ist keine direkte Verbindung, so wie ein Telefonat es ist.",
    },
    "to-middle": {
      speak: "Stattdessen gibt es viele **Zwischenschritte**.",
      read: "Stattdessen laufen die Daten über viele Zwischenstationen.",
    },
    tap: {
      speak: "An jedem Zwischenschritt können die Daten **mitgelesen** werden.",
      read: `
        Das Internet ist keine direkte Leitung wie bei einem Telefonat.
        Deine Daten laufen über viele Zwischenstationen.
        An jeder dieser Stationen kann jemand die übertragenen Daten ansehen.
      `,
    },
    hacker: {
      show: {
        hackerAlt:
          "Ein Hacker mit Sturmhaube vor einem grünen Hintergrund, der die Leitung abhört",
      },
      speak: "Zum Beispiel von **Hackern**.",
      read: "Mitlesen kann zum Beispiel ein Hacker.",
    },
    leak: {
      speak: "Das Geheimnis landet bei **Kriminellen** statt nur bei {shop}.",
      read: `
        Das Geheimnis, das nur zu {shop} sollte, landet plötzlich in den Händen von Kriminellen.
        Das wollen wir verhindern.
      `,
    },
    agent: {
      show: {
        agentAlt:
          "Ein Geheimagent im Smoking mit Fliege, die Pistole erhoben neben dem Gesicht",
      },
      speak: "Vorgestellt, es wären die **50er Jahre** und ich **James Bond**.",
      read: "Ein Gedankenspiel: Es sind die 1950er Jahre, und du bist James Bond.",
    },
    hq: {
      show: { hqAlt: "Der Chef des Geheimdienstes, der Agent M" },
      speak:
        "Ich will geheime Koordinaten eines Goldschatzes an **M** übertragen.",
      read: "Du willst die geheimen Koordinaten eines Goldschatzes an deinen Chef M übertragen.",
    },
    villain: {
      show: {
        villainAlt:
          "Ein glatzköpfiger Bösewicht mit einer weißen Katze auf dem Schoß",
      },
      speak:
        "**Blofeld** hört die Leitung ab, um den Schatz schnell zu rauben.",
      read: "Der Bösewicht Blofeld versucht, die Leitung abzuhören, um den Schatz zu rauben.",
    },
    codebooks: {
      show: { codebookAlt: "Ein kleines Codebuch mit Zahlenkolonnen" },
      speak:
        "Ich benutze das **Codebuch** und **addiere** die Zahl des Tages auf die Koordinaten.",
      read: `
        Zum Glück hast du von M vorab ein kleines Codebuch bekommen.
        M hat eine identische Kopie behalten.
        Du suchst darin die richtige Zahl für den heutigen Tag heraus und addierst sie zu den Koordinaten.
      `,
    },
    sum: {
      show: { sum: "7626 + 60811 = 68437" },
      speak:
        "60811 ist der **Schlüssel**, mit dem ich die Koordinaten verschlüssele.",
      read: `
        In unserem Beispiel lautet die Zahl des Tages 60811.
        Diese Zahl ist der **Schlüssel**: Mit ihm verschlüsselst du die Koordinaten.
        Du rechnest 7626 + 60811 = 68437.
      `,
    },
    encrypted: {
      show: { encrypted: "68437" },
      speak:
        "Nur die **verschlüsselte** Zahl 68437 geht über die Leitung zu M.",
      read: `
        Das Ergebnis, 68437, ist die verschlüsselte Zahl.
        Nur diese Zahl schickst du über die Leitung zu M.
      `,
    },
    "enc-middle": {
      speak: "Blofeld hört mit.",
      read: "Die verschlüsselte Zahl läuft über die Leitung, und Blofeld hört mit.",
    },
    "enc-leak": {
      speak:
        "Er hat **kein Codebuch** und kennt die Zahl des Tages nicht, M schon.",
      read: `
        Blofeld kann die Zahl 68437 abhören.
        Er hat aber kein Codebuch und weiß nicht, welche Zahl du addiert hast.
        M hat die Kopie des Codebuchs und führt die umgekehrte Rechnung aus: eine Subtraktion.
      `,
    },
    decrypt: {
      show: { decrypt: "68437 - 60811" },
      speak:
        "M führt die **umgekehrte** Operation aus (Subtraktion): wieder die Originalzahl.",
      read: `
        M rechnet 68437 - 60811 und erhält wieder die ursprüngliche Zahl 7626.
        So entschlüsselt er die Koordinaten.
      `,
    },
    decrypted: {
      speak: "M kennt die Koordinaten, Blofeld hat nur eine **nutzlose Zahl**.",
      read: `
        M kennt jetzt die Koordinaten.
        Blofeld hat nur die Zahl 68437 und kann damit nichts anfangen.
      `,
    },
    present: {
      speak: "Aber: nicht die 50er Jahre, ich bin nicht James Bond.",
      read: "Jetzt zurück in die Gegenwart: Wir leben nicht in den 1950er Jahren, und du bist nicht James Bond.",
    },
    "no-codebooks": {
      speak: "{shop} will mir kein Codebuch schicken.",
      read: `
        {shop} schickt dir kein Codebuch.
        Wie sollt ihr euch dann auf eine gemeinsame Zahl einigen?
      `,
    },
    key: {
      show: { withKey: "7626 + Key", key: "Key" },
      speak: `
        - {shop} und ich müssen uns anders auf **dieselbe Zahl einigen**, sonst landet mein Geheimnis bei Kriminellen.
        - Dieser **Key** darf nicht über die Leitung geschickt werden, sonst kennt ihn der Hacker auch.
      `,
      read: `
        Du und {shop} müsst euch deshalb auf einem anderen Weg auf dieselbe Zahl einigen: einen gemeinsamen **Schlüssel** (englisch: *Key*).
        Der Schlüssel darf aber nicht selbst über die Leitung geschickt werden.
        Sonst würde ihn der Hacker ebenfalls kennen.

        Wie zwei Parteien einen solchen Schlüssel vereinbaren können, ohne ihn zu verraten, ist die zentrale Frage dieses Workshops.
      `,
    },
  },
};
