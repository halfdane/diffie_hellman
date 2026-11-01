import type { Lang } from "../content/types";
import { de } from "./de";
import type { DeckText } from "./text";

const TEXTS: Record<Lang, DeckText> = { de };

/** The words of the deck shell in a language. Falls back to German. */
export function deckText(lang: Lang): DeckText {
  return TEXTS[lang] ?? de;
}
