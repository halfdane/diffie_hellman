import type { Lang, SlideText } from "../content/types";
import type { Slide, SlideDef } from "../deck/types";

export interface SlideModule<Id extends string, Slot extends string> {
  id: string;
  stepIds: readonly Id[];
  create(host: HTMLElement, text: SlideText<Id, Slot>): Slide;
}

export type Texts<Id extends string, Slot extends string> = {
  de: SlideText<Id, Slot>;
} & Partial<Record<Exclude<Lang, "de">, SlideText<Id, Slot>>>;

/** Binds a slide module to the text of one language. Falls back to German. */
export function resolve<Id extends string, Slot extends string>(
  mod: SlideModule<Id, Slot>,
  texts: Texts<Id, Slot>,
  lang: Lang,
): SlideDef {
  const text = texts[lang] ?? texts.de;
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
