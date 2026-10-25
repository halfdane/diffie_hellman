import type { SlideFactory } from "../deck/types";

/** Slide 1: title only. */
export const createTitle: SlideFactory = (host, content) => {
  return {
    render() {
      const h1 = document.createElement("h1");
      h1.textContent = content.steps[0]?.show?.heading ?? content.title;
      host.replaceChildren(h1);
    },
    dispose() {
      host.replaceChildren();
    },
  };
};
