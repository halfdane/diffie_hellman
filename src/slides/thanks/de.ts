import type { SlideText } from "../../content/types";
import type { Slot, StepId } from "./slide";

export const de: SlideText<StepId, Slot> = {
  title: "Danke",
  steps: {
    main: {
      show: { heading: "Danke" },
      speak: "",
      read: "Danke fürs Mitmachen und Lesen.",
    },
  },
};
