import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { tween } from "../src/slides/anim";

describe("tween", () => {
  let frames: ((now: number) => void)[] = [];
  let now = 0;

  beforeEach(() => {
    frames = [];
    now = 0;
    vi.spyOn(performance, "now").mockImplementation(() => now);
    vi.stubGlobal("requestAnimationFrame", (fn: (t: number) => void) => {
      frames.push(fn);
      return frames.length;
    });
    vi.stubGlobal("cancelAnimationFrame", (id: number) => {
      frames[id - 1] = () => {};
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  const runNext = (at: number): void => {
    now = at;
    frames.at(-1)?.(at);
  };

  it("starts with 0 at once and ends with exactly 1", () => {
    const seen: number[] = [];
    tween(1000, (t) => seen.push(t));
    expect(seen).toEqual([0]);
    runNext(500);
    runNext(1000);
    expect(seen).toEqual([0, 0.5, 1]);
  });

  it("asks for no further frame after the last one", () => {
    tween(100, () => {});
    runNext(100);
    expect(frames).toHaveLength(1);
  });

  it("stops when asked", () => {
    const seen: number[] = [];
    const stop = tween(1000, (t) => seen.push(t));
    stop();
    runNext(500);
    expect(seen).toEqual([0]);
  });
});
