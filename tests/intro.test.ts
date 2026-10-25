// @vitest-environment happy-dom
// Structural rules of the intro model. No texts, no step counts.
import { afterEach, describe, expect, it } from "vitest";
import { slides } from "../src/slides";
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

  afterEach(() => history.replaceState(null, "", "/"));

  it("gives every actor picture alt text, even for pictures that are hidden", () => {
    for (const img of host(0).querySelectorAll("img")) {
      expect(img.getAttribute("alt")).toBeTruthy();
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

  it("shows the sum with or without the result, chosen by ?sum=short", () => {
    const d = def();
    const i = d?.stepIds.indexOf("sum") ?? -1;
    expect(i).toBeGreaterThan(-1);
    const withResult =
      host(i).querySelector(".intro-msg--message")?.textContent ?? "";
    history.replaceState(null, "", "/?sum=short");
    const short =
      host(i).querySelector(".intro-msg--message")?.textContent ?? "";
    expect(withResult.length).toBeGreaterThan(short.length);
    expect(withResult.startsWith(short)).toBe(true);
  });
});
