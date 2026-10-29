import { ACTIONS, type Action, keysFor } from "./keys";
import { URL_PARAMS, type UrlParam } from "./options";

/** Words of the help. Kept here because they belong to the deck, not to a slide. */
const WORDS = {
  title: "Hilfe",
  open: "Hilfe anzeigen",
  close: "Schließen",
  keys: "Tasten",
  urlParams: "Parameter in der Adresse",
  features: "Weitere Funktionen",
} as const;

export const KEY_LABELS: Record<string, string> = {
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
};

export const ACTION_TEXT: Record<Action, string> = {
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
};

export const PARAM_TEXT: Record<UrlParam, { example: string; text: string }> = {
  shop: {
    example: "?shop=otto.de",
    text: "Name des Ladens auf Folie 2 und in den Texten (Standard: ebay)",
  },
  lang: {
    example: "?lang=de",
    text: "Sprache der Folien (bisher gibt es nur de)",
  },
  notes: {
    example: "?notes=below",
    text: "Startet mit den Notizen unter der Folie statt mit dem Lesetext",
  },
};

export const FEATURE_TEXT: readonly string[] = [
  "Die Adresse enthält die Position: #7.3 ist Folie 7, Schritt 3. Neu laden bleibt an der Stelle.",
  "Unter der Folie steht der Lesetext. Der Griff am oberen Rand des Textfelds ändert die Höhe, ein Doppelklick setzt sie zurück.",
  "Das Notizfenster zeigt die Notizen zum Vortrag mit Zeitmesser. Alle Tasten wirken auch dort und steuern die Folien im Hauptfenster. Nur die Hilfe bleibt im Notizfenster.",
  "Blockiert der Browser das Notizfenster, erscheinen die Notizen unter der Folie.",
];

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function section(heading: string, body: HTMLElement): HTMLElement {
  const box = el("section", "deck-help-section");
  box.append(el("h3", "", heading), body);
  return box;
}

function definitions(rows: [string[], string][]): HTMLElement {
  const list = el("dl", "deck-help-list");
  for (const [terms, text] of rows) {
    const dt = el("dt");
    for (const term of terms) dt.append(el("kbd", "", term));
    list.append(dt, el("dd", "", text));
  }
  return list;
}

export interface Help {
  readonly button: HTMLButtonElement;
  readonly panel: HTMLElement;
  isOpen(): boolean;
  open(): void;
  close(): void;
  toggle(): void;
}

let instances = 0;

/**
 * The help: a small button in the top right corner and a panel with the keys, the URL
 * parameters and a few more features. Both are added to `root`. The panel is a dialog like the
 * overview, built from the key map and the option names, so it cannot fall behind them.
 */
export function mountHelp(root: HTMLElement): Help {
  const id = `deck-help-${++instances}`;

  const button = el("button", "deck-help-button", "?");
  button.type = "button";
  button.setAttribute("aria-label", WORDS.open);
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-controls", id);

  const panel = el("div", "deck-help");
  panel.id = id;
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", WORDS.title);

  const card = el("div", "deck-help-card");
  const closeButton = el("button", "deck-help-close", WORDS.close);
  closeButton.type = "button";
  const head = el("header", "deck-help-head");
  head.append(el("h2", "", WORDS.title), closeButton);

  const keyRows: [string[], string][] = ACTIONS.map((action) => [
    keysFor(action).map((key) => KEY_LABELS[key] ?? key),
    ACTION_TEXT[action],
  ]);
  const paramRows: [string[], string][] = URL_PARAMS.map((name) => [
    [PARAM_TEXT[name].example],
    PARAM_TEXT[name].text,
  ]);
  const features = el("ul", "deck-help-features");
  for (const text of FEATURE_TEXT) features.append(el("li", "", text));

  card.append(
    head,
    section(WORDS.keys, definitions(keyRows)),
    section(WORDS.urlParams, definitions(paramRows)),
    section(WORDS.features, features),
  );
  panel.append(card);
  root.append(button, panel);

  let before: HTMLElement | null = null;

  const open = (): void => {
    if (!panel.hidden) return;
    before = document.activeElement as HTMLElement | null;
    panel.hidden = false;
    button.setAttribute("aria-expanded", "true");
    closeButton.focus();
  };
  const close = (): void => {
    if (panel.hidden) return;
    panel.hidden = true;
    button.setAttribute("aria-expanded", "false");
    (before ?? button).focus?.();
    before = null;
  };
  const toggle = (): void => (panel.hidden ? open() : close());

  button.addEventListener("click", (e) => {
    toggle();
    // After mouse use the button gives the focus back, so the keys navigate again.
    if (e.detail > 0) button.blur();
  });
  closeButton.addEventListener("click", close);
  panel.addEventListener("click", (e) => {
    if (e.target === panel) close();
  });

  return { button, panel, isOpen: () => !panel.hidden, open, close, toggle };
}
