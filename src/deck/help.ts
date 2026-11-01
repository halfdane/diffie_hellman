import { el } from "../dom";
import { ACTIONS, keysFor } from "./keys";
import { URL_PARAMS } from "./options";
import type { DeckText } from "./text";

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
export function mountHelp(root: HTMLElement, words: DeckText["help"]): Help {
  const id = `deck-help-${++instances}`;

  const button = el("button", "deck-help-button", "?");
  button.type = "button";
  button.setAttribute("aria-label", words.open);
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-controls", id);

  const panel = el("div", "deck-help");
  panel.id = id;
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", words.title);

  const card = el("div", "deck-help-card");
  const closeButton = el("button", "deck-help-close", words.close);
  closeButton.type = "button";
  const head = el("header", "deck-help-head");
  head.append(el("h2", "", words.title), closeButton);

  const keyRows: [string[], string][] = ACTIONS.map((action) => [
    keysFor(action).map((key) => words.keyLabels[key] ?? key),
    words.actions[action],
  ]);
  const paramRows: [string[], string][] = URL_PARAMS.map((name) => [
    [words.params[name].example],
    words.params[name].text,
  ]);
  const features = el("ul", "deck-help-features");
  for (const text of words.features) features.append(el("li", "", text));

  card.append(
    head,
    section(words.keysHeading, definitions(keyRows)),
    section(words.urlParamsHeading, definitions(paramRows)),
    section(words.featuresHeading, features),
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
