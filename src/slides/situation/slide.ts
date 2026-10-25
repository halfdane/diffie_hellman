import type { SlideModule } from "../define";
import { el } from "../dom";
import "./slide.css";

export const stepIds = [
  "intro",
  "plaintext",
  "screenshot",
  "same-key",
  "other-ways",
  "scope",
] as const;
export type StepId = (typeof stepIds)[number];
export type Slot =
  | "heading"
  | "key"
  | "plaintext"
  | "screenshotAlt"
  | "sameKey"
  | "otherWays"
  | "scope";

/** Slide 3: starting situation. Bullets appear one by one, the screenshot after the first. */
export const situationSlide: SlideModule<StepId, Slot> = {
  id: "situation",
  stepIds,
  create(host, text) {
    const show = (id: StepId) => text.steps[id].show ?? {};
    return {
      render(step) {
        const nodes: HTMLElement[] = [
          el("h2", "", show("intro").heading ?? text.title),
        ];
        const list = el("ul");

        const first = el("li", "", show("intro").key ?? "");
        if (step >= 1) {
          first.append(
            " ",
            el(
              "span",
              "situation-plaintext",
              show("plaintext").plaintext ?? "",
            ),
          );
        }
        list.append(first);

        if (step >= 2) {
          const figure = el("li", "situation-screenshot");
          // Until the new screenshot exists, a visible box shows what will be there.
          const alt = show("screenshot").screenshotAlt ?? "";
          const placeholder = el("div", "situation-placeholder", alt);
          placeholder.setAttribute("role", "img");
          placeholder.setAttribute("aria-label", alt);
          figure.append(placeholder);
          list.append(figure);
        }
        if (step >= 3)
          list.append(el("li", "", show("same-key").sameKey ?? ""));
        if (step >= 4)
          list.append(el("li", "", show("other-ways").otherWays ?? ""));
        if (step >= 5) list.append(el("li", "", show("scope").scope ?? ""));

        nodes.push(list);
        host.replaceChildren(...nodes);
      },
      dispose() {
        host.replaceChildren();
      },
    };
  },
};
