// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";
import { renderText } from "../src/content/render";

describe("renderText", () => {
  it("makes one paragraph per blank-line separated block", () => {
    const ps = renderText("eins\n\nzwei\n\n\ndrei", "x");
    expect(ps.map((p) => p.textContent)).toEqual(["eins", "zwei", "drei"]);
    for (const p of ps) expect(p.className).toBe("x");
  });

  it("joins single line breaks into one flowing paragraph (wrap freely in the editor)", () => {
    const [p] = renderText("Zeile 1\nZeile 2");
    expect(p?.querySelectorAll("br").length).toBe(0);
    expect(p?.textContent).toBe("Zeile 1 Zeile 2");
  });

  it("ignores the indentation of a template literal", () => {
    const text = `Ach, und hab ich erwähnt
        dass das alles auch noch
        im Modulo-Raum stattfindet?

        Genau wie vorhin.`;
    const ps = renderText(text);
    expect(ps.map((p) => p.textContent)).toEqual([
      "Ach, und hab ich erwähnt dass das alles auch noch im Modulo-Raum stattfindet?",
      "Genau wie vorhin.",
    ]);
  });

  it("keeps a hard line break where a line ends in two spaces or a backslash", () => {
    const [a] = renderText("erste Zeile  \nzweite Zeile");
    expect(a?.querySelectorAll("br").length).toBe(1);
    expect(a?.textContent).toBe("erste Zeilezweite Zeile");
    const [b] = renderText("erste Zeile\\\n   zweite Zeile");
    expect(b?.querySelectorAll("br").length).toBe(1);
    expect(b?.textContent).toBe("erste Zeilezweite Zeile");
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
