// @vitest-environment happy-dom
import { de } from "../../src/deck/de";
import { Deck } from "../../src/deck/deck";
import { slides } from "../../src/slides";

export function press(key: string) {
  document.dispatchEvent(new KeyboardEvent("keydown", { key }));
}

export const idx = (id: string): number => slides.findIndex((d) => d.id === id);
export const lastIndex = slides.length - 1;

let live: Deck | null = null;

/** Mounts a deck and stops the previous one, so no old deck keeps listening to keys. */
export function mountDeck(defs = slides): HTMLElement {
  live?.stop();
  document.body.innerHTML = '<div id="app"></div>';
  const r = document.getElementById("app") as HTMLElement;
  // No notes window in these tests: the popup counts as blocked. See tests/notes.test.ts.
  live = new Deck(r, defs, de, { channel: null, openNotes: () => null });
  live.start();
  return r;
}

/** Element ids differ between slide instances (they must be unique in the document). */
export const sameIds = (html: string) =>
  html.replace(/\b(id|for|aria-describedby)="[^"]*"/g, '$1="*"');

/** Renders a slide at a step into a fresh host and returns the host. */
export function mountSlide(id: string, step: number): HTMLElement {
  const def = slides[idx(id)];
  if (!def) throw new Error(`no slide ${id}`);
  const host = document.createElement("div");
  def.create(host).render(step);
  return host;
}
