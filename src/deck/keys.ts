export type Action =
  | "next"
  | "prev"
  | "first"
  | "last"
  | "overview"
  | "notes"
  | "theme"
  | "close";

const MAP: Record<string, Action> = {
  ArrowRight: "next",
  ArrowDown: "next",
  " ": "next",
  PageDown: "next",
  ArrowLeft: "prev",
  ArrowUp: "prev",
  PageUp: "prev",
  Home: "first",
  End: "last",
  m: "overview",
  n: "notes",
  t: "theme",
  Escape: "close",
};

export function actionForKey(key: string): Action | null {
  return MAP[key] ?? null;
}

/** Actions the notes window passes on to the audience window. */
export const FORWARDED: readonly Action[] = [
  "next",
  "prev",
  "first",
  "last",
  "overview",
  "notes",
  "theme",
  "close",
];
