/**
 * Renders note text, like a small subset of Markdown:
 * - a blank line starts a new paragraph;
 * - a single line break is a space, so texts can be wrapped freely in the editor (also in
 *   indented template literals);
 * - a line that ends in two spaces or a backslash keeps a hard line break;
 * - a block whose first line starts with `- ` becomes a bullet list; later lines in the same
 *   block that do not start with `- ` continue the previous item (wrapped, like a paragraph);
 * - `**text**` is bold, `*text*` is italic. Unmatched `*` stays literal.
 * Nothing else is markup: nested HTML-looking text (`<b>`, `<script>`) always stays text.
 * One renderer for speaker notes and, later, the self-learner view.
 */

type Inline =
  | { kind: "text"; value: string }
  | { kind: "strong" | "em"; value: string };

/** `**bold**` and `*italic*` spans. Unmatched `*` is left as plain text. */
function parseInline(text: string): Inline[] {
  const out: Inline[] = [];
  for (const part of text.split(/(\*\*[^\n]+?\*\*)/)) {
    const bold = /^\*\*([^\n]+?)\*\*$/.exec(part);
    if (bold?.[1]) {
      out.push({ kind: "strong", value: bold[1] });
      continue;
    }
    for (const piece of part.split(/(\*[^\n*]+?\*)/)) {
      const italic = /^\*([^\n*]+?)\*$/.exec(piece);
      if (italic?.[1]) out.push({ kind: "em", value: italic[1] });
      else if (piece) out.push({ kind: "text", value: piece });
    }
  }
  return out;
}

function inlineToDom(nodes: Inline[]): globalThis.Node[] {
  return nodes.map((n) => {
    if (n.kind === "text") return document.createTextNode(n.value);
    const el = document.createElement(n.kind);
    el.textContent = n.value;
    return el;
  });
}

/**
 * Appends `text` to `container` as inline content: hard breaks first, then every remaining
 * line break and its indentation become one space, then `**bold**`/`*italic*` spans.
 */
function appendInline(container: HTMLElement, text: string): void {
  text.split(/(?: {2,}|\\)[ \t]*\n[ \t]*/).forEach((line, i) => {
    if (i > 0) container.append(document.createElement("br"));
    container.append(
      ...inlineToDom(parseInline(line.replace(/[ \t]*\n[ \t]*/g, " "))),
    );
  });
}

const BULLET = /^-[ \t]+/;

function renderList(block: string, className?: string): HTMLUListElement {
  const ul = document.createElement("ul");
  if (className) ul.className = className;
  for (const item of block.split(/\n(?=[ \t]*-[ \t]+)/)) {
    const trimmed = item.trim();
    if (!trimmed) continue;
    const li = document.createElement("li");
    appendInline(li, trimmed.replace(BULLET, ""));
    ul.append(li);
  }
  return ul;
}

function renderParagraph(
  block: string,
  className?: string,
): HTMLParagraphElement {
  const p = document.createElement("p");
  if (className) p.className = className;
  appendInline(p, block);
  return p;
}

export function renderText(text: string, className?: string): HTMLElement[] {
  return text
    .split(/\n[ \t]*\n/)
    .map((block) => block.trim())
    .filter((block) => block !== "")
    .map((block) =>
      BULLET.test(block)
        ? renderList(block, className)
        : renderParagraph(block, className),
    );
}
