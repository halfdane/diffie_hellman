import type { Action } from "./keys";
import type { Theme } from "./theme";

/** Messages between the audience window and the notes window. */
export type DeckMessage =
  | { type: "pos"; slide: number; step: number }
  | { type: "hello" }
  | { type: "action"; action: Action }
  | { type: "theme"; theme: Theme }
  | { type: "bye" };

export interface Channel {
  post(message: DeckMessage): void;
  /** Returns a function that stops listening. */
  listen(handler: (message: DeckMessage) => void): () => void;
  close(): void;
}

const NAME = "diffie-hellman-deck";

/** A channel between windows of the same origin. Null where BroadcastChannel is missing. */
export function broadcastChannel(name = NAME): Channel | null {
  if (typeof BroadcastChannel !== "function") return null;
  const bc = new BroadcastChannel(name);
  return {
    post: (message) => bc.postMessage(message),
    listen(handler) {
      const fn = (e: MessageEvent) => handler(e.data as DeckMessage);
      bc.addEventListener("message", fn);
      return () => bc.removeEventListener("message", fn);
    },
    close: () => bc.close(),
  };
}
