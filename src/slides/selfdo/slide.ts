import type { SlideModule } from "../define";
import { asset, el } from "../dom";
import "./slide.css";

export const stepIds = ["main"] as const;
export type StepId = (typeof stepIds)[number];
export type Slot = "heading" | "formAlt";

/** Slide 15: hands-on key exchange. Two form screenshots stand in for the live windows. */
export const selfdoSlide: SlideModule<StepId, Slot> = {
  id: "selfdo",
  stepIds,
  create(host, text) {
    return {
      render() {
        const show = text.steps.main.show ?? {};
        const forms = el("div", "selfdo-forms");
        for (const side of ["left", "right"]) {
          const img = el("img", `selfdo-form selfdo-form--${side}`);
          img.src = asset("img/DH-Form.png");
          img.alt = show.formAlt ?? "";
          forms.append(img);
        }
        host.replaceChildren(el("h2", "", show.heading ?? text.title), forms);
      },
      dispose() {
        host.replaceChildren();
      },
    };
  },
};
