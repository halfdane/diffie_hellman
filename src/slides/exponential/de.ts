import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Exponentialfunktion",
  steps: {
    plus: {
      show: { label: "f(x) = 17 + x" },
      speak: `
        - Was bewirkt **modulo** bei verschiedenen Operationen?
        - Wieder eine Funktion: x rein (X-Achse), 17 + x raus (Y-Achse)
        - Ganz links: 17 + 0, darum startet der Graph etwas höher
        - Dann: jeder Schritt nach rechts = ein Schritt nach oben. **Vorhersagbar**
        - Das lieben **Hacker**: sie raten leicht, wie es weitergeht
      `,
      read: `
        Sehen wir uns an, was Modulo mit verschiedenen Rechenarten macht.
        Wir beginnen mit der Funktion f(x) = 17 + x.

        Du steckst eine Zahl x hinein, sie steht auf der X-Achse.
        Heraus kommt 17 + x, das ist die Höhe auf der Y-Achse.
        Ganz links ist x = 0, dort startet der Graph also bei 17.
        Jeder Schritt nach rechts bringt den Graphen genau einen Schritt nach oben.

        Das ist sehr **vorhersagbar**.
        Wer ein Stück des Graphen kennt, kann leicht raten, wie er weitergeht.
        Genau das wollen wir für einen Schlüssel nicht.
      `,
    },
    "plus-mod": {
      show: { label: "f(x) = 17 + x mod 97" },
      speak: `
        - Mit modulo: weiter ein Schritt nach rechts = ein Schritt nach oben
        - Oben bei 97 wird **abgeschnitten**, unten geht es weiter (wie bei der Modulo-Uhr)
        - Für Hacker immer noch leicht zu erraten
      `,
      read: `
        Jetzt rechnen wir 17 + x und nehmen das Ergebnis modulo 97.
        Es geht weiterhin für jeden Schritt nach rechts einen Schritt nach oben.
        Aber bei 97 wird abgeschnitten, und der Graph geht unten wieder von vorne los.
        Das kennst du von der Modulo-Uhr.

        Das Muster ist immer noch leicht zu durchschauen.
        Auch für einen Hacker ist es einfach zu erraten, wie es weitergeht.
      `,
    },
    times: {
      show: { label: "f(x) = 17 * x" },
      speak: "Mit **Mal** statt Plus sieht es ähnlich aus: nur **steiler**.",
      read: `
        Jetzt ersetzen wir Plus durch Mal: f(x) = 17 * x.
        Der Graph sieht ähnlich aus, steigt aber steiler an.
      `,
    },
    "times-mod": {
      show: { label: "f(x) = 17 * x mod 97" },
      speak: `
        - Mit modulo: oben bei 97 abgeschnitten, unten geht es weiter
        - Keine richtigen Linien mehr, aber ein klar erkennbares **Muster**
        - Für Hacker immer noch leicht zu erraten
      `,
      read: `
        Mit Modulo 97 wird der Graph wieder oben abgeschnitten und geht unten weiter.
        Es sind jetzt keine geraden Linien mehr, aber man erkennt noch ein klares Muster.
        Auch das ist für einen Hacker leicht zu erraten.
      `,
    },
    power: {
      show: { label: "f(x) = 17^x" },
      speak: `
        - Mit Potenzierung (17 hoch x) geht es so schnell nach oben, dass man fast nichts mehr erkennt
        - Ich zoome raus
      `,
      read: `
        Nun kommt die Potenz: f(x) = 17^x, also 17 hoch x.
        Der Graph steigt so schnell nach oben, dass man in diesem Ausschnitt fast nichts mehr erkennt.
        Wir zoomen heraus.
      `,
    },
    "zoom-out": {
      speak: `
        - Typische **Hockeyschläger-Form** exponentieller Funktionen
        - Links erst flach, dann wird sie sehr schnell sehr, sehr groß
        - Für Hacker immer noch leicht zu erraten
      `,
      read: `
        So sieht eine Exponentialfunktion normalerweise aus: wie ein **Hockeyschläger**.
        Links ist sie zuerst ganz flach.
        Dann geht es los, und die Werte werden sehr schnell sehr, sehr groß.

        Auch diese Form ist für einen Hacker noch leicht zu erraten.
      `,
    },
    probe: {
      speak: `
        - Zusammenhang "ein Schritt zur Seite" und "ein Schritt nach oben oder unten" ist klar zu sehen
        - Gehe ich auf der x-Achse nach links, bewegt sich y **vorhersagbar** mit
      `,
      read: `
        Zwei Linien markieren eine Stelle auf der X-Achse und den zugehörigen Wert auf der Y-Achse.
        Der Zusammenhang zwischen einem Schritt zur Seite und der Änderung nach oben oder unten ist gut zu erkennen.
      `,
    },
    "probe-left": {
      speak: "Ich zoome wieder rein.",
      read: `
        Gehst du auf der X-Achse nach links, bewegt sich der Wert auf der Y-Achse vorhersagbar mit.
        Die Funktion verhält sich gleichmäßig.
      `,
    },
    "zoom-in": {
      speak: "Mit **modulo** sieht das ganz anders aus.",
      read: `
        Jetzt zoomen wir wieder in den Bereich bis 100.
        Dann kommt Modulo dazu.
      `,
    },
    "power-mod": {
      show: { label: "f(x) = 17^x mod 97" },
      speak: "Der Zusammenhang ist plötzlich **gar nicht mehr klar**.",
      read: `
        Das ist die Funktion f(x) = 17^x mod 97.
        Die Punkte verteilen sich scheinbar wild.
      `,
    },
    "probe-mod": {
      speak:
        "Der Zusammenhang zwischen x und dem Ergebnis ist nicht mehr zu erkennen.",
      read: `
        Wieder markieren zwei Linien eine Stelle auf der X-Achse und den zugehörigen Wert.
      `,
    },
    "probe-mod-left": {
      speak: `
        - Gehe ich auf der x-Achse nach links, springt y scheinbar wild
        - Es ist ganz und gar nicht einfach zu erraten, was herauskommt
        - Bei großen Modulo-Zahlen gilt das sogar für **Computer**
      `,
      read: `
        Gehst du jetzt auf der X-Achse nach links, springt der Wert auf der Y-Achse scheinbar wild hin und her.
        Es ist nicht einfach zu erraten, welcher Wert herauskommt.
        Bei einer sehr großen Zahl statt 97 gilt das sogar für Computer.
      `,
    },
    period: {
      speak: `
        - Das gilt nur im Bereich bis zur Modulo-Zahl (97)
        - Danach wiederholt sich das Chaos, und es entstehen wieder **Muster** (nach 96 Schritten)
        - Darum soll die Modulo-Zahl **sehr, sehr groß** sein
      `,
      read: `
        Das Chaos gibt es nur in einem begrenzten Bereich.
        Bei 17^x mod 97 wiederholt sich das Muster nach 96 Schritten, danach sieht man wieder Regelmäßigkeit.

        Deshalb soll die Zahl hinter "mod" sehr, sehr groß sein.
        Dann dauert es extrem lange, bis sich die Werte wiederholen, und in der Praxis lässt sich nichts erraten.
      `,
    },
    very_large: {
      show: { label: "f(x) = 17^x mod 1867" },
      speak: "so sieht es mit einer sehr großen Modulo-Zahl aus",
      read: `
        Das Chaos gibt es nur in einem begrenzten Bereich.
        Bei 17^x mod 97 wiederholt sich das Muster nach 96 Schritten, danach sieht man wieder Regelmäßigkeit.

        Deshalb soll die Zahl hinter "mod" sehr, sehr groß sein.
        Dann dauert es extrem lange, bis sich die Werte wiederholen, und in der Praxis lässt sich nichts erraten.
      `,
    },
  },
};
