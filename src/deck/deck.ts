import { renderText } from "../content/render";
import { broadcastChannel, type Channel, type DeckMessage } from "./channel";
import { type Help, mountHelp } from "./help";
import { type Action, actionForKey, FORWARDED } from "./keys";
import {
  formatHash,
  jump,
  next,
  type Position,
  parseHash,
  prev,
} from "./navigation";
import {
  createNoteStream,
  type FlatStep,
  flatIndex,
  flattenSteps,
  type NoteStream,
} from "./note-stream";
import { applyFit, STAGE } from "./stage";
import { type Theme, toggleTheme } from "./theme";
import { type Slide, type SlideDef, stepCountOf } from "./types";

type NotesMode = "read" | "below" | "window" | "off";

/** Share of the window height the notes below the slide take. The stage fits into the rest. */
export const NOTES_SHARE = 0.3;
/** The panel can be dragged between these shares of the window height. */
export const NOTES_SHARE_MIN = 0.15;
export const NOTES_SHARE_MAX = 0.6;
/** Share per arrow key press on the drag handle. */
const NOTES_SHARE_KEY_STEP = 0.02;

export interface DeckOptions {
  /** Link to the notes window. Null disables the notes window. */
  channel?: Channel | null;
  /** Opens the notes window. Must run inside the key handler, so the browser allows it. */
  openNotes?: () => Window | null;
}

/** Words of the deck itself. Kept here because they belong to the deck, not to a slide. */
const WORDS = {
  notesLabel: "Notizen",
  readLabel: "Text zum Nachlesen",
  resizeLabel: "Höhe des Textfelds ändern",
  noText: "(kein Text)",
  overviewLabel: "Übersicht",
  blocked:
    "Das Notizfenster wurde vom Browser blockiert. Bitte Popups für diese Seite erlauben und n erneut drücken.",
  theme: { light: "Helles Design", dark: "Dunkles Design" },
  mode: {
    read: "Lesetext unter der Folie",
    off: "Notizen aus",
    below: "Notizen unter der Folie",
    window: "Notizen im eigenen Fenster",
  },
} as const;

function notesUrl(): string {
  const url = new URL(location.href);
  url.searchParams.set("view", "notes");
  url.searchParams.delete("notes");
  url.hash = "";
  return url.toString();
}

const defaultOpenNotes = (): Window | null =>
  window.open(notesUrl(), "diffie-hellman-notes", "popup,width=900,height=700");

/** Runtime that connects slides, navigation, hash, overview and notes. */
export class Deck {
  private readonly counts: number[];
  private readonly flat: FlatStep[];
  private pos: Position = { slide: 0, step: 0 };
  private current: Slide | null = null;
  private currentIndex = -1;

  private stage: HTMLElement;
  private slideHost: HTMLElement;
  private notes: HTMLElement | null = null;
  private notesExtras: HTMLElement | null = null;
  private notesGrip: HTMLElement | null = null;
  /** Share of the window height for the panel. Changed by dragging, kept while the deck lives. */
  private notesShare = NOTES_SHARE;
  private stream: NoteStream | null = null;
  private notesMode: NotesMode = "read";
  private notesBlocked = false;
  /** Set once `t` was pressed. Until then the system setting applies. */
  private theme: Theme | null = null;
  private notesWindow: Window | null = null;
  private readonly channel: Channel | null;
  private readonly openNotes: () => Window | null;
  private unlisten: (() => void) | null = null;
  private readonly live: HTMLElement;
  private readonly help: Help;
  private overview: HTMLElement | null = null;
  private thumbs: Slide[] = [];

  constructor(
    private readonly root: HTMLElement,
    private readonly defs: readonly SlideDef[],
    options: DeckOptions = {},
  ) {
    this.channel =
      options.channel === undefined ? broadcastChannel() : options.channel;
    this.openNotes = options.openNotes ?? defaultOpenNotes;
    this.counts = defs.map(stepCountOf);
    this.flat = flattenSteps(defs);
    this.stage = document.createElement("div");
    this.stage.className = "deck-stage";
    this.slideHost = document.createElement("div");
    this.slideHost.className = "deck-slide";
    this.stage.append(this.slideHost);
    this.live = document.createElement("div");
    this.live.className = "deck-live";
    this.live.setAttribute("aria-live", "polite");
    this.root.replaceChildren(this.stage, this.live);
    this.help = mountHelp(this.root);
  }

  start(): void {
    document.addEventListener("keydown", this.onKey);
    window.addEventListener("popstate", this.onHash);
    window.addEventListener("hashchange", this.onHash);
    window.addEventListener("resize", this.onResize);
    this.unlisten = this.channel?.listen(this.onMessage) ?? null;
    if (new URLSearchParams(location.search).get("notes") === "below")
      this.notesMode = "below";
    this.onResize();
    this.show(parseHash(location.hash, this.counts), "replace");
  }

  stop(): void {
    document.removeEventListener("keydown", this.onKey);
    window.removeEventListener("popstate", this.onHash);
    window.removeEventListener("hashchange", this.onHash);
    window.removeEventListener("resize", this.onResize);
    this.unlisten?.();
    this.unlisten = null;
    this.closeOverview();
    this.current?.dispose();
    this.current = null;
  }

  private onKey = (e: KeyboardEvent): void => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    // A focused form control (for example a slider reached with Tab) keeps its own keys.
    const target = e.target;
    if (
      target instanceof Element &&
      target.closest("input, textarea, select, [contenteditable]")
    ) {
      return;
    }
    const action = actionForKey(e.key);
    if (!action) return;
    e.preventDefault();
    this.perform(action);
  };

  private onMessage = (message: DeckMessage): void => {
    if (message.type === "hello") {
      this.postPosition();
      if (this.theme) this.channel?.post({ type: "theme", theme: this.theme });
    }
    if (message.type === "bye" && this.notesMode === "window") {
      this.notesWindow = null;
      this.setNotesMode("off");
    }
    if (message.type === "action" && FORWARDED.includes(message.action)) {
      this.perform(message.action);
    }
  };

  private postPosition(): void {
    this.channel?.post({
      type: "pos",
      slide: this.pos.slide,
      step: this.pos.step,
    });
  }

  private onResize = (): void => {
    const notes = this.notes
      ? Math.round(window.innerHeight * this.notesShare)
      : 0;
    if (this.notes) this.notes.style.height = `${notes}px`;
    applyFit(this.stage, {
      width: window.innerWidth,
      height: window.innerHeight - notes,
    });
    this.stream?.recenter();
    this.fitThumbs();
  };

  /** Thumbnails are the stage drawn small: scale them to the width of their cell. */
  private fitThumbs(): void {
    for (const thumb of this.overview?.querySelectorAll<HTMLElement>(
      ".deck-thumb",
    ) ?? []) {
      const inner = thumb.firstElementChild as HTMLElement | null;
      if (inner && thumb.clientWidth > 0) {
        inner.style.transform = `scale(${thumb.clientWidth / STAGE.width})`;
      }
    }
  }

  private onHash = (): void => {
    const target = parseHash(location.hash, this.counts);
    if (
      target.slide !== this.pos.slide ||
      target.step !== this.pos.step ||
      !this.current
    ) {
      this.show(target, "none");
    }
  };

  private perform(action: Action): void {
    if (action === "help") {
      this.help.toggle();
      return;
    }
    if (action === "close") {
      if (this.help.isOpen()) this.help.close();
      else this.closeOverview();
      return;
    }
    if (this.help.isOpen()) return; // the open help has the keys to itself
    if (action === "overview") {
      if (this.overview) this.closeOverview();
      else this.openOverview();
      return;
    }
    if (action === "notes") {
      this.toggleNotes();
      return;
    }
    if (action === "theme") {
      this.switchTheme();
      return;
    }
    if (this.overview) return; // no navigation while the overview is open

    switch (action) {
      case "next":
        this.show(next(this.pos, this.counts), "auto");
        break;
      case "prev":
        this.show(prev(this.pos, this.counts), "auto");
        break;
      case "first":
        this.show(jump(0, this.counts), "auto");
        break;
      case "last":
        this.show(jump(this.counts.length - 1, this.counts), "auto");
        break;
    }
  }

  /** `history`: how the URL hash is updated. */
  private show(pos: Position, history: "auto" | "replace" | "none"): void {
    const slideChanged = pos.slide !== this.currentIndex;
    if (slideChanged) {
      this.current?.dispose();
      const def = this.defs[pos.slide] as SlideDef;
      this.slideHost.replaceChildren();
      this.current = def.create(this.slideHost);
      this.currentIndex = pos.slide;
    }
    this.pos = pos;
    this.current?.render(pos.step);
    this.renderNotes();
    this.postPosition();

    const hash = formatHash(pos);
    if (history === "none") {
      // A hash typed by hand may be out of range: show the clamped position and say so in the URL.
      if (location.hash !== hash) window.history.replaceState(null, "", hash);
      return;
    }
    if (history === "replace" || !slideChanged) {
      window.history.replaceState(null, "", hash);
    } else {
      window.history.pushState(null, "", hash);
    }
  }

  /** t: light <-> dark, starting from the system setting. The notes window follows. */
  private switchTheme(): void {
    this.theme = toggleTheme();
    this.live.textContent = WORDS.theme[this.theme];
    this.channel?.post({ type: "theme", theme: this.theme });
  }

  /**
   * n: read -> window -> off -> read. A blocked popup falls back to `below` (the narration under
   * the slide, with a hint). `?notes=below` starts there, and n tries the popup from there too.
   */
  private toggleNotes(): void {
    if (this.notesMode === "off") {
      this.setNotesMode("read");
      return;
    }
    if (
      this.notesMode === "read" ||
      (this.notesMode === "below" && !this.notesBlocked)
    ) {
      const w = this.openNotes();
      if (!w) {
        this.notesBlocked = true;
        this.setNotesMode("below");
        return;
      }
      this.notesWindow = w;
      this.setNotesMode("window");
      return;
    }
    this.notesWindow?.close();
    this.notesWindow = null;
    this.setNotesMode("off");
  }

  private setNotesMode(mode: NotesMode): void {
    if (mode !== "below") this.notesBlocked = false;
    this.notesMode = mode;
    this.live.textContent =
      this.notesBlocked && mode === "below" ? WORDS.blocked : WORDS.mode[mode];
    this.renderNotes();
    this.onResize();
  }

  /** Removes the panel below the slide, if there is one. The stage gets the room back. */
  private removeNotes(): void {
    if (!this.notes) return;
    this.notes.remove();
    this.notes = null;
    this.notesExtras = null;
    this.notesGrip = null;
    this.stream = null;
    this.onResize();
  }

  /** The panel below the slide: `read` text or the narration stream, depending on the mode. */
  private renderNotes(): void {
    // `off` and `window`: no note text in the audience DOM at all.
    const kind =
      this.notesMode === "read"
        ? "read"
        : this.notesMode === "below"
          ? "stream"
          : null;
    if (kind === null || this.notes?.dataset.kind !== kind) this.removeNotes();
    if (kind === "read") this.renderRead();
    else if (kind === "stream") this.renderStream();
  }

  private createPanel(kind: "read" | "stream", label: string): HTMLElement {
    const panel = document.createElement("aside");
    panel.dataset.notes = "";
    panel.dataset.kind = kind;
    panel.setAttribute("role", "complementary");
    panel.setAttribute("aria-label", label);
    this.notesGrip = this.createGrip();
    panel.append(this.notesGrip);
    return panel;
  }

  private setNotesShare(share: number): void {
    this.notesShare = Math.min(
      NOTES_SHARE_MAX,
      Math.max(NOTES_SHARE_MIN, share),
    );
    this.onResize();
  }

  /** The handle on the top edge of the panel: drag it, or use the arrow keys when it has focus. */
  private createGrip(): HTMLElement {
    const grip = document.createElement("div");
    grip.className = "deck-notes-grip";
    grip.tabIndex = 0;
    grip.setAttribute("role", "separator");
    grip.setAttribute("aria-orientation", "horizontal");
    grip.setAttribute("aria-label", WORDS.resizeLabel);
    let dragging = false;
    grip.addEventListener("pointerdown", (e) => {
      dragging = true;
      grip.setPointerCapture?.(e.pointerId);
      e.preventDefault();
    });
    grip.addEventListener("pointermove", (e) => {
      if (dragging)
        this.setNotesShare(
          (window.innerHeight - e.clientY) / window.innerHeight,
        );
    });
    const stop = () => {
      dragging = false;
      // After mouse use the handle gives the focus back, so the arrow keys navigate again.
      grip.blur();
    };
    grip.addEventListener("pointerup", stop);
    grip.addEventListener("pointercancel", stop);
    grip.addEventListener("dblclick", () => this.setNotesShare(NOTES_SHARE));
    grip.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
      const sign = e.key === "ArrowUp" ? 1 : -1;
      this.setNotesShare(this.notesShare + sign * NOTES_SHARE_KEY_STEP);
      e.preventDefault();
      e.stopPropagation();
    });
    return grip;
  }

  /** `read`: the text for self-learners. Nothing of the narration. */
  private renderRead(): void {
    if (!this.notes) {
      this.notes = this.createPanel("read", WORDS.readLabel);
      this.root.append(this.notes);
      this.onResize();
    }
    const step = this.defs[this.pos.slide]?.steps[this.pos.step];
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
    this.notes.replaceChildren(
      ...(this.notesGrip ? [this.notesGrip] : []),
      body,
    );
  }

  /** `below`: the narration stream and the `cue` and `aside` of the current step. */
  private renderStream(): void {
    if (!this.notes || !this.notesExtras || !this.stream) {
      this.notes = this.createPanel("stream", WORDS.notesLabel);
      this.notesExtras = document.createElement("div");
      this.notesExtras.className = "deck-note-extras";
      this.stream = createNoteStream(this.flat);
      this.notes.append(this.notesExtras, this.stream.element);
      this.root.append(this.notes);
      this.onResize();
    }
    const step = this.defs[this.pos.slide]?.steps[this.pos.step];
    const parts: HTMLElement[] = [];
    if (this.notesBlocked) {
      const p = document.createElement("p");
      p.className = "deck-note-blocked";
      p.textContent = WORDS.blocked;
      parts.push(p);
    }
    parts.push(
      ...renderText(step?.cue ?? "", "deck-note-cue"),
      ...renderText(step?.aside ?? "", "deck-note-aside"),
    );
    this.notesExtras.replaceChildren(...parts);
    this.stream.update(flatIndex(this.counts, this.pos));
  }

  private openOverview(): void {
    const overlay = document.createElement("div");
    overlay.className = "deck-overview";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-label", WORDS.overviewLabel);

    this.defs.forEach((def, i) => {
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "deck-overview-cell";
      cell.addEventListener("click", () => {
        this.closeOverview();
        this.show(jump(i, this.counts), "auto");
      });

      const thumb = document.createElement("div");
      thumb.className = "deck-thumb";
      // A thumbnail is a picture: no focus, no tab stops (the `selfdo` slide has live form fields).
      thumb.setAttribute("inert", "");
      const inner = document.createElement("div");
      inner.className = "deck-thumb-inner deck-slide";
      thumb.append(inner);

      const label = document.createElement("span");
      label.className = "deck-overview-label";
      label.textContent = `${i + 1} ${def.title}`;

      cell.append(thumb, label);
      overlay.append(cell);

      const slide = def.create(inner);
      slide.render(stepCountOf(def) - 1);
      this.thumbs.push(slide);
    });

    this.overview = overlay;
    this.stage.setAttribute("inert", "");
    this.root.append(overlay);
    this.fitThumbs();
  }

  private closeOverview(): void {
    for (const t of this.thumbs) t.dispose();
    this.thumbs = [];
    this.overview?.remove();
    this.overview = null;
    this.stage.removeAttribute("inert");
  }
}
