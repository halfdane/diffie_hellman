import { mountCalc } from "../../calc/form";
import { calcText } from "../../calc/texts";
import { parseOptions } from "../../deck/options";
import type { SlideModule } from "../define";
import { el } from "../dom";
import "./slide.css";

export const stepIds = ["main"] as const;
export type StepId = (typeof stepIds)[number];
export type Slot = "partnerA" | "partnerB";

/** Counts slide instances, so the form ids stay unique (the overview also draws this slide). */
let instances = 0;

/**
 * Slide `selfdo`: hands-on key exchange. Two live key exchange forms side by side, the same code
 * as the calculator page (`src/calc/form.ts`), so the slide and the page never differ.
 */
export const selfdoSlide: SlideModule<StepId, Slot> = {
  id: "selfdo",
  stepIds,
  create(host, text) {
    const show = text.steps.main.show ?? {};
    const words = calcText(parseOptions(location.search).lang);
    const n = ++instances;
    const disposers: (() => void)[] = [];

    const forms = el("div", "selfdo-forms");
    for (const [side, name] of [
      ["a", show.partnerA ?? ""],
      ["b", show.partnerB ?? ""],
    ] as const) {
      const partner = el("div", `selfdo-partner selfdo-partner--${side}`);
      partner.setAttribute("role", "group");
      partner.setAttribute("aria-label", name);
      disposers.push(
        mountCalc(partner, words, `selfdo-${n}-${side}`, { embed: true }),
      );
      forms.append(partner);
    }

    return {
      render() {
        if (host.firstChild === null) host.append(forms);
      },
      dispose() {
        for (const d of disposers) d();
        host.replaceChildren();
      },
    };
  },
};
