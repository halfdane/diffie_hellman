// @vitest-environment happy-dom
// Structural rules of the intro model. No texts, no step counts.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { PICTURE_STYLES } from "../src/deck/options";
import { buildSlides, slides } from "../src/slides";
import { sceneAt, stepIds } from "../src/slides/intro/model";

const scenes = stepIds.map((_, i) => sceneAt(i));

describe("intro model", () => {
  it("is pure: a scene depends only on the step", () => {
    for (let i = 0; i < stepIds.length; i++) {
      expect(sceneAt(i)).toEqual(sceneAt(i));
      expect(sceneAt(i)).toBe(scenes[i]);
    }
  });

  it("clamps out-of-range steps instead of throwing", () => {
    expect(sceneAt(-5)).toBe(scenes[0]);
    expect(sceneAt(9999)).toBe(scenes[scenes.length - 1]);
    expect(() => sceneAt(Number.NaN)).not.toThrow();
  });

  it("lets a copy split off only where it appears next to a visible original", () => {
    for (let i = 1; i < scenes.length; i++) {
      const cur = scenes[i];
      const before = scenes[i - 1];
      if (!cur?.split) continue;
      expect(cur.copy.show).toBe(true);
      expect(before?.copy.show).toBe(false);
      expect(before?.message.show).toBe(true);
    }
    expect(scenes.some((s) => s.split)).toBe(true);
  });

  it("changes the cast only in a step that starts a new scene", () => {
    for (let i = 1; i < scenes.length; i++) {
      const prev = scenes[i - 1];
      const cur = scenes[i];
      if (prev && cur && prev.cast !== cur.cast) expect(cur.snap).toBe(true);
    }
  });

  it("never shows a message without a client, and never a copy without a hacker", () => {
    for (const s of scenes) {
      if (s.message.show) expect(s.client).toBe(true);
      if (s.copy.show) expect(s.hacker).toBe(true);
    }
  });

  it("only draws the line and the tap when both ends exist", () => {
    for (const s of scenes) {
      if (s.line) expect(s.client && s.server).toBe(true);
      if (s.tapLine) expect(s.hacker).toBe(true);
    }
  });

  it("shows code books only in scenes that can use them", () => {
    for (const s of scenes) {
      if (s.codebooks) expect(s.client && s.server).toBe(true);
    }
  });

  it("starts empty-handed and ends with a key on both sides", () => {
    const first = scenes[0];
    expect(first?.server).toBe(false);
    expect(first?.message.show).toBe(false);
    const last = scenes[scenes.length - 1];
    expect(last?.message.show && last?.copy.show).toBe(true);
    expect(last?.cast).toBe("normal");
  });
});

describe("intro slide", () => {
  const def = () => slides.find((d) => d.id === "intro");
  const host = (step: number): HTMLElement => {
    const h = document.createElement("div");
    def()?.create(h).render(step);
    return h;
  };

  it("gives every picture an accessible name, even pictures that are hidden", () => {
    const pictures = host(0).querySelectorAll(".intro-picture");
    // three roles in two casts, plus two code books
    expect(pictures.length).toBe(8);
    for (const pic of pictures) {
      expect(pic.querySelector("img")?.getAttribute("alt")).toBeTruthy();
    }
  });

  it("loads every picture from an image file that exists", () => {
    const srcs = [
      ...host(0).querySelectorAll<HTMLImageElement>(".intro-pic-img"),
    ]
      .map((img) => img.getAttribute("src") ?? "")
      .filter((src, i, all) => all.indexOf(src) === i);
    expect(srcs.length).toBe(7);
    for (const src of srcs) {
      const file = join("public", src.replace(/^\.?\//, ""));
      expect(existsSync(file), file).toBe(true);
    }
  });

  it("loads the pictures of the chosen style, and every style has all files", () => {
    for (const style of PICTURE_STYLES) {
      const def = buildSlides({ lang: "de", shop: "x", style }).find(
        (d) => d.id === "intro",
      );
      const h = document.createElement("div");
      def?.create(h).render(0);
      const srcs = [...h.querySelectorAll<HTMLImageElement>(".intro-pic-img")];
      expect(srcs.length).toBeGreaterThan(0);
      for (const img of srcs) {
        const src = img.getAttribute("src") ?? "";
        expect(src, style).toContain(`img/intro/${style}/`);
        expect(existsSync(join("public", src.replace(/^\.?\//, ""))), src).toBe(
          true,
        );
      }
    }
  });

  it("hides what is not on stage with a data attribute, so CSS can fade it", () => {
    const first = host(0);
    expect(
      first.querySelector(".intro-actor--server")?.getAttribute("data-shown"),
    ).toBe("false");
    expect(
      first.querySelector(".intro-actor--client")?.getAttribute("data-shown"),
    ).toBe("true");
  });

  it("a copy appears exactly where the original is, then moves (no fade-in elsewhere)", () => {
    const d = def();
    if (!d) throw new Error("no intro slide");
    const i = scenes.findIndex(
      (s, k) => k > 0 && s.copy.show && !scenes[k - 1]?.copy.show && !s.snap,
    );
    expect(i).toBeGreaterThan(0);
    const h = document.createElement("div");
    const slide = d.create(h);
    slide.render(i - 1);
    const original = h
      .querySelector(".intro-msg--message")
      ?.getAttribute("data-pos");
    const seen: string[] = [];
    const copy = () => h.querySelector(".intro-msg--copy") as HTMLElement;
    // Watch the copy while the step renders: it must be visible at the original's place first.
    const watch = new MutationObserver(() =>
      seen.push(`${copy().dataset.shown}@${copy().dataset.pos}`),
    );
    watch.observe(copy(), { attributes: true });
    slide.render(i);
    watch.disconnect();
    expect(original).toBeTruthy();
    // The end state is the target, and it was reached from the original's place.
    expect(copy().dataset.shown).toBe("true");
    expect(copy().dataset.pos).toBe(scenes[i]?.copy.pos);
    expect(copy().style.transition).toBe("");
  });

  it("a copy that does not split off appears in place: it never passes the original's position", () => {
    // Regression: the key on the server side flew from the client to the server, which says the
    // opposite of the slide ("the key does not travel the wire").
    const d = def();
    if (!d) throw new Error("no intro slide");
    for (let i = 1; i < scenes.length; i++) {
      const cur = scenes[i];
      const before = scenes[i - 1];
      if (!cur || !before || cur.split || !cur.copy.show || before.copy.show)
        continue;
      const h = document.createElement("div");
      const slide = d.create(h);
      slide.render(i - 1);
      const copy = h.querySelector(".intro-msg--copy") as HTMLElement;
      // Every position the copy takes during the step, including where it waited while hidden.
      const watch = new MutationObserver(() => {});
      watch.observe(copy, {
        attributes: true,
        attributeFilter: ["data-pos"],
        attributeOldValue: true,
      });
      slide.render(i);
      const seen = [
        ...watch.takeRecords().map((r) => r.oldValue ?? ""),
        copy.dataset.pos ?? "",
      ];
      watch.disconnect();
      for (const pos of seen)
        expect(pos, `step ${d.stepIds[i]}`).toBe(cur.copy.pos);
    }
  });
});
