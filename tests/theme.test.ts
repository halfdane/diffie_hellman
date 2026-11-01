// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from "vitest";
import type { DeckMessage } from "../src/deck/channel";
import { de } from "../src/deck/de";
import { Deck } from "../src/deck/deck";
import { mountNotesView } from "../src/deck/notes-view";
import {
  currentTheme,
  onThemeChange,
  systemTheme,
  THEME_EVENT,
} from "../src/deck/theme";
import { slides } from "../src/slides";
import { channelPair } from "./helpers/channel";

const press = (key: string) =>
  document.dispatchEvent(new KeyboardEvent("keydown", { key }));
let deck: Deck | null = null;

afterEach(() => {
  deck?.stop();
  deck = null;
  delete document.documentElement.dataset.theme;
});

function start(channel: ReturnType<typeof channelPair>[0] | null = null) {
  history.replaceState(null, "", "/#1.0");
  document.body.innerHTML = '<div id="app"></div>';
  deck = new Deck(document.getElementById("app") as HTMLElement, slides, de, {
    channel,
    openNotes: () => null,
  });
  deck.start();
}

describe("theme", () => {
  it("follows the system until t is pressed", () => {
    start();
    expect(document.documentElement.dataset.theme).toBeUndefined();
    expect(currentTheme()).toBe(systemTheme());
  });

  it("t switches to the other theme and back", () => {
    start();
    const system = systemTheme();
    press("t");
    expect(document.documentElement.dataset.theme).toBe(
      system === "dark" ? "light" : "dark",
    );
    press("t");
    expect(document.documentElement.dataset.theme).toBe(system);
  });

  it("announces the theme to screen readers", () => {
    start();
    const live = document.querySelector('[aria-live="polite"]');
    const before = live?.textContent;
    press("t");
    expect(live?.textContent).toBeTruthy();
    expect(live?.textContent).not.toBe(before);
  });

  it("tells listeners (for example canvas slides) when it changes", () => {
    start();
    let calls = 0;
    const stop = onThemeChange(() => calls++);
    press("t");
    window.dispatchEvent(new CustomEvent(THEME_EVENT));
    stop();
    press("t");
    expect(calls).toBe(2);
  });

  it("repaints every slide on a theme change without throwing", () => {
    for (const def of slides) {
      const host = document.createElement("div");
      document.body.append(host);
      const slide = def.create(host);
      slide.render(def.stepIds.length - 1);
      expect(() =>
        window.dispatchEvent(new CustomEvent(THEME_EVENT)),
      ).not.toThrow();
      slide.dispose();
      host.remove();
    }
  });
});

describe("theme and the notes window", () => {
  it("sends the theme to the notes window, also when it opens later", () => {
    const [a, b] = channelPair();
    const seen: DeckMessage[] = [];
    b.listen((m) => seen.push(m));
    start(a);
    press("t");
    expect(seen.some((m) => m.type === "theme")).toBe(true);
    seen.length = 0;
    b.post({ type: "hello" });
    expect(seen.find((m) => m.type === "theme")).toEqual({
      type: "theme",
      theme: currentTheme(),
    });
  });

  it("the notes window applies a theme it receives", () => {
    const [a, b] = channelPair();
    const root = document.createElement("div");
    document.body.append(root);
    const unmount = mountNotesView(root, slides, b, de, () => 0, root);
    a.post({ type: "theme", theme: "dark" });
    expect(document.documentElement.dataset.theme).toBe("dark");
    a.post({ type: "theme", theme: "light" });
    expect(document.documentElement.dataset.theme).toBe("light");
    unmount();
  });
});
