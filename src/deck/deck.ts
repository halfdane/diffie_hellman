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
import { type FlatStep, flattenSteps } from "./note-stream";
import { type NotesMode, notesStep } from "./notes-mode";
import { BLOCKED_TEXT, createNotesPanel, type NotesPanel } from "./notes-panel";
import { type Overview, openOverview } from "./overview";
import { applyFit } from "./stage";
import { type Theme, toggleTheme } from "./theme";
import { type Slide, type SlideDef, stepCountOf } from "./types";

export interface DeckOptions {
  /** Link to the notes window. Null disables the notes window. */
  channel?: Channel | null;
  /** Opens the notes window. Must run inside the key handler, so the browser allows it. */
  openNotes?: () => Window | null;
}

/** Words of the deck itself. Kept here because they belong to the deck, not to a slide. */
const WORDS = {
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
  private readonly panel: NotesPanel;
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
  private overview: Overview | null = null;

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
    this.panel = createNotesPanel(
      this.root,
      this.defs,
      this.flat,
      this.counts,
      () => this.onResize(),
    );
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
    const notes = this.panel.layout();
    applyFit(this.stage, {
      width: window.innerWidth,
      height: window.innerHeight - notes,
    });
    this.panel.recenter();
    this.overview?.scaleThumbs();
  };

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
    switch (notesStep(this.notesMode, this.notesBlocked)) {
      case "read":
        this.setNotesMode("read");
        break;
      case "popup": {
        const w = this.openNotes();
        if (w) {
          this.notesWindow = w;
          this.setNotesMode("window");
        } else {
          this.notesBlocked = true;
          this.setNotesMode("below");
        }
        break;
      }
      case "off":
        this.notesWindow?.close();
        this.notesWindow = null;
        this.setNotesMode("off");
        break;
    }
  }

  private setNotesMode(mode: NotesMode): void {
    if (mode !== "below") this.notesBlocked = false;
    this.notesMode = mode;
    this.live.textContent =
      this.notesBlocked && mode === "below" ? BLOCKED_TEXT : WORDS.mode[mode];
    this.renderNotes();
    this.onResize();
  }

  /** `off` and `window`: no note text in the audience DOM at all. */
  private renderNotes(): void {
    const kind =
      this.notesMode === "read"
        ? "read"
        : this.notesMode === "below"
          ? "stream"
          : null;
    this.panel.show(kind, this.pos, this.notesBlocked);
  }

  private openOverview(): void {
    this.overview = openOverview(this.root, this.stage, this.defs, (i) => {
      this.closeOverview();
      this.show(jump(i, this.counts), "auto");
    });
  }

  private closeOverview(): void {
    this.overview?.close();
    this.overview = null;
  }
}
