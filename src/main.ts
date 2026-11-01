import "@fontsource-variable/atkinson-hyperlegible-next";
import "@fontsource-variable/atkinson-hyperlegible-next/wght-italic.css";
import "./theme/base.css";
import { broadcastChannel } from "./deck/channel";
import { Deck } from "./deck/deck";
import { mountNotesView } from "./deck/notes-view";
import { parseOptions } from "./deck/options";
import { deckText } from "./deck/texts";
import { buildSlides } from "./slides";

// ?lang= and ?shop= apply to the deck and to the notes window (it opens with the same URL).
const options = parseOptions(location.search);
document.documentElement.lang = options.lang;
const slides = buildSlides(options);
const words = deckText(options.lang);

const root = document.getElementById("app");
const view = new URLSearchParams(location.search).get("view");

if (root && view === "notes") {
  document.body.classList.add("deck-notes-page");
  const channel = broadcastChannel();
  if (channel) mountNotesView(root, slides, channel, words);
  else root.textContent = words.noBroadcast;
} else if (root) {
  new Deck(root, slides, words).start();
}
