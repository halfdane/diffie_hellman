import { renderText } from "../content/render";
import type { Channel } from "./channel";
import { type Action, actionForKey } from "./keys";
import { next, type Position } from "./navigation";
import { setTheme } from "./theme";
import { type SlideDef, stepCountOf } from "./types";

const WORDS = {
  slide: "Folie",
  step: "Schritt",
  now: "Jetzt",
  next: "Als Nächstes",
  end: "Ende der Präsentation",
  noText: "(kein Text)",
  restart: "Timer neu starten",
  pageTitle: "Notizen",
} as const;

const NAV: readonly Action[] = ["next", "prev", "first", "last"];

export function formatElapsed(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  cls: string,
  text?: string,
) {
  const node = document.createElement(tag);
  node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

/**
 * The notes window (`?view=notes`). It shows the notes of the audience window's current step,
 * a preview of the next step, counters and a timer. Its navigation keys move the audience
 * window. Returns a function that unmounts it and tells the audience window it is gone.
 */
export function mountNotesView(
  root: HTMLElement,
  defs: readonly SlideDef[],
  channel: Channel,
  now: () => number = () => performance.now(),
  keyTarget: EventTarget = document,
): () => void {
  const counts = defs.map(stepCountOf);
  let pos: Position = { slide: 0, step: 0 };
  let start = now();

  const head = el("header", "deck-notes-head");
  const counter = el("span", "deck-notes-counter");
  const timer = el("span", "deck-notes-timer", formatElapsed(0));
  const restart = el("button", "deck-notes-restart", WORDS.restart);
  restart.type = "button";
  restart.addEventListener("click", () => {
    start = now();
    tick();
  });
  head.append(counter, timer, restart);

  const current = el("section", "deck-notes-current");
  const upcoming = el("section", "deck-notes-next");
  root.replaceChildren(head, current, upcoming);
  document.title = WORDS.pageTitle;

  const block = (
    label: string,
    def: SlideDef | undefined,
    step: number,
  ): HTMLElement[] => {
    const s = def?.steps[step];
    const texts = [
      ...renderText(s?.cue ?? "", "deck-note-cue"),
      ...renderText(s?.speak ?? "", "deck-note-speak"),
      ...renderText(s?.aside ?? "", "deck-note-aside"),
    ];
    return [
      el("h2", "deck-notes-label", label),
      ...(texts.length ? texts : [el("p", "deck-note-empty", WORDS.noText)]),
    ];
  };

  function render(): void {
    const def = defs[pos.slide];
    counter.textContent = `${WORDS.slide} ${pos.slide + 1}/${defs.length}: ${def?.title ?? ""}, ${WORDS.step} ${pos.step + 1}/${counts[pos.slide] ?? 1}`;
    current.replaceChildren(...block(WORDS.now, def, pos.step));

    const n = next(pos, counts);
    if (n.slide === pos.slide && n.step === pos.step) {
      upcoming.replaceChildren(
        el("h2", "deck-notes-label", WORDS.next),
        el("p", "deck-note-empty", WORDS.end),
      );
    } else {
      const label =
        n.slide === pos.slide
          ? WORDS.next
          : `${WORDS.next}: ${defs[n.slide]?.title ?? ""}`;
      upcoming.replaceChildren(...block(label, defs[n.slide], n.step));
    }
  }

  function tick(): void {
    timer.textContent = formatElapsed(now() - start);
  }

  const unlisten = channel.listen((message) => {
    if (message.type === "theme") setTheme(message.theme);
    if (message.type !== "pos") return;
    pos = { slide: message.slide, step: message.step };
    render();
  });

  const onKey = (e: Event): void => {
    const k = e as KeyboardEvent;
    if (k.ctrlKey || k.metaKey || k.altKey) return;
    const action = actionForKey(k.key);
    if (!action || !NAV.includes(action)) return;
    k.preventDefault();
    k.stopPropagation();
    channel.post({ type: "action", action });
  };
  keyTarget.addEventListener("keydown", onKey);

  const interval = setInterval(tick, 1000);
  const bye = (): void => channel.post({ type: "bye" });
  window.addEventListener("pagehide", bye);

  render();
  channel.post({ type: "hello" });

  return () => {
    clearInterval(interval);
    keyTarget.removeEventListener("keydown", onKey);
    window.removeEventListener("pagehide", bye);
    unlisten();
    bye();
    root.replaceChildren();
  };
}
