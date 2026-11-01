import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Streifen: was ein Quantencomputer sieht",
  steps: {
    field: {
      show: {
        heading: "Was ein Quantencomputer sieht",
        caption:
          "Jede Zelle (x, y) bekommt eine Helligkeit. Sie hängt von dieser Rechnung ab:",
        secretCaption:
          "Alices öffentlicher Wert A kommt aus ihrer geheimen Zahl a:",
        directionNote:
          "Gleiche Helligkeit liegt auf Streifen. Die Richtung der Streifen hängt von a ab.",
        xAxis: "x",
        yAxis: "y",
        canvasLabel:
          "Ein quadratisches Feld aus 96 mal 96 Zellen. Die Helligkeit der Zellen bildet schräge Streifen.",
      },
      speak: `
        - Ein Feld: **x** nach rechts, **y** nach oben
        - In jede Zelle kommt ein Rest: 17 hoch x, mal A hoch y, modulo 97
        - **A** ist Alices öffentlicher Wert, berechnet aus ihrem geheimen **a**
        - Der Angreifer kennt A, aber nicht a
      `,
      read: `
        Stell dir ein Feld vor, in dem jede Zelle (x, y) einen Rest bekommt: den Rest von 17 hoch x mal A hoch y, geteilt durch 97.
        A ist Alices öffentlicher Wert aus dem Diffie-Hellman-Teil.
        Ihre geheime Zahl a kennt nur sie.
      `,
      cue: "Noch nichts erklären, was die Rechnung bedeutet: nur das Feld zeigen.",
    },
    paint: {
      speak: `
        - Jetzt die Zellen **einfärben**: Helligkeit = Rest
        - Es entstehen **Streifen**
        - Gleicher Rest, gleiche Helligkeit: darum liegen gleiche Werte nebeneinander
      `,
      read: `
        Jetzt bekommt jede Zelle die Helligkeit ihres Rests.
        Es entstehen Streifen, weil Zellen mit demselben Rest zusammen auf Linien liegen.
      `,
      cue: "Warten, bis das Bild fertig gemalt ist.",
    },
    direction: {
      speak: `
        - Eine Linie entlang eines Streifens
        - Die **Richtung** der Streifen hängt vom geheimen **a** ab
        - Ein **Quantencomputer** kann diese Streifenbildung ausnutzen und die Richtung ablesen
        - Ein normaler Computer müsste Zelle für Zelle probieren
        - Wie das genau geht, erklären wir hier nicht
      `,
      read: `
        Die Richtung der Streifen verrät a.
        Ein Quantencomputer kann genau diese Streifenbildung ausnutzen, um die Richtung zu finden.
        Ein normaler Computer müsste dafür sehr viele Zellen einzeln prüfen.
        Wie ein Quantencomputer das macht, ist nicht Thema dieses Workshops.
      `,
    },
    other: {
      speak: `
        - Anderes **a**, andere Richtung
        - Elliptische Kurven: **dasselbe Muster**, nur aus Punkten der Kurve
        - Echte Zahlen haben 256 Bit und mehr: da gibt es kein Bild mehr, aber das Prinzip bleibt
      `,
      read: `
        Mit einer anderen geheimen Zahl a zeigen die Streifen in eine andere Richtung.
        Bei elliptischen Kurven entsteht dasselbe Muster aus den Punkten der Kurve.
        Bei echten Zahlen mit 256 Bit wäre das Feld unvorstellbar groß, aber das Prinzip bleibt gleich.
      `,
    },
  },
};
