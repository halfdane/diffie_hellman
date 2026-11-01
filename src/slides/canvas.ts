import { STAGE_SCALE_EVENT } from "../deck/stage";

const MAX_PIXELS = 4096;

/** Backing-store size for a canvas that is shown `cssSize` stage pixels wide. Pure. */
export function canvasPixels(
  cssSize: number,
  dpr: number,
  stageScale: number,
): number {
  const d = Number.isFinite(dpr) && dpr > 0 ? dpr : 1;
  const s = Number.isFinite(stageScale) && stageScale > 0 ? stageScale : 1;
  return Math.min(MAX_PIXELS, Math.max(1, Math.round(cssSize * d * s)));
}

function currentStageScale(): number {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(
    "--stage-scale",
  );
  const n = Number.parseFloat(raw);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

/**
 * Resolves a colour token (for example `--plot-dot`) to a colour a canvas accepts.
 * Tokens use light-dark(), which only resolves when applied to a property, so a hidden probe
 * element takes the colour and the computed `color` is read back.
 */
export function themeColor(
  el: Element,
  name: string,
  fallback: string,
): string {
  const host = el.parentElement ?? document.body;
  const probe = document.createElement("span");
  probe.style.display = "none";
  probe.style.color = `var(${name}, ${fallback})`;
  host.append(probe);
  const value = getComputedStyle(probe).color.trim();
  probe.remove();
  return value && !value.startsWith("var(") ? value : fallback;
}

export interface SharpCanvas {
  /** Backing pixels per logical unit. Draw with `ctx.setTransform(ratio, 0, 0, ratio, 0, 0)`. */
  ratio(): number;
  dispose(): void;
}

/**
 * Keeps a canvas sharp when the stage is scaled or the screen has a high pixel density.
 * `logicalSize` is the coordinate size the drawing code uses, `cssSize` the size in stage pixels.
 * `onResize` runs after the backing store changed (the canvas is cleared then) and gets the new ratio.
 */
export function sharpCanvas(
  canvas: HTMLCanvasElement,
  logicalSize: number,
  cssSize: number,
  onResize: (ratio: number) => void,
): SharpCanvas {
  let ratio = 1;
  const refit = (): void => {
    const px = canvasPixels(
      cssSize,
      window.devicePixelRatio,
      currentStageScale(),
    );
    if (px === canvas.width) return;
    canvas.width = px;
    canvas.height = px;
    ratio = px / logicalSize;
    onResize(ratio);
  };
  ratio = canvas.width / logicalSize;
  refit();
  window.addEventListener(STAGE_SCALE_EVENT, refit);
  return {
    ratio: () => ratio,
    dispose: () => window.removeEventListener(STAGE_SCALE_EVENT, refit),
  };
}
