import { existsSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { buildSlides, SLIDE_ORDER, slides } from "../src/slides";

describe("slide registry", () => {
  it("lists every slide folder exactly once", () => {
    const folders = readdirSync("src/slides", { withFileTypes: true })
      .filter(
        (d) => d.isDirectory() && existsSync(`src/slides/${d.name}/slide.ts`),
      )
      .map((d) => d.name)
      .sort();
    expect([...SLIDE_ORDER].sort()).toEqual(folders);
    expect(new Set(SLIDE_ORDER).size).toBe(SLIDE_ORDER.length);
  });

  it("builds the slides in the listed order, with the folder name as id", () => {
    expect(slides.map((s) => s.id)).toEqual([...SLIDE_ORDER]);
  });

  it("builds the same deck again for another shop", () => {
    expect(
      buildSlides({ lang: "de", shop: "x", style: "kurzgesagt" }).map(
        (s) => s.id,
      ),
    ).toEqual([...SLIDE_ORDER]);
  });
});
