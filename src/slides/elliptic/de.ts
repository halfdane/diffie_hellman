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
        - Form zeigen: **y^2 = x^3 + ax + b**
        - Schieberegler **a** und **b** verändern die Form
        - Auf dieser Kurve spielen wir gleich eine Art **Billard**
      `,
      read: `
        Das hier ist eine elliptische Kurve.
        Ihre Form kommt aus der Gleichung y^2 = x^3 + ax + b.
        Mit den Reglern a und b kannst du die Form verändern.

        Auf dieser Kurve spielen wir gleich eine Art Billard.
      `,
    },
    point: {
      speak: "an jedem Punkt kann man eine Tangente durchziehen",
      read: `
        Wir suchen uns einen Punkt auf der Kurve aus.
        Dort legen wir eine gerade Linie an, die die Kurve an dieser Stelle nur berührt.
        So eine Linie heißt Tangente.
      `,
    },
    tangent: {
      speak: `
        - Tangente trifft die Kurve noch genau ein zweites Mal
        - Von dort aus geht es weiter: das ist der Anfang unserer kommutativen Einwegfunktion
      `,
      read: `
        Die Linie berührt die Kurve nicht nur, sie trifft sie noch ein zweites Mal.
        Dieser zweite Treffpunkt ist der Startpunkt für den nächsten Schritt.
      `,
    },
    "hit-1": {
      speak: `wird auf die andere Seite gesprungen`,
      read: `
        Vom zweiten Treffpunkt springen wir senkrecht auf die andere Seite der Kurve.
        Das ist wie ein Spiegelbild: gleiche Stelle von links nach rechts, nur oben und unten vertauscht.
      `,
    },
    "jump-1": {
      speak: `
        - das ist der zweite Punkt
        - Startpunkt gleitet an eine günstige Stelle
      `,
      read: `
        Dort, wo wir gelandet sind, ist der zweite Punkt.
        Damit alles auf das Bild passt, rutscht der Startpunkt an eine günstige Stelle.
        Die Kurve ist ab jetzt festgelegt.
      `,
    },
    move: {
      speak: `dort eine weitere Tangente ziehen`,
      read: `
        Am neuen Punkt legen wir wieder eine Tangente an.
      `,
    },
    "tangent-2": {
      speak: `Am zweiten Schnittpunkt zum nächsten Punkt springen (Nr 3)`,
      read: `
        Auch diese Linie trifft die Kurve ein zweites Mal.
        Von dort springen wir wieder auf die andere Seite und landen beim nächsten Punkt.
      `,
    },
    "jump-2": {
      speak: `dort eine weitere Tangente ziehen`,
      read: `
        Und wieder: Tangente anlegen.
      `,
    },
    "tangent-3": {
      speak: `und so weiter`,
      read: `
        Das Spiel geht immer gleich weiter: Tangente, zweiter Treffpunkt, auf die andere Seite springen.
      `,
    },
    "jump-3": {
      speak: `Punkt 4`,
      read: `
        Wieder ein neuer Punkt.
      `,
    },
    "tangent-4": {
      speak: ``,
      read: `
        Nächste Tangente, nächster Sprung.
      `,
    },
    "jump-4": {
      speak: `
        - Punkt 5
        - wie ein verrücktes Billardspiel
      `,
      read: `
        Noch ein Punkt.
        Das sieht ein bisschen aus wie ein verrücktes Billardspiel.
      `,
    },
    "tangent-5": {
      speak: `bei dem der Ball an einer gekrümmten Wand abgeprallt wird.`,
      read: `
        Stell dir vor, ein Ball prallt an einer gekrümmten Wand ab und rollt von dort weiter.
        So ungefähr springt unser Punkt von Stelle zu Stelle.
      `,
    },
    "jump-5": {
      speak: `
        - Punkt 6
        - letzter Sprung
      `,
      read: `
        Das war der letzte Sprung.
        Insgesamt sind es fünf Sprünge vom Startpunkt aus.
      `,
    },
    commute: {
      speak: `
        - Angreifer kennt Start und Ende, soll erraten wer wie oft gesprungen ist
        - Zwei Sprünge von mir, drei vom Gegenüber - oder umgekehrt: **derselbe Endpunkt**
        - 2 + 3 Sprünge = 3 + 2 Sprünge = 5 Sprünge insgesamt
        - Präzisieren: bei echter ECDH wird nicht nur einmal gesprungen
      `,
      read: `
        Jetzt kommt der Trick, der wie beim Schlüsseltausch von vorhin funktioniert.
        Wer von außen zusieht, kennt nur Start und Ende.
        Er sieht nicht, wie viele Sprünge von wem kamen.

        Angenommen, ich mache zwei Sprünge und mein Gegenüber macht drei.
        Oder umgekehrt: erst drei, dann zwei.
        Ich lande immer am selben Endpunkt, denn 2 + 3 und 3 + 2 sind beide 5 Sprünge.
        Die Reihenfolge ist egal, das ist wieder das "kommutativ" von vorhin.

        Dieses Billard ist ein stark vereinfachtes Beispiel.
        Echte Verfahren springen auf kompliziertere Art und sehr viel öfter.
      `,
    },
    "mod-space": {
      show: {
        modLabel:
          "Dieselbe Kurve modulo 97: verstreute Punkte, zwischen denen Linien von den Punkten 0 bis 5 wild hin und her springen",
      },
      speak: `
        - Jetzt Modulo dazunehmen - wie bei der Exponentialfunktion
        - Die glatte Kurve wird eine **endliche Punktmenge**
        - Gesprungen wird nach denselben Regeln
      `,
      read: `
        Jetzt kommt wieder Modulo dazu, genau wie bei der Exponentialfunktion.
        Aus der glatten Kurve werden einzelne, scheinbar wild verstreute Punkte.
        Gesprungen wird nach denselben Regeln wie vorher.
        Das Bild erinnert an das Chaos von vorhin.
      `,
    },
    "mod-commute": {
      speak: `
        - Auch modulo bleibt die Reihenfolge egal: gleicher **Endpunkt**
        - Abschluss: Browser nutzen elliptischen Schlüsseltausch; Zertifikate prüfen weiterhin die Gegenstelle
      `,
      read: `
        Auch mit Modulo bleibt die Reihenfolge der Sprünge egal.
        Wir landen immer am selben Endpunkt, und das ist der gemeinsame Schlüssel.

        Dein Browser nutzt heute meistens genau diese Art von Schlüsseltausch.
        Er hat nur viel größere Zahlen als unser Beispiel.
        Wem du gerade gegenüberstehst, prüfen Zertifikate. Das ist ein anderes Thema.
      `,
    },
  },
};
