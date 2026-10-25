/**
 * A tiny formula markup, rendered as HTML in the text font (no KaTeX). See specs/11-design.md.
 *
 *   g^a         exponent: a number, a letter run, or a {group}
 *   ZZ_{/11}    subscript; ZZ is the set of integers
 *   8 * 8       * is the centred multiplication dot
 *   mod         stays upright, single letters are set in italics (maths style)
 *   [a:4] [b:5] the two parties (accent A and B), for example Alice and Bob
 *
 * Everything else is text. Broken markup never throws: it falls back to text.
 */
import "./blocks.css";

type Node =
  | { kind: "text"; value: string }
  | { kind: "var"; value: string }
  | { kind: "op"; value: string }
  | { kind: "set"; value: string }
  | { kind: "sup" | "sub"; children: Node[] }
  | { kind: "role"; role: "a" | "b"; children: Node[] };

/** Words for screen readers. German only for now: the deck text is German. */
const SPOKEN = { pow: "hoch", times: "mal", equals: "gleich" } as const;

const OPERATOR_WORDS = new Set(["mod"]);

function parse(src: string): Node[] {
  let i = 0;

  function atom(): Node[] {
    if (src[i] === "{") {
      i++;
      const inner = seq("}");
      if (src[i] === "}") i++;
      return inner;
    }
    const m = /^[A-Za-z0-9]+/.exec(src.slice(i));
    if (!m) return [];
    i += m[0].length;
    return words(m[0]);
  }

  function words(run: string): Node[] {
    if (OPERATOR_WORDS.has(run)) return [{ kind: "op", value: run }];
    const out: Node[] = [];
    for (const part of run.match(/[A-Za-z]+|[0-9]+/g) ?? []) {
      if (/^[0-9]/.test(part)) out.push({ kind: "text", value: part });
      else for (const ch of part) out.push({ kind: "var", value: ch });
    }
    return out;
  }

  function seq(end?: string): Node[] {
    const out: Node[] = [];
    let text = "";
    const flush = () => {
      if (text) out.push({ kind: "text", value: text });
      text = "";
    };
    while (i < src.length && src[i] !== end) {
      const c = src[i] as string;
      if ((c === "^" || c === "_") && i + 1 < src.length) {
        flush();
        i++;
        out.push({ kind: c === "^" ? "sup" : "sub", children: atom() });
      } else if (c === "{") {
        flush();
        out.push(...atom());
      } else if (c === "[" && /^\[[ab]:/.test(src.slice(i))) {
        flush();
        const role = src[i + 1] as "a" | "b";
        i += 3;
        const children = seq("]");
        if (src[i] === "]") i++;
        out.push({ kind: "role", role, children });
      } else if (c === "*") {
        text += "\u00b7";
        i++;
      } else if (src.startsWith("ZZ", i)) {
        flush();
        out.push({ kind: "set", value: "Z" });
        i += 2;
      } else if (/[A-Za-z0-9]/.test(c)) {
        flush();
        out.push(...atom());
      } else {
        text += c;
        i++;
      }
    }
    flush();
    return out;
  }

  const out: Node[] = [];
  while (i < src.length) {
    out.push(...seq());
    // a stray closing bracket: keep it as text and go on
    if (i < src.length) out.push({ kind: "text", value: src[i++] as string });
  }
  return out;
}

function toDom(nodes: Node[]): globalThis.Node[] {
  return nodes.map((n) => {
    switch (n.kind) {
      case "text":
        return document.createTextNode(n.value);
      case "var": {
        const i = document.createElement("i");
        i.className = "formula-var";
        i.textContent = n.value;
        return i;
      }
      case "op":
      case "set": {
        const s = document.createElement("span");
        s.className = n.kind === "op" ? "formula-op" : "formula-set";
        s.textContent = n.value;
        return s;
      }
      case "sup":
      case "sub": {
        const s = document.createElement(n.kind);
        s.append(...toDom(n.children));
        return s;
      }
      case "role": {
        const s = document.createElement("span");
        s.className = `formula-${n.role}`;
        s.append(...toDom(n.children));
        return s;
      }
    }
  });
}

function speak(nodes: Node[]): string {
  return nodes
    .map((n) => {
      switch (n.kind) {
        case "text":
          return n.value
            .replaceAll("\u00b7", ` ${SPOKEN.times} `)
            .replaceAll("=", ` ${SPOKEN.equals} `);
        case "var":
        case "op":
        case "set":
          return n.value;
        case "sup":
          return ` ${SPOKEN.pow} ${speak(n.children)}`;
        case "sub":
          return ` ${speak(n.children)}`;
        case "role":
          return speak(n.children);
      }
    })
    .join("");
}

/** The formula as DOM nodes. */
export function renderFormula(src: string): globalThis.Node[] {
  return toDom(parse(src));
}

/** The formula in words, for screen readers. */
export function spokenFormula(src: string): string {
  return speak(parse(src)).replace(/\s+/g, " ").trim();
}

/** A block with one formula. `className` is the slide's class for the block. */
export function formula(src: string, className: string): HTMLDivElement {
  const box = document.createElement("div");
  box.className = className;
  const f = document.createElement("span");
  f.className = "formula";
  f.setAttribute("role", "img");
  f.setAttribute("aria-label", spokenFormula(src));
  f.append(...renderFormula(src));
  box.append(f);
  return box;
}
