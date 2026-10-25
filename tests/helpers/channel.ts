import type { Channel, DeckMessage } from "../../src/deck/channel";

/** Two connected in-memory channels. Like BroadcastChannel, a post never reaches its own end. */
export function channelPair(): [Channel, Channel] {
  const handlers: [
    Set<(m: DeckMessage) => void>,
    Set<(m: DeckMessage) => void>,
  ] = [new Set(), new Set()];
  const end = (mine: 0 | 1): Channel => ({
    post(message) {
      const copy = structuredClone(message);
      for (const h of handlers[mine === 0 ? 1 : 0]) h(copy);
    },
    listen(handler) {
      handlers[mine].add(handler);
      return () => handlers[mine].delete(handler);
    },
    close() {
      handlers[mine].clear();
    },
  });
  return [end(0), end(1)];
}
