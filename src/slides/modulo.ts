import katex from "katex";
import type { SlideFactory } from "../deck/types";

/** Slide 6: headings, then one `mod` line per step. */
export const createModulo: SlideFactory = (host, content) => {
  return {
    render(step) {
      const first = content.steps[0]?.show ?? {};
      const h2 = document.createElement("h2");
      h2.textContent = first.heading ?? content.title;
      const h3 = document.createElement("h3");
      h3.textContent = first.subheading ?? "";

      const lines = content.steps
        .slice(1, step + 1)
        .map((s) => s.show?.line)
        .filter((l): l is string => typeof l === "string")
        .map((tex) => {
          const div = document.createElement("div");
          div.className = "math-line";
          div.innerHTML = katex.renderToString(tex, {
            displayMode: true,
            throwOnError: false,
          });
          return div;
        });

      host.replaceChildren(h2, h3, ...lines);
    },
    dispose() {
      host.replaceChildren();
    },
  };
};
