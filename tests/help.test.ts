// @vitest-environment happy-dom
// The help: button, dialog, key and the lists it is built from.
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { Deck } from "../src/deck/deck";
import {
  ACTION_TEXT,
  FEATURE_TEXT,
  KEY_LABELS,
  PARAM_TEXT,
} from "../src/deck/help";
import { ACTIONS, FORWARDED, keysFor } from "../src/deck/keys";
import { mountNotesView } from "../src/deck/notes-view";
import { URL_PARAMS } from "../src/deck/options";
import { slides } from "../src/slides";
import { channelPair } from "./helpers/channel";

const keyOn = (target: EventTarget, key: string) =>
  target.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));

let root: HTMLElement;
let deck: Deck;

beforeEach(() => {
  history.replaceState(null, "", "/#1.0");
  document.body.innerHTML = '<div id="app"></div>';
  root = document.getElementById("app") as HTMLElement;
  deck = new Deck(root, slides, { channel: null, openNotes: () => null });
  deck.start();
});

afterEach(() => deck.stop());

const panel = () => root.querySelector(".deck-help") as HTMLElement;
const button = () => root.querySelector(".deck-help-button") as HTMLElement;

describe("help in the deck", () => {
  it("has a button and a closed dialog at the start", () => {
    expect(button().getAttribute("aria-label")).toBeTruthy();
    expect(button().getAttribute("aria-expanded")).toBe("false");
    expect(button().getAttribute("aria-controls")).toBe(panel().id);
    expect(panel().hidden).toBe(true);
    expect(panel().getAttribute("role")).toBe("dialog");
  });

  it("opens and closes with ? and with the button", () => {
    keyOn(document, "?");
    expect(panel().hidden).toBe(false);
    expect(button().getAttribute("aria-expanded")).toBe("true");
    keyOn(document, "?");
    expect(panel().hidden).toBe(true);
    button().click();
    expect(panel().hidden).toBe(false);
    (root.querySelector(".deck-help-close") as HTMLElement).click();
    expect(panel().hidden).toBe(true);
  });

  it("closes with Escape, before the overview", () => {
    keyOn(document, "m");
    keyOn(document, "?");
    expect(panel().hidden).toBe(false);
    keyOn(document, "Escape");
    expect(panel().hidden).toBe(true);
    expect(root.querySelector(".deck-overview")).not.toBeNull();
    keyOn(document, "Escape");
    expect(root.querySelector(".deck-overview")).toBeNull();
  });

  it("closes with a click beside the card", () => {
    keyOn(document, "?");
    panel().dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(panel().hidden).toBe(true);
  });

  it("does not navigate or switch notes while it is open", () => {
    keyOn(document, "?");
    keyOn(document, "ArrowRight");
    keyOn(document, "m");
    keyOn(document, "n");
    expect(location.hash).toBe("#1.0");
    expect(root.querySelector(".deck-overview")).toBeNull();
    expect(root.querySelector("[data-notes]")?.getAttribute("data-kind")).toBe(
      "read",
    );
  });
});

describe("what the help lists", () => {
  it("gives every key of the key map a label", () => {
    for (const action of ACTIONS)
      for (const key of keysFor(action))
        expect(KEY_LABELS[key], `label of ${key}`).toBeTruthy();
  });

  it("describes every action and lists its keys", () => {
    keyOn(document, "?");
    const text = panel().textContent ?? "";
    for (const action of ACTIONS) {
      expect(keysFor(action).length, action).toBeGreaterThan(0);
      expect(text).toContain(ACTION_TEXT[action]);
      for (const key of keysFor(action))
        expect(text).toContain(KEY_LABELS[key] ?? "@@@");
    }
  });

  it("describes every URL parameter with an example that uses it", () => {
    keyOn(document, "?");
    const text = panel().textContent ?? "";
    for (const name of URL_PARAMS) {
      expect(PARAM_TEXT[name].example).toContain(`?${name}=`);
      expect(text).toContain(PARAM_TEXT[name].example);
    }
  });

  it("lists the features", () => {
    keyOn(document, "?");
    for (const f of FEATURE_TEXT) expect(panel().textContent).toContain(f);
  });

  it("keeps the help out of the keys the notes window passes on", () => {
    expect(FORWARDED).not.toContain("help");
  });
});

describe("help in the notes window", () => {
  let notesRoot: HTMLElement;
  let dispose: () => void;

  beforeEach(() => {
    const [a, b] = channelPair();
    deck.stop();
    document.body.innerHTML = '<div id="app"></div><div id="notes"></div>';
    root = document.getElementById("app") as HTMLElement;
    notesRoot = document.getElementById("notes") as HTMLElement;
    deck = new Deck(root, slides, { channel: a, openNotes: () => null });
    deck.start();
    dispose = mountNotesView(notesRoot, slides, b, () => 0, notesRoot);
  });

  afterEach(() => dispose());

  it("opens in the notes window only, and not in the audience window", () => {
    keyOn(notesRoot, "?");
    const own = notesRoot.querySelector(".deck-help") as HTMLElement;
    expect(own.hidden).toBe(false);
    expect((root.querySelector(".deck-help") as HTMLElement).hidden).toBe(true);
  });

  it("keeps the other keys for itself while it is open, and closes with Escape", () => {
    keyOn(notesRoot, "?");
    keyOn(notesRoot, "ArrowRight");
    expect(location.hash).toBe("#1.0");
    keyOn(notesRoot, "Escape");
    expect((notesRoot.querySelector(".deck-help") as HTMLElement).hidden).toBe(
      true,
    );
    keyOn(notesRoot, "ArrowRight");
    expect(location.hash).not.toBe("#1.0");
  });
});
