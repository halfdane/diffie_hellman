/** Pure navigation state machine. See specs/01-navigation.md. */

export interface Position {
  slide: number;
  step: number;
}

const START: Position = { slide: 0, step: 0 };

function clamp(n: number, min: number, max: number): number {
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, Math.trunc(n)));
}

export function next(pos: Position, counts: readonly number[]): Position {
  const stepCount = counts[pos.slide] ?? 1;
  if (pos.step < stepCount - 1) return { slide: pos.slide, step: pos.step + 1 };
  if (pos.slide < counts.length - 1) return { slide: pos.slide + 1, step: 0 };
  return pos;
}

export function prev(pos: Position, counts: readonly number[]): Position {
  if (pos.step > 0) return { slide: pos.slide, step: pos.step - 1 };
  if (pos.slide > 0) {
    const prevCount = counts[pos.slide - 1] ?? 1;
    return { slide: pos.slide - 1, step: prevCount - 1 };
  }
  return pos;
}

export function jump(slide: number, counts: readonly number[]): Position {
  return { slide: clamp(slide, 0, counts.length - 1), step: 0 };
}

export function formatHash(pos: Position): string {
  return `#${pos.slide + 1}.${pos.step}`;
}

export function parseHash(hash: string, counts: readonly number[]): Position {
  const m = /^#(-?\d+)\.(-?\d+)$/.exec(hash);
  if (!m) return START;
  const slide = Number(m[1]) - 1;
  if (slide < 0 || slide >= counts.length) {
    return slide >= counts.length
      ? { slide: counts.length - 1, step: 0 }
      : START;
  }
  const step = clamp(Number(m[2]), 0, (counts[slide] ?? 1) - 1);
  return { slide, step };
}
