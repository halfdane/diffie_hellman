import type { CalcText } from "./text";

export const de: CalcText = {
  pageTitle: "Diffie-Hellman: Schlüsseltausch zum Ausprobieren",
  title: "Schlüsseltausch zum Ausprobieren",
  intro:
    "Öffentliche Felder dürft ihr eurem Partner sagen. Geheime Felder behaltet ihr für euch. Lange Zahlen werden in Dreiergruppen angezeigt, damit man sie leichter vorlesen kann.",
  exchangeHeading: "Schlüsseltausch",
  cipherHeading: "Naive Verschlüsselung (unsicher!)",
  cipherIntro:
    "Jedes Zeichen wird per XOR mit einer Zahl verknüpft, die aus dem gemeinsamen Schlüssel K berechnet wird. Das ist nur zum Ausprobieren: echte Verschlüsselung muss viel mehr berücksichtigen, zum Beispiel Seitenkanalangriffe.",
  publicTag: "öffentlich",
  secretTag: "geheim",
  diceLabel: "Zufällige Ziffer anhängen",
  darkTheme: "Dunkles Design",
  fields: {
    g: {
      label: "Generator g",
      hint: "Nur eine Person denkt sich diese Zahl aus und sagt sie dem Partner. Beide benutzen dieselbe.",
    },
    p: {
      label: "Modulo-Zahl p",
      hint: "Auch diese Zahl denkt sich nur eine Person aus. Für den Workshop muss das keine Primzahl sein.",
    },
    a: {
      label: "Geheimer Schlüssel a",
      hint: "Nicht verraten: das ist deine Geheimzahl.",
    },
    A: {
      label: "Öffentlicher Schlüssel A = g^a mod p",
      hint: "Diese Zahl sagst du deinem Partner.",
    },
    B: {
      label: "Öffentlicher Schlüssel B deines Partners",
      hint: "Hier trägst du die Zahl ein, die dein Partner dir sagt.",
    },
    K: {
      label: "Gemeinsamer Schlüssel K = B^a mod p",
      hint: "Dein Partner sollte genau dieselbe Zahl haben. Zum Vergleichen darf man einmal luschern.",
    },
    plain: {
      label: "Nachricht",
      hint: "Was du deinem Partner heimlich mitteilen willst.",
    },
    cipher: {
      label: "Verschlüsselte Nachricht",
      hint: "Das darf jeder sehen: schick es deinem Partner.",
    },
    cipherIn: {
      label: "Verschlüsselte Nachricht deines Partners",
      hint: "Hier trägst du ein, was dein Partner dir geschickt hat.",
    },
    plainOut: {
      label: "Entschlüsselte Nachricht",
      hint: "Das hat dein Partner dir geschrieben.",
    },
  },
  errors: {
    digits: "Bitte nur Ziffern eingeben.",
    zeroModulus: "p darf nicht 0 sein.",
    needKey:
      "Erst den gemeinsamen Schlüssel K berechnen, dann kann verschlüsselt werden.",
    "odd-length":
      "Die verschlüsselte Nachricht ist unvollständig: es fehlt ein Zeichen.",
    "invalid-character":
      "Die verschlüsselte Nachricht enthält Zeichen, die nicht vorkommen dürfen (nur a bis z und 0 bis 9).",
    "out-of-range":
      "Die verschlüsselte Nachricht passt nicht zu diesem Verfahren.",
  },
};
