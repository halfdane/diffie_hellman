/**
 * Renders note text, like Markdown paragraphs:
 * - a blank line starts a new paragraph;
 * - a single line break is a space, so texts can be wrapped freely in the editor (also in
 *   indented template literals);
 * - a line that ends in two spaces or a backslash keeps a hard line break.
 * Text only, never markup. One renderer for speaker notes and, later, the self-learner view.
 */
export function renderText(
  text: string,
  className?: string,
): HTMLParagraphElement[] {
  return text
    .split(/\n[ \t]*\n/)
    .map((block) => block.trim())
    .filter((block) => block !== "")
    .map((block) => {
      const p = document.createElement("p");
      if (className) p.className = className;
      // Hard breaks first, then every remaining line break and its indentation become one space.
      block.split(/(?: {2,}|\\)[ \t]*\n[ \t]*/).forEach((line, i) => {
        if (i > 0) p.append(document.createElement("br"));
        p.append(document.createTextNode(line.replace(/[ \t]*\n[ \t]*/g, " ")));
      });
      return p;
    });
}
