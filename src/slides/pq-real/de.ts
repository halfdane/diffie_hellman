import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Vom Spielzeug zu ML-KEM",
  steps: {
    table: {
      show: {
        heading: "Vom Spielzeug zu ML-KEM",
        colA: "Mini-Verfahren",
        colB: "ML-KEM-768",
        label1: "Unbekannte",
        a1: "2",
        b1: "768",
        label2: "Modulo-Zahl",
        a2: "97",
        b2: "3329",
        label3: "Bits pro Durchgang",
        a3: "1",
        b3: "256",
        label4: "Öffentlicher Schlüssel",
        a4: "4 Gleichungen",
        b4: "1184 Byte",
        barPublic: "ML-KEM-768, öffentlicher Schlüssel",
        barCipher: "ML-KEM-768, Bobs Antwort",
        barX25519: "X25519 (elliptische Kurve)",
        unitBytes: "Byte",
        blockText:
          "Echte Verfahren rechnen mit Blöcken aus 256 Zahlen gleichzeitig. Das macht sie schnell, die Schlüssel bleiben klein genug.",
      },
      speak: `
        - **ML-KEM** ist das echte Verfahren, das heute eingeführt wird (**KEM** wie auf der Folie vorhin)
        - Das Mini-Verfahren ist **ML-KEM im Kleinen**
        - **768** Unbekannte statt 2, Modulo **3329** statt 97
        - **256** Bit in einem Durchgang statt einem
      `,
      read: `
        ML-KEM heißt das echte Verfahren, das jetzt eingeführt wird.
        "KEM" kennst du schon vom Ablauf: ein Verfahren, mit dem zwei Seiten einen gemeinsamen Schlüssel vereinbaren.
        Das Mini-Verfahren ist ML-KEM im Kleinen.
        Das echte Verfahren hat 768 Unbekannte statt zwei, rechnet modulo 3329 statt modulo 97 und überträgt 256 Bit auf einmal.
      `,
    },
    sizes: {
      speak: `
        - Der Preis: **größere** Schlüssel
        - ML-KEM-768: gut **1 KB**, X25519: **32 Byte**
        - Das ist ein echter Nachteil, aber für heutige Leitungen verkraftbar
      `,
      read: `
        Der Preis sind größere Daten.
        Bei ML-KEM-768 sind es gut 1 000 Byte, bei der elliptischen Kurve X25519 nur 32 Byte.
        Für heutige Netze ist das verkraftbar.
      `,
    },
    block: {
      speak: `
        - Statt einzelner Zahlen: **Blöcke** aus 256 Zahlen
        - Das macht es schnell und klein
        - "Module-Lattice" ist nur ein Name aus der Mathematik für diese Bauweise
      `,
      read: `
        Echte Verfahren rechnen nicht mit einzelnen Zahlen, sondern mit Blöcken aus 256 Zahlen.
        Das macht sie schnell und die Schlüssel kleiner.
        Daher kommt auch das "ML" im Namen: "Module-Lattice" ist ein Fachbegriff aus der Mathematik für diese Bauweise. Den Begriff musst du dir nicht merken.
      `,
    },
  },
};
