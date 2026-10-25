import katex from "katex";
import type { SlideModule } from "../define";

export const stepIds = [
  "intro",
  "mod-4-3",
  "mod-5-3",
  "mod-6-3",
  "mod-7-3",
  "mod-8-3",
] as const;
export type StepId = (typeof stepIds)[number];
export type Slot = "heading" | "subheading" | "line";

/** Steps after `intro` that each reveal one `mod` line. */
const lineSteps: readonly StepId[] = stepIds.slice(1);

/** Slide 6: headings, then one `mod` line per step. */
export const moduloSlide: SlideModule<StepId, Slot> = {
  id: "modulo",
  stepIds,
  create(host, text) {
    return {
      render(step) {
        const intro = text.steps.intro.show ?? {};
        const h2 = document.createElement("h2");
        h2.textContent = intro.heading ?? text.title;
        const h3 = document.createElement("h3");
        h3.textContent = intro.subheading ?? "";

        const visible = stepIds
          .slice(1, step + 1)
          .filter((id) => lineSteps.includes(id));
        const lines = visible.map((id) => {
          const div = document.createElement("div");
          div.className = "math-line";
          div.innerHTML = katex.renderToString(
            text.steps[id].show?.line ?? "",
            {
              displayMode: true,
              throwOnError: false,
            },
          );
          return div;
        });

        host.replaceChildren(h2, h3, ...lines);
      },
      dispose() {
        host.replaceChildren();
      },
    };
  },
};
