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

  it("builds the Bob form as bob.html next to index.html (the `pq-selfdo` slide names its address)", () => {
    expect(pages.bob.endsWith("/bob.html")).toBe(true);
    expect(pages.bob.replace(/bob\.html$/, "")).toBe(
      pages.index.replace(/index\.html$/, ""),
    );
  });
});
