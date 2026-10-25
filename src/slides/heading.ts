import type { SlideModule } from "./define";
import { el } from "./dom";

export type HeadingStepId = "main";
export type HeadingSlot = "heading";

/** A slide with one big heading and one state (title, section and closing slides). */
export function headingSlide(
  id: string,
): SlideModule<HeadingStepId, HeadingSlot> {
  return {
    id,
    stepIds: ["main"],
    create(host, text) {
      return {
        render() {
          host.replaceChildren(
            el("h1", "", text.steps.main.show?.heading ?? text.title),
          );
        },
        dispose() {
          host.replaceChildren();
        },
      };
    },
  };
}
