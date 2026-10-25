import "katex/dist/katex.min.css";
import "./theme/base.css";
import { Deck } from "./deck/deck";
import { slides } from "./slides";

const root = document.getElementById("app");
if (root) new Deck(root, slides).start();
