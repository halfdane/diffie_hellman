/**
 * Renders note text: a blank line starts a new paragraph, a single line break stays a line
 * break. Text only, never markup. One renderer for speaker notes and, later, the self-learner
 * view, so a light markup can be added here for both.
 */
export function renderText(
  text: string,
  className?: string,
): HTMLParagraphElement[] {
  return text
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter((block) => block !== "")
    .map((block) => {
      const p = document.createElement("p");
      if (className) p.className = className;
      block.split("\n").forEach((line, i) => {
        if (i > 0) p.append(document.createElement("br"));
        p.append(document.createTextNode(line));
      });
      return p;
    });
}
