/** Shared animation helpers for slides. Pure, except `reducedMotion`. */

export const easeInOut = (t: number): number => {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
};

/** Progress from elapsed time. Frame rate independent. */
export function progressAt(elapsedMs: number, durationMs: number): number {
  if (durationMs <= 0) return 1;
  return Math.min(1, Math.max(0, elapsedMs / durationMs));
}

export const reducedMotion = (): boolean =>
  typeof matchMedia === "function" &&
  matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Runs `onFrame(t)` with t from 0 to 1 over `durationMs`: first at once with 0, then on every
 * animation frame. The last call has t = 1. Returns a function that stops it.
 */
export function tween(
  durationMs: number,
  onFrame: (t: number) => void,
): () => void {
  const start = performance.now();
  let frame = 0;
  const tick = (now: number): void => {
    const t = progressAt(now - start, durationMs);
    onFrame(t);
    if (t < 1) frame = requestAnimationFrame(tick);
  };
  onFrame(0);
  frame = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(frame);
}
