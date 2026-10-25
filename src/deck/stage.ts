/** Design size of every slide. Slides are laid out in this size and never see the window size. */
export const STAGE = { width: 1280, height: 720 } as const;

export interface Size {
  width: number;
  height: number;
}

export interface Fit {
  scale: number;
  x: number;
  y: number;
}

const MIN_SCALE = 0.01;

/** Scale that fits the stage into the window, centred (letterbox). Pure. */
export function fitStage(win: Size, stage: Size = STAGE): Fit {
  const w = Number.isFinite(win.width) ? Math.max(0, win.width) : 0;
  const h = Number.isFinite(win.height) ? Math.max(0, win.height) : 0;
  const scale = Math.max(
    MIN_SCALE,
    Math.min(w / stage.width, h / stage.height),
  );
  return {
    scale,
    x: Math.max(0, (w - stage.width * scale) / 2),
    y: Math.max(0, (h - stage.height * scale) / 2),
  };
}

export const STAGE_SCALE_EVENT = "deck:stage-scale";

/**
 * Applies the fit to the stage element and publishes the scale as `--stage-scale`
 * (read by canvas slides for sharp drawing) and as an event.
 */
export function applyFit(stage: HTMLElement, win: Size): Fit {
  const fit = fitStage(win);
  stage.style.transform = `translate(${fit.x}px, ${fit.y}px) scale(${fit.scale})`;
  document.documentElement.style.setProperty(
    "--stage-scale",
    String(fit.scale),
  );
  window.dispatchEvent(
    new CustomEvent(STAGE_SCALE_EVENT, { detail: fit.scale }),
  );
  return fit;
}
