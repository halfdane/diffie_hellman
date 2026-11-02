// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";
import { stepCountOf } from "../src/deck/types";
import { buildSlides } from "../src/slides";

const render = (
  slides: ReturnType<typeof buildSlides>,
  id: string,
  step: number,
) => {
  const def = slides.find((d) => d.id === id);
  if (!def) throw new Error(`no slide ${id}`);
  const host = document.createElement("div");
  def.create(host).render(step);
  return host;
};

describe("deck options", () => {
  it("puts the shop name on the sign, in its accessible name and in the slide texts", () => {
    const slides = buildSlides({
      lang: "de",
      shop: "Testladen",
      style: "kurzgesagt",
    });
    const intro = render(slides, "intro", 1);
    expect(
      intro.querySelector(".intro-pic--shop .intro-pic-sign")?.textContent,
    ).toBe("Testladen");
    expect(
      intro.querySelector(".intro-pic--shop img")?.getAttribute("alt"),
    ).toContain("Testladen");
    const situation = slides.find((d) => d.id === "situation");
    const last = render(
      slides,
      "situation",
      (situation?.stepIds.length ?? 1) - 1,
    );
    expect(last.textContent).toContain("Testladen");
  });

  it("leaves no raw placeholder in any text or on any slide", () => {
    const slides = buildSlides({
      lang: "de",
      shop: "Testladen",
      style: "kurzgesagt",
    });
    expect(JSON.stringify(slides.map((d) => [d.title, d.steps]))).not.toMatch(
      /\{shop\}/,
    );
    for (const def of slides) {
      for (let s = 0; s < stepCountOf(def); s++) {
        expect(render(slides, def.id, s).innerHTML).not.toContain("{shop}");
      }
    }
  });

  it("uses the default shop without options", () => {
    const slides = buildSlides();
    expect(
      render(slides, "intro", 1).querySelector(
        ".intro-pic--shop .intro-pic-sign",
      )?.textContent,
    ).toBe("ebay");
  });
});
