import type { SlideModule } from "../define";
import { asset, el } from "../dom";

export const stepIds = ["main"] as const;
export type StepId = (typeof stepIds)[number];
export type Slot = "heading" | "url" | "shortUrl" | "qrAlt";

/** Slide 14: where to find the calculator. */
export const calculatorSlide: SlideModule<StepId, Slot> = {
  id: "calculator",
  stepIds,
  create(host, text) {
    return {
      render() {
        const show = text.steps.main.show ?? {};
        const img = el("img", "calculator-qr");
        img.src = asset("img/qrcode.png");
        img.alt = show.qrAlt ?? "";
        host.replaceChildren(
          el("h2", "", show.heading ?? text.title),
          el("p", "calculator-link", show.url ?? ""),
          el("p", "calculator-link", show.shortUrl ?? ""),
          img,
        );
      },
      dispose() {
        host.replaceChildren();
      },
    };
  },
};
