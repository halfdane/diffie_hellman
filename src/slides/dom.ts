import katex from "katex";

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

export function math(tex: string, className = "math-line"): HTMLElement {
  const div = el("div", className);
  div.innerHTML = katex.renderToString(tex, {
    displayMode: true,
    throwOnError: false,
  });
  return div;
}

export function asset(name: string): string {
  return `${import.meta.env.BASE_URL}${name}`;
}
