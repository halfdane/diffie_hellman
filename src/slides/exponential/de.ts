import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Exponentialfunktion",
  steps: {
    plus: {
      show: { label: "f(x) = 17 + x" },
      speak: `
        Lasst uns mal anschauen welchen Effekt diese Modulo-Rechnungen auf verschiedene Operationen hat.

        Hier haben wir wieder eine Funktion.
        Ich stecke das x rein, also die position hier unten auf der X-Achse,
        und ich bekomme 17 plus diese Position wieder raus, und das ist dann die Position hier auf der Y-Achse.
        Man kann also sehen, das hier ganz links, da wo die X-Achse anfängt, also 17 plus 0 berechnet wurde,
        und deswegen fängt der graph auch erst etwas weiter oben an.
        Aber dann geht's ganz simpel weiter: jedes mal wenn ich ein bisschen nach rechts gehe,
        geht der graph auch genauso nach oben. Ganz einfach, und auch vorhersagbar.

        Sowas lieben Hacker natürlich: wenn die funktion vorhersagbar ist, dann können sie ganz leicht raten,
        wie's weitergeht: ein stück nach rechts, ein stück nach oben.
      `,
      cue: "Jeweils auf X- und Y-Achse zeigen.",
    },
    "plus-mod": {
      show: { label: "f(x) = 17 + x mod 97" },
      speak: `
        Und kombiniert mit modulo sieht das dann so aus.
        Also immer noch für jeden schritt nach rechts einen schritt nach oben,
        nur dass jetzt da oben abgeschnitten wird, und es hier unten weitergeht.
        Halt genauso wie das bei dieser Modulo-Uhr eben auch war.

        halt immer nach oben, bis zur 97, und dann geht's unten wieder weiter.
        Für Hacker jetzt auch echt nicht so schwer zu erraten wie's weitergeht.
      `,
      cue: "Mit dem Finger zeigen, wie der Graph nach oben steigt und unten weitergeht.",
    },
    times: {
      show: { label: "f(x) = 17 * x" },
      speak: `
        Wenn die Operation jetzt nicht plus ist sondern Mal, dann sieht's eigentlich ganz ähnlich aus,
        nur dass der Graph jetzt steiler nach oben geht.
      `,
    },
    "times-mod": {
      show: { label: "f(x) = 17 * x mod 97" },
      speak: `
        und mit modulo wird wieder oben bei der 97 abgeschnitten und es geht unten weiter.
        Ja, sind jetzt zwar keine richtigen Linien, aber schon noch ein klar erkennbares Muster.
        Und für Hacker auch immer noch richtig leicht zu erraten.
      `,
    },
    power: {
      show: { label: "f(x) = 17^x" },
      speak: `
        Ja und mit Potenzierung, also 17 hoch x, da geht's jetzt so schnell nach oben, dass man fast gar nichts mehr erkennt.
        Moment, ich zoome mal raus, dann sieht man's besser
      `,
    },
    "zoom-out": {
      speak: `
        Das ist nämlich diese typische Hockey-Schläger-Form, die Exponentielle Funktionen normalerweise haben: links ist
        das erstmal noch ganz flach, aber wenn's dann losgeht wird die Funktion ganz schnell sehr, sehr groß.
        Ist in dieser Form für Hacker aber immer noch sehr leicht zu erraten.
      `,
    },
    probe: {
      speak: `
        Schau mal, der Zusammenhang von "ein schritt zur seite" und "ein schritt nach oben oder unten" ist ganz klar zu
        sehen: wenn ich jetzt hier die x-achse nach links gehe, bewegt sich der zugehörige Wert auf der y-achse immer
        noch total vorhersagbar
      `,
    },
    "probe-left": { speak: "So ich zoome mal wieder rein" },
    "zoom-in": {
      speak: "Aber mit modulo sieht das ganze dann schon ganz anders aus",
    },
    "power-mod": {
      show: { label: "f(x) = 17^x mod 97" },
      speak: "und da ist der zusammenhang dann plötzlich gar nicht mehr klar",
    },
    "probe-mod": { speak: "" },
    "probe-mod-left": {
      speak: `
        Das bedeutet eben, dass es ganz und gar nicht einfach ist zu erraten welcher wert aus der Funktion herauskommt.
        Nicht mal für Computer.
      `,
    },
    period: {
      speak: `
        zumindest so lange wir uns auf den Bereich bis zur modulo-Zahl, also 97, beschränken.
        Außerhalb wiederholt sich dieses Chaos, und es entstehen wieder Muster.
        Das ist der Grund, warum der Modulo-Teil gerne sehr, sehr groß sein soll
      `,
    },
  },
};
