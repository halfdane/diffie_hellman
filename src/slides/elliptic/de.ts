import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Elliptische Kurve: Billard",
  steps: {
    curve: {
      show: {
        equation: "y^2 = x^3 + ax + b",
        sliderA: "a",
        sliderB: "b",
        plotLabel:
          "Eine elliptische Kurve in einem Koordinatensystem ohne Achsenbeschriftung",
      },
      speak:
        "So sieht eine elliptische Kurve aus: hier sind zwei Parameter, a und b, die die Form der Kurve beeinflussen.\n\nUnd die haben eine interessante Eigenschaft",
      cue: "Mit den Schiebereglern demonstrieren.",
    },
    point: { speak: "an jedem Punkt kann man eine Tangente durchziehen" },
    tangent: {
      speak:
        "und diese Tangente schneidet die Kurve noch genau ein weiteres mal\n\ndie Funktion heißt jetzt: vom zweiten schnittpunkt aus",
      cue: "Den Punkt mit der Maus hin und her bewegen, um die Eigenschaft zu zeigen. Die Ausnahmen bei Wendepunkten und am Schnitt mit der x-Achse nur erklären, wenn jemand fragt.",
    },
    "hit-1": { speak: "wird auf die andere Seite gesprungen" },
    "jump-1": { speak: "und dort wird wieder eine Tangente durchgezogen" },
    move: {
      speak:
        "Ah, von hier aus funktioniert es besser. Also an diesem Punkt wird wieder eine Tangente gezogen",
      cue: "Der Punkt gleitet an eine günstige Stelle. Die Schieberegler verschwinden.",
    },
    "tangent-2": {
      speak:
        "und hier am zweiten Schnittpunkt wird wieder auf die andere Seite gesprungen",
    },
    "jump-2": { speak: "und dort auch wieder eine Tangente gezogen" },
    "tangent-3": { speak: "und" },
    "jump-3": { speak: "so" },
    "tangent-4": {
      speak:
        "weiter. Wie ein wahnsinniges Billardspiel, bei dem der Ball an einer gekrümmten Wand abgeprallt wird.",
    },
    "jump-4": { speak: "", cue: "Neuer Schritt (Sprung 4), noch ohne Text." },
    "tangent-5": {
      speak: "",
      cue: "Neuer Schritt (Tangente 5), noch ohne Text.",
    },
    "jump-5": { speak: "", cue: "Neuer Schritt (Sprung 5), noch ohne Text." },
    commute: {
      show: {
        meFirst: "\\text{erst ich (2), dann X (3):}\\; 0 \\to 2 \\to 5",
        youFirst: "\\text{erst X (3), dann ich (2):}\\; 0 \\to 3 \\to 5",
      },
      speak:
        "Und das ist schon alles: um an den letzten Punkt zu kommen, ist es egal, ob erst ich zweimal den Ball an die Bande schleudere und dann X hier noch dreimal. Oder ob X erstmal dreimal den Ball abprallt, und ich danach noch meine zweimal. Der Endpunkt bleibt gleich.\n\nUnd die Aufgabe des Angreifers ist es dann, nur mit der Krümmung der Wand und dem Start- und Endpunkt zu erraten, wie oft X und ich den Ball abgeprallt haben.\n\nAch, und hab ich erwähnt dass das alles auch noch im Modulo-Raum stattfindet, der hier genauso wie bei der Exponentialfunktion, für total chaotische Umstände sorgt? Das hab ich bei der Visualisierung jetzt mal weggelassen, sonst erkennt man gar nichts mehr.\n\nJa, und so bleiben die Grundprinzipien von Diffie und Hellman bis heute relevant und werden von euern Browsern täglich benutzt, damit ihr sicher bei ebay oder sonstwo einkaufen könnt.",
      cue: "Bei 'X hier' auf eine Teilnehmerin oder einen Teilnehmer zeigen und den richtigen Namen benutzen.",
      aside:
        "Jeder Sprung verdoppelt den Punkt: Punkt n ist das 2^n-fache von Punkt 0. Echtes ECDH multipliziert mit beliebigen Geheimzahlen und braucht dafür auch Sekanten, also die Addition zweier verschiedener Punkte.",
    },
  },
};
