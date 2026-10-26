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
      speak: `
        So sieht eine elliptische Kurve aus: hier sind zwei Parameter, a und b, die die Form der Kurve beeinflussen.

        Und die haben eine interessante Eigenschaft
      `,
      cue: "Mit den Schiebereglern demonstrieren.",
    },
    point: { speak: "an jedem Punkt kann man eine Tangente durchziehen" },
    tangent: {
      speak: `
        und diese Tangente schneidet die Kurve noch genau ein weiteres mal

        die Funktion heißt jetzt: vom zweiten schnittpunkt aus
      `,
      cue: `
        Den Punkt mit der Maus hin und her bewegen, um die Eigenschaft zu zeigen.
        Die Ausnahmen bei Wendepunkten und am Schnitt mit der x-Achse nur erklären, wenn jemand fragt.
      `,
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
    "tangent-4": { speak: "weiter." },
    "jump-4": { speak: "Wie ein wahnsinniges Billardspiel" },
    "tangent-5": {
      speak: "bei dem der Ball an einer gekrümmten Wand abgeprallt wird.",
    },
    "jump-5": { speak: "", cue: "das ist der letzte Sprung." },
    commute: {
      speak: `
        Und das ist schon alles: um an den letzten Punkt zu kommen, ist es egal,
        ob erst ich zweimal den Ball an die Bande schleudere und dann X hier noch dreimal.
        Oder ob X erstmal dreimal den Ball abprallt, und ich danach noch meine zweimal. Der Endpunkt bleibt gleich.

        Und die Aufgabe des Angreifers ist es dann, nur mit der Krümmung der Wand und dem Start- und Endpunkt zu
        erraten, wie oft X und ich den Ball abgeprallt haben.
      `,
      cue: "Bei 'X hier' auf eine Teilnehmerin oder einen Teilnehmer zeigen und den richtigen Namen benutzen.",
      aside: `
        Jeder Sprung verdoppelt den Punkt: Punkt n ist das 2^n-fache von Punkt 0. Echtes ECDH multipliziert mit
        beliebigen Geheimzahlen und braucht dafür auch Sekanten, also die Addition zweier verschiedener Punkte.
      `,
    },
    "mod-space": {
      show: {
        modLabel:
          "Dieselbe Kurve modulo 97: verstreute Punkte, zwischen denen der Ball von 0 bis 5 wild hin und her springt",
      },
      speak: `
        Ach, und hab ich erwähnt dass das alles auch noch im Modulo-Raum stattfindet?
        Genau wie bei der Exponentialfunktion vorhin rechnen wir hier auch wieder alles modulo 97.

        Und dann sieht dieselbe Kurve plötzlich so aus: keine schön geschwungene Linie mehr,
        sondern nur noch so ein Haufen Punkte, wie ein Sternenhimmel.
        Und unser Billardball springt da jetzt völlig chaotisch durch die Gegend: von 0 nach 1, nach 2, und so weiter.
        Man kann überhaupt nicht mehr erkennen, wo der nächste Sprung landen wird.
      `,
      cue: "Entwurf, vom Autor zu überarbeiten.",
    },
    "mod-commute": {
      speak: `
        Aber das Schöne ist: kommutativ ist das trotzdem noch.
        Ob erst ich meine zwei Sprünge mache und dann X die drei, oder andersrum: wir landen wieder genau auf demselben Punkt.

        Und der Angreifer hat jetzt wirklich keine Chance mehr, aus Start- und Endpunkt zu erraten wie oft wir gesprungen sind.
        Jedenfalls wenn die Modulo-Zahl richtig, richtig groß ist -
        bei unseren 97 könnte man natürlich noch einfach alles durchprobieren.

        Ja, und so bleiben die Grundprinzipien von Diffie und Hellman bis heute relevant und werden von euern Browsern
        täglich benutzt, damit ihr sicher bei ebay oder sonstwo einkaufen könnt.
      `,
      cue: "Entwurf, vom Autor zu überarbeiten.",
      aside: `
        Modulo 97 hat diese Kurve genau 100 Punkte.
        Echte Kurven wie Curve25519 rechnen modulo einer Primzahl mit 77 Dezimalstellen.
      `,
    },
  },
};
