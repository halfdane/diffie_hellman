import type { SlideModule } from "../define";
import { el } from "../dom";
import "./slide.css";

export const stepIds = ["intro", "one-way", "commutative"] as const;
export type StepId = (typeof stepIds)[number];
export type Slot = "heading" | "lead" | "cite" | "oneWay" | "commutative";

/** Slide 4: the two required properties, revealed one by one. */
export const basicIdeaSlide: SlideModule<StepId, Slot> = {
  id: "basic-idea",
  stepIds,
  create(host, text) {
    const show = (id: StepId) => text.steps[id].show ?? {};
    return {
      render(step) {
        const quote = el("blockquote", "basic-idea-quote");
        quote.append(el("p", "", show("intro").lead ?? ""));
        const list = el("ol");
        if (step >= 1) list.append(el("li", "", show("one-way").oneWay ?? ""));
        if (step >= 2)
          list.append(el("li", "", show("commutative").commutative ?? ""));
        quote.append(
          list,
          el("cite", "basic-idea-cite", show("intro").cite ?? ""),
        );
        host.replaceChildren(
          el("h2", "", show("intro").heading ?? text.title),
          quote,
        );
      },
      dispose() {
        host.replaceChildren();
      },
    };
  },
};
