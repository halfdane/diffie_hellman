import type { SlideModule } from "../define";

export const stepIds = ["title"] as const;
export type StepId = (typeof stepIds)[number];
export type Slot = "heading";

/** Slide 1: title only. */
export const titleSlide: SlideModule<StepId, Slot> = {
  id: "title",
  stepIds,
  create(host, text) {
    return {
      render() {
        const h1 = document.createElement("h1");
        h1.textContent = text.steps.title.show?.heading ?? text.title;
        host.replaceChildren(h1);
      },
      dispose() {
        host.replaceChildren();
      },
    };
  },
};
