// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";
import { renderText } from "../src/content/render";

describe("renderText", () => {
  it("makes one paragraph per blank-line separated block", () => {
    const ps = renderText("eins\n\nzwei\n\n\ndrei", "x");
    expect(ps.map((p) => p.textContent)).toEqual(["eins", "zwei", "drei"]);
    for (const p of ps) expect(p.className).toBe("x");
  });

  it("keeps a single line break inside a paragraph", () => {
    const [p] = renderText("Zeile 1\nZeile 2");
    expect(p?.querySelectorAll("br").length).toBe(1);
    expect(p?.textContent).toBe("Zeile 1Zeile 2");
  });

  it("renders text, never markup", () => {
    const [p] = renderText("<b>fett</b> & <script>x</script>");
    expect(p?.querySelector("b, script")).toBeNull();
    expect(p?.textContent).toBe("<b>fett</b> & <script>x</script>");
  });

  it("gives nothing for empty or blank text", () => {
    expect(renderText("")).toEqual([]);
    expect(renderText("  \n\n ")).toEqual([]);
  });
});
