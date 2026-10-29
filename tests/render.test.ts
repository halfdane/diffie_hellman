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

  it("turns a block of dash lines into a bullet list", () => {
    const [ul] = renderText("- eins\n- zwei\n- drei", "x");
    expect(ul?.tagName).toBe("UL");
    expect(ul?.className).toBe("x");
    const items = [...(ul?.querySelectorAll("li") ?? [])];
    expect(items.map((li) => li.textContent)).toEqual(["eins", "zwei", "drei"]);
  });

  it("wraps a list item over several lines, like a paragraph", () => {
    const [ul] = renderText("- erste Zeile\n  zweite Zeile\n- zweiter Punkt");
    const [first, second] = [...(ul?.querySelectorAll("li") ?? [])];
    expect(first?.textContent).toBe("erste Zeile zweite Zeile");
    expect(second?.textContent).toBe("zweiter Punkt");
  });

  it("keeps a hard break inside a list item", () => {
    const [ul] = renderText("- erste Zeile  \n  zweite Zeile");
    const [li] = [...(ul?.querySelectorAll("li") ?? [])];
    expect(li?.querySelectorAll("br").length).toBe(1);
  });

  it("renders a list block separately from a paragraph block", () => {
    const [p, ul] = renderText("ein Absatz\n\n- eins\n- zwei");
    expect(p?.tagName).toBe("P");
    expect(ul?.tagName).toBe("UL");
  });

  it("renders **bold** and *italic* spans", () => {
    const [p] = renderText("das ist **wichtig** und das ist *betont*");
    expect(p?.querySelector("strong")?.textContent).toBe("wichtig");
    expect(p?.querySelector("em")?.textContent).toBe("betont");
    expect(p?.textContent).toBe("das ist wichtig und das ist betont");
  });

  it("leaves an unmatched * as literal text", () => {
    const [p] = renderText("17 * 60811 ist kein Stern-Markup");
    expect(p?.querySelector("em, strong")).toBeNull();
    expect(p?.textContent).toBe("17 * 60811 ist kein Stern-Markup");
  });

  it("treats ==text== as plain text", () => {
    const [p] = renderText("das ==bleibt== Text");
    expect(p?.querySelector("mark")).toBeNull();
    expect(p?.textContent).toBe("das ==bleibt== Text");
  });

  it("applies emphasis inside list items too", () => {
    const [ul] = renderText("- **wichtig**: zuerst");
    const li = ul?.querySelector("li");
    expect(li?.querySelector("strong")?.textContent).toBe("wichtig");
  });
});
