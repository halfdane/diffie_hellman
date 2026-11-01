import type { SlideText } from "../content/types";
import type { SlideModule } from "./define";
import { el } from "./dom";
import { formula } from "./formula-markup";
import "./pq-blocks.css";

type Shape = HTMLElement | SVGElement;

export interface PartsApi<Slot extends string> {
  /** Slot texts of all steps merged: the first step that sets a slot wins. */
  show: Partial<Record<Slot, string>>;
  /** Registers a node as a part. Several nodes may share one name. */
  part<T extends Shape>(name: string, node: T): T;
}

export interface Built<Id extends string> {
  /** The content below the heading. */
  nodes: Shape[];
  /** Runs after the parts changed. `previous` is the step before, or null on the first render. */
  onStep?(id: Id, previous: Id | null): void;
  /** Stops animation frames and listeners. */
  dispose?(): void;
}

export interface PartsConfig<Id extends string, Slot extends string> {
  id: string;
  stepIds: readonly Id[];
  /** The parts that show per step. Parts that are not listed stay hidden. */
  visible: Record<Id, readonly string[]>;
  build(api: PartsApi<Slot>, text: SlideText<Id, Slot>): Built<Id>;
}

/** The slot texts of all steps in one object. The first step that sets a slot wins. */
export function mergedShow<Id extends string, Slot extends string>(
  text: SlideText<Id, Slot>,
  stepIds: readonly Id[],
): Partial<Record<Slot, string>> {
  const out: Partial<Record<Slot, string>> = {};
  for (const id of stepIds) {
    for (const [slot, value] of Object.entries(text.steps[id].show ?? {})) {
      const key = slot as Slot;
      if (out[key] === undefined) out[key] = value as string;
    }
  }
  return out;
}

/** A slot text by a computed name (for example `row3Label`). An unknown slot gives an empty text. */
export const slot = (
  show: Partial<Record<string, string>>,
  name: string,
): string => show[name] ?? "";

/**
 * A slide made of named parts under one heading. The DOM is built once. A step only sets
 * `data-shown` on the parts, so CSS transitions can animate between steps (the idea of slide 12).
 * The root carries `data-step` with the id of the current step, for CSS that depends on the step.
 */
export function partsSlide<Id extends string, Slot extends string>(
  config: PartsConfig<Id, Slot>,
): SlideModule<Id, Slot> {
  return {
    id: config.id,
    stepIds: config.stepIds,
    create(host, text) {
      const show = mergedShow(text, config.stepIds);
      const parts = new Map<string, Shape[]>();
      const api: PartsApi<Slot> = {
        show,
        part(name, node) {
          node.dataset.part = name;
          node.dataset.shown = "false";
          node.classList.add("pq-part");
          parts.set(name, [...(parts.get(name) ?? []), node]);
          return node;
        },
      };

      const heading = (show as Record<string, string | undefined>).heading;
      const built = config.build(api, text);
      const root = el("div", "pq-root");
      root.append(el("h2", "", heading ?? text.title), ...built.nodes);

      for (const [id, names] of Object.entries(config.visible) as [
        Id,
        readonly string[],
      ][]) {
        for (const name of names) {
          if (!parts.has(name))
            throw new Error(
              `${config.id}: step "${id}" shows unknown part "${name}"`,
            );
        }
      }

      let previous: Id | null = null;
      return {
        render(step) {
          if (host.firstChild === null) host.append(root);
          const last = config.stepIds.length - 1;
          const id = config.stepIds[
            Math.min(Math.max(Math.trunc(step) || 0, 0), last)
          ] as Id;
          root.dataset.step = id;
          const visible = new Set(config.visible[id]);
          for (const [name, nodes] of parts) {
            for (const node of nodes)
              node.dataset.shown = String(visible.has(name));
          }
          const before = previous;
          previous = id;
          built.onStep?.(id, before);
        },
        dispose() {
          built.dispose?.();
          previous = null;
          host.replaceChildren();
        },
      };
    },
  };
}

/** One number in an equation. */
export const num = (value: number | string, cls = ""): HTMLSpanElement =>
  el("span", `pq-num ${cls}`.trim(), String(value));

/** The sign of a small error. Only the minus sign, never a dash. */
export const signed = (n: number): string =>
  n > 0 ? `+${n}` : n < 0 ? `-${-n}` : "0";

export interface EquationCells {
  row: HTMLDivElement;
  cx: HTMLSpanElement;
  cy: HTMLSpanElement;
  rhs: HTMLSpanElement;
}

/** An equation row: cx x + cy y = rhs. The cells come back, so a slide can change their content. */
export function equationRow(
  cx: number | string,
  cy: number | string,
  rhs: number | string,
  cls = "",
): EquationCells {
  const row = el("div", `pq-eq ${cls}`.trim());
  const cxCell = num(cx);
  const cyCell = num(cy);
  const rhsCell = num(rhs, "pq-num--rhs");
  row.append(
    cxCell,
    el("span", "pq-sym", "x +"),
    cyCell,
    el("span", "pq-sym", "y ="),
    rhsCell,
  );
  return { row, cx: cxCell, cy: cyCell, rhs: rhsCell };
}

/** The green frame of public things, laid over its parent, with a tag. `cls` is for the slide. */
export function publicFrame(tag: string, cls = ""): HTMLDivElement {
  const frame = el("div", `pq-frame ${cls}`.trim());
  frame.dataset.kind = "public";
  frame.append(el("span", "pq-tag", tag));
  return frame;
}

export interface Caption {
  /** The step this caption belongs to. Its part is called `cap-<step>`. */
  step: string;
  text: string;
  /** A line of maths under the text. */
  formula?: string;
}

/**
 * The captions of a slide, one part per step. Classes follow the slide prefix: `<prefix>-captions`
 * (the box), `<prefix>-caption` (one caption), `<prefix>-text` and `<prefix>-formula`.
 */
export function captions(
  part: PartsApi<string>["part"],
  prefix: string,
  items: readonly Caption[],
): HTMLDivElement {
  const box = el("div", `pq-captions ${prefix}-captions`);
  for (const item of items) {
    const caption = el("div", `${prefix}-caption`);
    caption.append(el("p", `${prefix}-text`, item.text));
    if (item.formula)
      caption.append(formula(item.formula, `${prefix}-formula`));
    box.append(part(`cap-${item.step}`, caption));
  }
  return box;
}

/** A framed box. `public` is green with a solid edge, `secret` is red with a double edge. */
export function box(
  kind: "public" | "secret",
  tag: string,
  ...children: (HTMLElement | string)[]
): HTMLDivElement {
  const b = el("div", "pq-box");
  b.dataset.kind = kind;
  b.append(el("span", "pq-tag", tag), ...children);
  return b;
}
