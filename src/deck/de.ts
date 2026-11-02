import type { DeckText } from "./text";

export const de: DeckText = {
  theme: { light: "Helles Design", dark: "Dunkles Design" },
  notesMode: {
    read: "Lesetext unter der Folie",
    off: "Notizen aus",
    below: "Notizen unter der Folie",
    window: "Notizen im eigenen Fenster",
  },
  blocked:
    "Das Notizfenster wurde vom Browser blockiert. Bitte Popups für diese Seite erlauben und n erneut drücken.",
  noText: "(kein Text)",
  overviewLabel: "Übersicht",
  noBroadcast:
    "Dieser Browser kann kein Notizfenster öffnen (BroadcastChannel fehlt).",
  notesPanel: {
    notesLabel: "Notizen",
    readLabel: "Text zum Nachlesen",
    resizeLabel: "Höhe des Textfelds ändern",
  },
  notesView: {
    slide: "Folie",
    step: "Schritt",
    restart: "Timer neu starten",
    pageTitle: "Notizen",
  },
  help: {
    title: "Hilfe",
    open: "Hilfe anzeigen",
    close: "Schließen",
    keysHeading: "Tasten",
    urlParamsHeading: "Parameter in der Adresse",
    featuresHeading: "Weitere Funktionen",
    keyLabels: {
      ArrowRight: "Pfeil rechts",
      ArrowDown: "Pfeil runter",
      " ": "Leertaste",
      PageDown: "Bild runter",
      ArrowLeft: "Pfeil links",
      ArrowUp: "Pfeil hoch",
      PageUp: "Bild hoch",
      Home: "Pos1",
      End: "Ende",
      m: "m",
      n: "n",
      t: "t",
      "?": "?",
      Escape: "Esc",
    },
    actions: {
      next: "Nächster Schritt",
      prev: "Vorheriger Schritt",
      first: "Erste Folie",
      last: "Letzte Folie",
      overview: "Übersicht aller Folien ein und aus",
      notes:
        "Wechselt zwischen Lesetext unter der Folie, Notizfenster und keinem Text",
      theme: "Wechselt zwischen hellem und dunklem Design",
      help: "Diese Hilfe ein und aus",
      close: "Schließt die Hilfe oder die Übersicht",
    },
    params: {
      shop: {
        example: "?shop=otto.de",
        text: "Name des Ladens auf Folie 2 und in den Texten (Standard: ebay)",
      },
      lang: {
        example: "?lang=de",
        text: "Sprache der Folien (bisher gibt es nur de)",
      },
      style: {
        example: "?style=southpark",
        text: "Zeichenstil der Bilder auf Folie 2: kurzgesagt oder southpark (Standard: kurzgesagt)",
      },
      notes: {
        example: "?notes=below",
        text: "Startet mit den Notizen unter der Folie statt mit dem Lesetext",
      },
    },
    features: [
      "Die Adresse enthält die Position: #7.3 ist Folie 7, Schritt 3. Neu laden bleibt an der Stelle.",
      "Unter der Folie steht der Lesetext. Der Griff am oberen Rand des Textfelds ändert die Höhe, ein Doppelklick setzt sie zurück.",
      "Das Notizfenster zeigt die Notizen zum Vortrag mit Zeitmesser. Alle Tasten wirken auch dort und steuern die Folien im Hauptfenster. Nur die Hilfe bleibt im Notizfenster.",
      "Blockiert der Browser das Notizfenster, erscheinen die Notizen unter der Folie.",
    ],
  },
};
