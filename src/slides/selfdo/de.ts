import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Selber machen",
  steps: {
    main: {
      show: {
        heading: "Selber machen",
        formAlt:
          "Formular für den Schlüsseltausch mit grünen öffentlichen und roten geheimen Feldern",
      },
      speak: `
        Ich geh das ganze jetzt einmal langsam durch.
        Hört bitte noch einen moment zu bevor ihr anfangt, sonst klappts gleich nicht.

        Die grünen Felder sind öffentlich, die dürft ihr immer einfach austauschen wenn euch danach ist.
        Aber die roten sind geheim. die bitte euern Partner*innen nicht verraten.

        Als erstes sucht sich einer von euch die Werte von g und p aus.
        Dazu könnt ihr die ausgeteilten W10 als Zufallszahlen-generator nehmen.
        Einfach 4 bis 10 mal würfeln, so wie ihr Lust habt, und das würfelergebnis als nächste Ziffer eintippern.
        Ganz wichtig: einer bestimmt den Wert von g und p, und das gilt dann für beide.

        Danach trägt jeder für sich einen geheimen wert als key in das rote feld ein,
        und das formular berechnet daraus automatisch im nächsten grünen Feld den wert, den ihr euren Partnern mitteilt.
        Das heißt ihr bekommt auch alle von euren Partnern einen Wert. Den tragt ihr einfach im _nächsten_ Feld ein.
        Und das war's schon: im letzten Feld hat das formular für euch den gemeinsamen Schlüssel berechnet.

        Obwohl der in einem roten feld ist, dürft ihr trotzdem einmal luschern,
        ob da auch wirklich das gleiche bei rausgekommen ist.

        Für ganz motivierte ist darunter auch ein naives Encryption-Schema,
        mit dem ihr euren gemeinsamen schlüssel zum verschlüsseln und entschlüsseln einfacher nachrichten benutzen könnt
        - das sind dann die nachrichten, die durchs internet zu euren Partnern geschickt werden können.

        Damit sind wir schon fast am ende. Ihr seht, das ist alles gar kein Hexenwerk.
        Aber bedenkt bitte, falls ihr selbst progammiert: never roll your own crypto - schreibt niemals eure verschlüsselung selbst!
        Wenn das jetzt alles so einfach wirkt, dann vor allem, weil wir ganz elementar wichtige aspekte einfach weggelassen haben.
        Es ging hier nur darum, den Wirkmechanismus nachzuvollziehen.
        Wenn ihr das vernünftig selber programmieren wollt, werdet ihr leider doch nicht um die Mathe-Vorlesungen herumkommen.
      `,
      cue: `
        Zwei vorbereitete Browserfenster links und rechts aktivieren, beide mit dem Formular.
        Remote, bei zu vielen Leuten oder ohne Tische: den Würfel-Knopf im Formular erklären und benutzen.
        Viel Zeit einplanen, meist ist Einzelbetreuung nötig.
        Je nach Stimmung der schnelleren Teilnehmer: Man-In-The-Middle mit zwei Formularen vorführen (je ein
        Schlüsseltausch mit jeder Seite eines Paares), danach erklären, dass der Schlüsseltausch nur dazu da ist,
        dass niemand mitliest, und dass Zertifikate (ähnliche, aber komplexere Mathematik) sicherstellen,
        dass am anderen Ende der richtige Server sitzt. Nicht Teil dieses Workshops.
      `,
      aside: `
        Der Workshop verlässt sich nicht auf Primzahlen: Der Schlüsseltausch funktioniert für jeden Modulus,
        gezeigt wird die Kommutativität, nicht die Sicherheit.
        Das Verschlüsselungsschema unter dem Formular ist bewusst naiv; echte Verschlüsselung muss viel mehr
        berücksichtigen, zum Beispiel Seitenkanalangriffe.
      `,
    },
  },
};
