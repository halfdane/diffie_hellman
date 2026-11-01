import { describe, expect, it } from "vitest";
import { notesStep } from "../src/deck/notes-mode";

describe("notesStep (key n)", () => {
  it("goes read -> popup -> off -> read", () => {
    expect(notesStep("read", false)).toBe("popup");
    expect(notesStep("window", false)).toBe("off");
    expect(notesStep("off", false)).toBe("read");
  });

  it("tries the popup from `below` (?notes=below), unless it was blocked just now", () => {
    expect(notesStep("below", false)).toBe("popup");
    expect(notesStep("below", true)).toBe("off");
  });
});
