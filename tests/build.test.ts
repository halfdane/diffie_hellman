import { describe, expect, it } from "vitest";
import { pages } from "../vite.config";

describe("build", () => {
  it("builds the calculator as calc.html next to index.html (URL and QR code depend on it)", () => {
    expect(pages.index.endsWith("/index.html")).toBe(true);
    expect(pages.calc.endsWith("/calc.html")).toBe(true);
    expect(pages.calc.replace(/calc\.html$/, "")).toBe(
      pages.index.replace(/index\.html$/, ""),
    );
  });
});
