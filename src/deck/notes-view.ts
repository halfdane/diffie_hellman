import { renderText } from "../content/render";
import type { Channel } from "./channel";
import { mountHelp } from "./help";
import { actionForKey, FORWARDED } from "./keys";
import type { Position } from "./navigation";
import { createNoteStream, flatIndex, flattenSteps } from "./note-stream";
import { setTheme } from "./theme";
import { type SlideDef, stepCountOf } from "./types";

const WORDS = {
  slide: "Folie",
  step: "Schritt",
  restart: "Timer neu starten",
  pageTitle: "Notizen",
} as const;

function formatElapsed(ms: number): string {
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
 * The notes window (`?view=notes`). It shows the narration as one stream around the audience
 * window's current step, counters and a timer. Its navigation keys move the audience window.
 * Returns a function that unmounts it and tells the audience window it is gone.
 */
export function mountNotesView(
  root: HTMLElement,
  defs: readonly SlideDef[],
  channel: Channel,
  now: () => number = () => performance.now(),
  keyTarget: EventTarget = document,
): () => void {
  const counts = defs.map(stepCountOf);
  const stream = createNoteStream(flattenSteps(defs));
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

  const extras = el("section", "deck-note-extras");
  root.replaceChildren(head, extras, stream.element);
  // The help of this window only: its key is not passed on, so it never shows on the projector.
  const help = mountHelp(root);
  document.title = WORDS.pageTitle;

  function render(): void {
    const def = defs[pos.slide];
    counter.textContent = `${WORDS.slide} ${pos.slide + 1}/${defs.length}: ${def?.title ?? ""}, ${WORDS.step} ${pos.step + 1}/${counts[pos.slide] ?? 1}`;
    const s = def?.steps[pos.step];
    extras.replaceChildren(
      ...renderText(s?.cue ?? "", "deck-note-cue"),
      ...renderText(s?.aside ?? "", "deck-note-aside"),
    );
    stream.update(flatIndex(counts, pos));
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
    if (action === "help" || (action === "close" && help.isOpen())) {
      k.preventDefault();
      k.stopPropagation();
      if (action === "help") help.toggle();
      else help.close();
      return;
    }
    if (help.isOpen()) {
      k.stopPropagation();
      return;
    }
    if (!action || !FORWARDED.includes(action)) return;
    k.preventDefault();
    k.stopPropagation();
    channel.post({ type: "action", action });
  };
  keyTarget.addEventListener("keydown", onKey);

  const interval = setInterval(tick, 1000);
  const bye = (): void => channel.post({ type: "bye" });
  window.addEventListener("pagehide", bye);
  const recenter = (): void => stream.recenter();
  window.addEventListener("resize", recenter);

  render();
  channel.post({ type: "hello" });

  return () => {
    clearInterval(interval);
    keyTarget.removeEventListener("keydown", onKey);
    window.removeEventListener("pagehide", bye);
    window.removeEventListener("resize", recenter);
    unlisten();
    bye();
    root.replaceChildren();
  };
}
