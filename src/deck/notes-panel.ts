import { renderText } from "../content/render";
import type { Position } from "./navigation";
import {
  createNoteStream,
  type FlatStep,
  flatIndex,
  type NoteStream,
} from "./note-stream";
import type { SlideDef } from "./types";

/** Share of the window height the panel takes. The stage fits into the rest. */
export const NOTES_SHARE = 0.3;
/** The panel can be dragged between these shares of the window height. */
export const NOTES_SHARE_MIN = 0.15;
export const NOTES_SHARE_MAX = 0.6;
/** Share per arrow key press on the drag handle. */
const NOTES_SHARE_KEY_STEP = 0.02;

export const BLOCKED_TEXT =
  "Das Notizfenster wurde vom Browser blockiert. Bitte Popups für diese Seite erlauben und n erneut drücken.";

const WORDS = {
  notesLabel: "Notizen",
  readLabel: "Text zum Nachlesen",
  resizeLabel: "Höhe des Textfelds ändern",
  noText: "(kein Text)",
} as const;

/** `read`: the text for self-learners. `stream`: the narration with `cue` and `aside`. */
export type PanelKind = "read" | "stream";

export interface NotesPanel {
  /**
   * Shows the panel of this kind for a position, or removes it with `null`. Switching the kind
   * rebuilds the panel. `blocked` adds the hint that the browser blocked the notes window.
   */
  show(kind: PanelKind | null, pos: Position, blocked: boolean): void;
  /** Sets the height of the panel for the current window and returns it in px (0 without a panel). */
  layout(): number;
  /** Keeps the current step of the narration in the middle after a resize. */
  recenter(): void;
}

/**
 * The resizable panel below the slide. `onLayout` runs when the panel appears, disappears or
 * changes its height, so the stage can fit into the rest of the window.
 */
export function createNotesPanel(
  root: HTMLElement,
  defs: readonly SlideDef[],
  flat: readonly FlatStep[],
  counts: readonly number[],
  onLayout: () => void,
): NotesPanel {
  let panel: HTMLElement | null = null;
  let extras: HTMLElement | null = null;
  let grip: HTMLElement | null = null;
  let stream: NoteStream | null = null;
  /** Changed by dragging, kept while the deck lives. */
  let share = NOTES_SHARE;

  const setShare = (value: number): void => {
    share = Math.min(NOTES_SHARE_MAX, Math.max(NOTES_SHARE_MIN, value));
    onLayout();
  };

  /** The handle on the top edge of the panel: drag it, or use the arrow keys when it has focus. */
  function createGrip(): HTMLElement {
    const handle = document.createElement("div");
    handle.className = "deck-notes-grip";
    handle.tabIndex = 0;
    handle.setAttribute("role", "separator");
    handle.setAttribute("aria-orientation", "horizontal");
    handle.setAttribute("aria-label", WORDS.resizeLabel);
    let dragging = false;
    handle.addEventListener("pointerdown", (e) => {
      dragging = true;
      handle.setPointerCapture?.(e.pointerId);
      e.preventDefault();
    });
    handle.addEventListener("pointermove", (e) => {
      if (dragging)
        setShare((window.innerHeight - e.clientY) / window.innerHeight);
    });
    const stop = (): void => {
      dragging = false;
      // After mouse use the handle gives the focus back, so the arrow keys navigate again.
      handle.blur();
    };
    handle.addEventListener("pointerup", stop);
    handle.addEventListener("pointercancel", stop);
    handle.addEventListener("dblclick", () => setShare(NOTES_SHARE));
    handle.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
      const sign = e.key === "ArrowUp" ? 1 : -1;
      setShare(share + sign * NOTES_SHARE_KEY_STEP);
      e.preventDefault();
      e.stopPropagation();
    });
    return handle;
  }

  function create(kind: PanelKind, label: string): HTMLElement {
    const aside = document.createElement("aside");
    aside.dataset.notes = "";
    aside.dataset.kind = kind;
    aside.setAttribute("role", "complementary");
    aside.setAttribute("aria-label", label);
    grip = createGrip();
    aside.append(grip);
    return aside;
  }

  function remove(): void {
    if (!panel) return;
    panel.remove();
    panel = null;
    extras = null;
    grip = null;
    stream = null;
    onLayout();
  }

  function renderRead(pos: Position): void {
    if (!panel) {
      panel = create("read", WORDS.readLabel);
      root.append(panel);
      onLayout();
    }
    const step = defs[pos.slide]?.steps[pos.step];
    const body = document.createElement("div");
    body.className = "deck-note-read";
    const text = renderText(step?.read ?? "", "deck-note-read-text");
    if (text.length > 0) body.append(...text);
    else {
      const empty = document.createElement("p");
      empty.className = "deck-note-empty";
      empty.textContent = WORDS.noText;
      body.append(empty);
    }
    panel.replaceChildren(...(grip ? [grip] : []), body);
  }

  function renderStream(pos: Position, blocked: boolean): void {
    if (!panel || !extras || !stream) {
      panel = create("stream", WORDS.notesLabel);
      extras = document.createElement("div");
      extras.className = "deck-note-extras";
      stream = createNoteStream(flat);
      panel.append(extras, stream.element);
      root.append(panel);
      onLayout();
    }
    const step = defs[pos.slide]?.steps[pos.step];
    const parts: HTMLElement[] = [];
    if (blocked) {
      const p = document.createElement("p");
      p.className = "deck-note-blocked";
      p.textContent = BLOCKED_TEXT;
      parts.push(p);
    }
    parts.push(
      ...renderText(step?.cue ?? "", "deck-note-cue"),
      ...renderText(step?.aside ?? "", "deck-note-aside"),
    );
    extras.replaceChildren(...parts);
    stream.update(flatIndex(counts, pos));
  }

  return {
    show(kind, pos, blocked) {
      if (kind === null || panel?.dataset.kind !== kind) remove();
      if (kind === "read") renderRead(pos);
      else if (kind === "stream") renderStream(pos, blocked);
    },
    layout() {
      if (!panel) return 0;
      const px = Math.round(window.innerHeight * share);
      panel.style.height = `${px}px`;
      return px;
    },
    recenter() {
      stream?.recenter();
    },
  };
}
