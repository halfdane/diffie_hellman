export type Action =
  | "next"
  | "prev"
  | "first"
  | "last"
  | "overview"
  | "notes"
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
  Escape: "close",
};

export function actionForKey(key: string): Action | null {
  return MAP[key] ?? null;
}
