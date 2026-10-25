# 07 Slide 8: exponential graphs

Status: draft, awaiting author review.

## Behaviour

- Own canvas code, no graph library. Pure logic in `src/slides/exponential/model.ts`, drawing in `slide.ts`.
- Six functions with g = 17, p = 97: `17+x`, `(17+x) mod 97`, `17*x`, `(17*x) mod 97`, `17^x`, `17^x mod 97`.
- A table `STATES` in `slide.ts` maps each step id to a state: function, view (max x, max y) and an optional probe x.
- 13 steps. The order and the views are the old animation (see `notes/slides.md`).
- Modular values are exact (BigInt `modPow`), no float rounding. Fixes the old `17 + x mod 97` bug (now `(17+x) mod 97`).
- The modular plot first uses the view 0..100. The probe on `17^x mod 97` starts at x = 95 on a key press and glides to x = 5 by itself in 7 s.
- After "Nicht mal für Computer" a last step `period` zooms the modular plot to x 0..1000 (starry sky). The period of 96 shows up as a pattern. It explains why p must be huge. This is mathematically honest, unlike the old fractional sampling. The horizontal line jumps with every integer x.
- A step can have its own duration (`DURATION_BY_STEP`).
- Dots sit on integer x. Plain `17^x` is drawn as a dense curve when at most 50 x values are in view, so the zoomed-out "hockey stick" reads as a line.
- Step changes animate: the view zooms geometrically, the probe slides linearly, over 1.4 s. The animation depends on elapsed time, not on the frame rate (fixes the old frame-rate dependency).
- A move during an animation finishes it at once. Every step has a well-defined end state, so `render(step)` after any history gives the same picture.
- `prefers-reduced-motion` skips the animation.
- The equation label is a formula in the DOM (readable by screen readers through its aria-label), the canvas is hidden from assistive technology. The label of a step is the nearest label at or before it.
- No axis ticks (author decision).
- The probe is dashed and thick. Colour is not the only cue.
- Colours come from the theme variables `--plot-dot`, `--plot-probe`, `--plot-axis`. The defaults are technical placeholders. The palette is decided in the design phase.
- The canvas stays sharp: its backing store is sized from the css size, the device pixel ratio and the stage scale (`src/slides/canvas.ts`).

## Decisions pending

- G17: the "Diffie and Hellman proved entropy" sentence is removed for good (author decision).

## Tests

- Pure model tests: easing, time-based progress, interpolation, sampling, projection (`tests/exponential.test.ts`).
- Invariants from `06-build.md` cover render, history independence, class prefixes and notes.
- Pixels are not tested. The picture needs a look in a browser.
