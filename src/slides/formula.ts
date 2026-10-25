import type { SlideModule } from "./define";
import { formula } from "./formula-markup";

export type FormulaStepId = "main";
export type FormulaSlot = "formula";

/** A slide that shows one big formula. Used three times with different narration. */
export function formulaSlide(
  id: string,
): SlideModule<FormulaStepId, FormulaSlot> {
  return {
    id,
    stepIds: ["main"],
    create(host, text) {
      return {
        render() {
          host.replaceChildren(
            formula(text.steps.main.show?.formula ?? "", "formula-display"),
          );
        },
        dispose() {
          host.replaceChildren();
        },
      };
    },
  };
}
