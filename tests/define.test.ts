import { describe, expect, it } from "vitest";
import { resolve } from "../src/slides/define";

describe("resolve", () => {
  const mod = {
    id: "x",
    stepIds: ["a"] as const,
    create: () => ({ render() {}, dispose() {} }),
  };

  it("fills placeholders in every string of the text, also in fields it does not know", () => {
    const texts = {
      de: {
        title: "Titel {shop}",
        steps: {
          a: {
            speak: "{shop}",
            read: "r {shop}",
            show: { k: "s {shop}" },
            extra: ["e {shop}"],
          },
        },
      },
    };
    const def = resolve(mod, texts as never, "de", { shop: "Laden" });
    expect(JSON.stringify(def.title)).toBe('"Titel Laden"');
    expect(JSON.stringify(def.steps)).not.toContain("{shop}");
    expect(JSON.stringify(def.steps)).toContain("e Laden");
  });

  it("leaves unknown placeholders as they are", () => {
    const texts = { de: { title: "{nope}", steps: { a: { speak: "x" } } } };
    expect(resolve(mod, texts, "de").title).toBe("{nope}");
  });
});
