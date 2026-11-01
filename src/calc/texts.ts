import type { Lang } from "../content/types";
import { de } from "./de";
import type { CalcText } from "./text";

const TEXTS: Record<Lang, CalcText> = { de };

/** The calculator words of a language. Shared by the calculator page and the `selfdo` slide. */
export function calcText(lang: Lang): CalcText {
  return TEXTS[lang] ?? de;
}
