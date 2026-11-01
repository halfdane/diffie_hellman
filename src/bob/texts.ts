import type { Lang } from "../content/types";
import { de } from "./de";
import type { BobText } from "./text";

const TEXTS: Record<Lang, BobText> = { de };

/** The Bob form words of a language. */
export function bobText(lang: Lang): BobText {
  return TEXTS[lang] ?? de;
}
