import type { Lang } from "../content/types";
import type { SlideDef } from "../deck/types";
import { resolve } from "./define";
import { de as moduloDe } from "./modulo/de";
import { moduloSlide } from "./modulo/slide";
import { de as titleDe } from "./title/de";
import { titleSlide } from "./title/slide";

/**
 * The fixed slide order, written by hand. Only slides 1 and 6 exist so far.
 * The other 18 follow, one slide spec at a time.
 */
export function buildSlides(lang: Lang = "de"): SlideDef[] {
  return [
    resolve(titleSlide, { de: titleDe }, lang),
    resolve(moduloSlide, { de: moduloDe }, lang),
  ];
}

export const slides: SlideDef[] = buildSlides();
