import "@fontsource-variable/atkinson-hyperlegible-next";
import "@fontsource-variable/atkinson-hyperlegible-next/wght-italic.css";
import "katex/dist/katex.min.css";
import "./theme/base.css";
import { broadcastChannel } from "./deck/channel";
import { Deck } from "./deck/deck";
import { mountNotesView } from "./deck/notes-view";
import { buildSlides } from "./slides";

const root = document.getElementById("app");
const view = new URLSearchParams(location.search).get("view");

if (root && view === "notes") {
  document.body.classList.add("deck-notes-page");
  const channel = broadcastChannel();
  if (channel) mountNotesView(root, buildSlides(), channel);
  else
    root.textContent =
      "Dieser Browser kann kein Notizfenster öffnen (BroadcastChannel fehlt).";
} else if (root) {
  new Deck(root, buildSlides()).start();
}
