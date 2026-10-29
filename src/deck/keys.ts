export type Action =
  | "next"
  | "prev"
  | "first"
  | "last"
  | "overview"
  | "notes"
  | "theme"
  | "help"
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
  "?": "help",
  Escape: "close",
};

/** Every action, in the order the help lists them. */
export const ACTIONS: readonly Action[] = [
  "next",
  "prev",
  "first",
  "last",
  "overview",
  "notes",
  "theme",
  "help",
  "close",
];

/** The keys of an action, in the order of the key map. */
export function keysFor(action: Action): string[] {
  return Object.keys(MAP).filter((key) => MAP[key] === action);
}

export function actionForKey(key: string): Action | null {
  return MAP[key] ?? null;
}

/** Actions the notes window passes on to the audience window. The help stays in the window it was asked in. */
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
