import type { Action } from "./keys";
import type { UrlParam } from "./options";

/** All words of the deck shell (not of the slides). One object per language. */
export interface DeckText {
  theme: { light: string; dark: string };
  /** Said to screen readers when the notes change, and shown nowhere else. */
  notesMode: { read: string; off: string; below: string; window: string };
  /** The popup for the notes window was blocked: the notes appear below the slide instead. */
  blocked: string;
  /** A step without narration. */
  noText: string;
  overviewLabel: string;
  /** Shown instead of the notes window when the browser has no BroadcastChannel. */
  noBroadcast: string;
  notesPanel: { notesLabel: string; readLabel: string; resizeLabel: string };
  notesView: {
    slide: string;
    step: string;
    restart: string;
    pageTitle: string;
  };
  help: {
    title: string;
    open: string;
    close: string;
    keysHeading: string;
    urlParamsHeading: string;
    featuresHeading: string;
    /** Names of keys by `KeyboardEvent.key`. A key without an entry shows as it is. */
    keyLabels: Record<string, string>;
    actions: Record<Action, string>;
    params: Record<UrlParam, { example: string; text: string }>;
    features: readonly string[];
  };
}
