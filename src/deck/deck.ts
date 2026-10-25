import { type Action, actionForKey } from "./keys";
import {
  formatHash,
  jump,
  next,
  type Position,
  parseHash,
  prev,
} from "./navigation";
import { applyFit } from "./stage";
import { type Slide, type SlideDef, stepCountOf } from "./types";

type NotesMode = "off" | "below";

/** Runtime that connects slides, navigation, hash, overview and notes. */
export class Deck {
  private readonly counts: number[];
  private pos: Position = { slide: 0, step: 0 };
  private current: Slide | null = null;
  private currentIndex = -1;

  private stage: HTMLElement;
  private slideHost: HTMLElement;
  private notes: HTMLElement | null = null;
  private notesMode: NotesMode = "off";
  private overview: HTMLElement | null = null;
  private thumbs: Slide[] = [];

  constructor(
    private readonly root: HTMLElement,
    private readonly defs: readonly SlideDef[],
  ) {
    this.counts = defs.map(stepCountOf);
    this.stage = document.createElement("div");
    this.stage.className = "deck-stage";
    this.slideHost = document.createElement("div");
    this.slideHost.className = "deck-slide";
    this.stage.append(this.slideHost);
    this.root.replaceChildren(this.stage);
  }

  start(): void {
    document.addEventListener("keydown", this.onKey);
    window.addEventListener("popstate", this.onHash);
    window.addEventListener("hashchange", this.onHash);
    window.addEventListener("resize", this.onResize);
    this.onResize();
    this.show(parseHash(location.hash, this.counts), "replace");
  }

  stop(): void {
    document.removeEventListener("keydown", this.onKey);
    window.removeEventListener("popstate", this.onHash);
    window.removeEventListener("hashchange", this.onHash);
    window.removeEventListener("resize", this.onResize);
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

  private onResize = (): void => {
    applyFit(this.stage, {
      width: window.innerWidth,
      height: window.innerHeight,
    });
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
    if (action === "overview")
      return this.overview ? this.closeOverview() : this.openOverview();
    if (action === "close") return this.closeOverview();
    if (action === "notes") return this.toggleNotes();
    if (this.overview) return; // no navigation while the overview is open

    switch (action) {
      case "next":
        return this.show(next(this.pos, this.counts), "auto");
      case "prev":
        return this.show(prev(this.pos, this.counts), "auto");
      case "first":
        return this.show(jump(0, this.counts), "auto");
      case "last":
        return this.show(jump(this.counts.length - 1, this.counts), "auto");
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

    if (history === "none") return;
    const hash = formatHash(pos);
    if (history === "replace" || !slideChanged) {
      window.history.replaceState(null, "", hash);
    } else {
      window.history.pushState(null, "", hash);
    }
  }

  private toggleNotes(): void {
    this.notesMode = this.notesMode === "off" ? "below" : "off";
    this.renderNotes();
  }

  private renderNotes(): void {
    if (this.notesMode === "off") {
      this.notes?.remove();
      this.notes = null;
      return;
    }
    if (!this.notes) {
      this.notes = document.createElement("aside");
      this.notes.dataset.notes = "";
      this.notes.setAttribute("role", "complementary");
      this.notes.setAttribute("aria-label", "Notizen");
      this.root.append(this.notes);
    }
    const step = this.defs[this.pos.slide]?.steps[this.pos.step];
    const parts: HTMLElement[] = [];
    const add = (cls: string, text: string | undefined) => {
      if (!text) return;
      const p = document.createElement("p");
      p.className = cls;
      p.textContent = text;
      parts.push(p);
    };
    add("deck-note-cue", step?.cue);
    add("deck-note-speak", step?.speak);
    add("deck-note-aside", step?.aside);
    this.notes.replaceChildren(...parts);
  }

  private openOverview(): void {
    const overlay = document.createElement("div");
    overlay.className = "deck-overview";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-label", "Übersicht");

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
      const inner = document.createElement("div");
      inner.className = "deck-thumb-inner";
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
    this.root.append(overlay);
  }

  private closeOverview(): void {
    for (const t of this.thumbs) t.dispose();
    this.thumbs = [];
    this.overview?.remove();
    this.overview = null;
  }
}
