import katex from "katex";
import "./blocks.css";

export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function math(tex: string, className: string): HTMLElement {
  const div = el("div", className);
  div.innerHTML = katex.renderToString(tex, {
    displayMode: true,
    throwOnError: false,
    // \htmlClass lets a formula take colours from the theme (for example Alice and Bob).
    // Only this command is trusted. The formulas are our own text, never user input.
    trust: (context) => context.command === "\\htmlClass",
  });
  return div;
}

export function asset(name: string): string {
  return `${import.meta.env.BASE_URL}${name}`;
}
