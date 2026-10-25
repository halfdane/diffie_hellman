import type { Lang, SlideText, StepText } from "../content/types";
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

function fillStep<Slot extends string>(
  step: StepText<Slot>,
  vars: Vars,
): StepText<Slot> {
  const fill = (t: string | undefined) =>
    t === undefined ? undefined : fillVars(t, vars);
  const show = step.show
    ? (Object.fromEntries(
        Object.entries(step.show).map(([k, v]) => [
          k,
          fillVars(v as string, vars),
        ]),
      ) as Partial<Record<Slot, string>>)
    : undefined;
  return {
    ...step,
    ...(show ? { show } : {}),
    speak: fillVars(step.speak, vars),
    ...(step.read !== undefined ? { read: fill(step.read) } : {}),
    ...(step.aside !== undefined ? { aside: fill(step.aside) } : {}),
    ...(step.cue !== undefined ? { cue: fill(step.cue) } : {}),
  };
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
  const source = texts[lang] ?? texts.de;
  const steps = Object.fromEntries(
    Object.entries(source.steps).map(([id, step]) => [
      id,
      fillStep(step as StepText<Slot>, vars),
    ]),
  ) as Record<Id, StepText<Slot>>;
  const text: SlideText<Id, Slot> = {
    title: fillVars(source.title, vars),
    steps,
  };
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
