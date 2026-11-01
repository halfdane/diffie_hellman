import type { Lang, SlideText } from "../content/types";
import { fillVars, type Vars } from "../deck/options";
import type { Slide, SlideDef } from "../deck/types";

export interface SlideModule<Id extends string, Slot extends string> {
  id: string;
  stepIds: readonly Id[];
  create(host: HTMLElement, text: SlideText<Id, Slot>): Slide;
}

export type Texts<Id extends string, Slot extends string> = {
  de: SlideText<Id, Slot>;
} & Partial<Record<Exclude<Lang, "de">, SlideText<Id, Slot>>>;

/** A copy of the text tree with the placeholders filled in every string, however deep. */
function fillAll<T>(value: T, vars: Vars): T {
  if (typeof value === "string") return fillVars(value, vars) as T;
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, fillAll(v, vars)]),
    ) as T;
  }
  return value;
}

/**
 * Binds a slide module to the text of one language. Falls back to German.
 * `vars` fills placeholders such as `{shop}` in every text field.
 */
export function resolve<Id extends string, Slot extends string>(
  mod: SlideModule<Id, Slot>,
  texts: Texts<Id, Slot>,
  lang: Lang,
  vars: Vars = {},
): SlideDef {
  const text = fillAll(texts[lang] ?? texts.de, vars);
  return {
    id: mod.id,
    title: text.title,
    stepIds: mod.stepIds,
    steps: mod.stepIds.map((id) => text.steps[id]),
    create: (host) => {
      host.dataset.slide = mod.id;
      return mod.create(host, text);
    },
  };
}
