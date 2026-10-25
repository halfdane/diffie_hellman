import type { SlideModule } from "./define";
import { el } from "./dom";
import "./blocks.css";

export type HeadingStepId = "main";
export type HeadingSlot = "heading";

/**
 * A slide with one big heading and one state (title, section and closing slides).
 * Centred. `display` sets the heading in the display size, like the big formula (title slide).
 */
export function headingSlide(
  id: string,
  options: { display?: boolean } = {},
): SlideModule<HeadingStepId, HeadingSlot> {
  return {
    id,
    stepIds: ["main"],
    create(host, text) {
      return {
        render() {
          const heading = text.steps.main.show?.heading ?? text.title;
          host.replaceChildren(
            el(
              "h1",
              options.display ? "heading-display" : "heading-section",
              heading,
            ),
          );
        },
        dispose() {
          host.replaceChildren();
        },
      };
    },
  };
}
