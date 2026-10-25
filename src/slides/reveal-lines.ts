import type { SlideModule } from "./define";
import { el } from "./dom";
import { formula } from "./formula-markup";

export type RevealSlot = "heading" | "subheading" | "line";

/**
 * Headings on the first step, then one formula line per following step.
 * The first id is the intro. Every later id reveals the line in its `show.line` slot.
 */
export function revealLinesSlide<Id extends string>(
  id: string,
  stepIds: readonly Id[],
): SlideModule<Id, RevealSlot> {
  return {
    id,
    stepIds,
    create(host, text) {
      const [introId, ...lineIds] = stepIds as readonly [Id, ...Id[]];
      return {
        render(step) {
          const intro = text.steps[introId].show ?? {};
          const nodes: HTMLElement[] = [
            el("h2", "", intro.heading ?? text.title),
          ];
          if (intro.subheading) nodes.push(el("h3", "", intro.subheading));
          for (const lineId of lineIds.slice(0, step)) {
            nodes.push(
              formula(text.steps[lineId].show?.line ?? "", "reveal-line"),
            );
          }
          host.replaceChildren(...nodes);
        },
        dispose() {
          host.replaceChildren();
        },
      };
    },
  };
}
