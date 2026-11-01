import { onThemeChange } from "../deck/theme";
import { sharpCanvas, themeColor } from "./canvas";
import { el } from "./dom";

export interface CanvasPaint {
  ctx: CanvasRenderingContext2D;
  /** Logical size: draw in 0..size, the ratio is applied already. */
  size: number;
  color(key: string): string;
}

export interface CanvasView {
  el: HTMLCanvasElement;
  /** Clears the canvas and runs `draw`. The drawing is repeated after a resize or a theme change. */
  paint(draw: (p: CanvasPaint) => void): void;
  dispose(): void;
}

/**
 * A sharp canvas that follows the theme. `colors` maps a key to a colour token, for example
 * `{ dot: "--pq-1" }`. Tokens are resolved again after a theme change.
 */
export function canvasView(options: {
  className: string;
  /** Logical drawing size. */
  size: number;
  /** Size on the stage in px. */
  css: number;
  colors: Record<string, string>;
  label?: string;
}): CanvasView {
  const canvas = el("canvas", options.className);
  canvas.width = options.size;
  canvas.height = options.size;
  if (options.label) {
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", options.label);
  } else {
    canvas.setAttribute("aria-hidden", "true");
  }

  let ctx: CanvasRenderingContext2D | null = null;
  try {
    ctx = canvas.getContext("2d");
  } catch {
    ctx = null;
  }

  let palette: Record<string, string> | null = null;
  const colors = (): Record<string, string> => {
    palette ??= Object.fromEntries(
      Object.entries(options.colors).map(([key, token]) => [
        key,
        themeColor(canvas, token, "CanvasText"),
      ]),
    );
    return palette;
  };

  let ratio = 1;
  let last: ((p: CanvasPaint) => void) | null = null;
  const run = (): void => {
    if (!ctx || !last) return;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, options.size, options.size);
    const resolved = colors();
    last({
      ctx,
      size: options.size,
      color: (key) => resolved[key] ?? "CanvasText",
    });
  };

  const sharp = sharpCanvas(canvas, options.size, options.css, (r) => {
    ratio = r;
    run();
  });
  ratio = sharp.ratio();
  const stopTheme = onThemeChange(() => {
    palette = null;
    run();
  });

  return {
    el: canvas,
    paint(draw) {
      last = draw;
      run();
    },
    dispose() {
      sharp.dispose();
      stopTheme();
      last = null;
    },
  };
}
