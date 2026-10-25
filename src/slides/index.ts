import { modulo } from "../content/de/modulo";
import { title } from "../content/de/title";
import type { SlideDef } from "../deck/types";
import { createModulo } from "./modulo";
import { createTitle } from "./title";

/**
 * The fixed slide order. Only slides 1 and 6 exist so far.
 * The other 18 follow, one slide spec at a time.
 */
export const slides: SlideDef[] = [
  { id: "title", content: title, create: createTitle },
  { id: "modulo", content: modulo, create: createModulo },
];
