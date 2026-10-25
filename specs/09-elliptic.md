# 09 Slide 17: elliptic curve as a billiard table

Status: draft, awaiting author review.
Replaces the old JSXGraph slide `elliptic2.js`. Built by hand in SVG (author decision). JSXGraph is the fallback, and switching needs a talk with the author first.

## Behaviour

- Curve `y^2 = x^3 + ax + b` in a square view of -5..5. Axes only: no grid, no ticks, no numbers (same clean look as slide 8).
- Two sliders `a` and `b` (-5..5), labelled only with the letters. They start at the fixed curve (see below), so nothing jumps at `move` when they were not touched. They exist until the step `move`, then they are gone for good, and the formula goes with them.
- After mouse use a slider gives the focus back, so the arrow keys navigate again. A slider reached with Tab keeps the arrow keys (the deck ignores keys inside form controls).
- Point 0 sits on the unbounded part of the curve, first at x = 0 on the upper half. Before `move` it can be dragged with the mouse, and the chain follows live. From `move` on it is fixed.
- A bounce = tangent at the point, second intersection (hollow dot), vertical jump to the mirror point (filled, numbered). Point n is reached after n bounces.
- Earlier tangents fade. The current tangent is drawn in full.
- Jump arrows fade too, with the next key press: as soon as a newer tangent shows.
- Step `move`: the curve morphs back to the fixed curve `a = -2.5`, `b = 5`, and point 0 glides to `x = 2` on the upper half, in 2 s (`SAFE` in `model.ts`). The values were picked once by a search and a visual comparison: five bounces stay in view, no point lands near an earlier one, and the bounces change sides of the x axis three times. Nothing is computed on the fly (author decision).
- Dev builds print the current setting to the console as `?curve=a,b,x,upper|lower` when a slider or point 0 moves. The same URL parameter replaces the fixed setting in dev builds, to try values.
- Five bounces. The last step `commute` rings point 2 (me), point 3 (X) and point 5 (both) and shows a legend: `0 -> 2 -> 5` and `0 -> 3 -> 5`. Rings differ in colour and in style (solid, dashed), so colour is not the only cue.
- Where a bounce is not defined (vertical tangent, singular curve, far away), the chain stops there. Nothing throws.
- Only the forward step into `move` animates. Every other change, and every jump or backward move, snaps. `prefers-reduced-motion` turns the glide off.
- `render` is pure in the step and the slide inputs (a, b and the dragged position of point 0, all used only before `move`).

## Code

- `src/slides/elliptic/model.ts`: curve, largest root, parameter of a point (x = root + u^2, sign of u = half), doubling, chain, the fixed setting `SAFE`, SVG paths, step table.
- `src/slides/elliptic/slide.ts`: SVG drawing, sliders, dragging, glide.
- Colours come from theme variables: `--plot-axis`, `--plot-curve`, `--plot-dot`, `--plot-probe`, `--mark-a`, `--mark-b`.

## Text

- The narration of the old ten steps is kept. Steps `jump-4`, `tangent-5` and `jump-5` are new and have no narration yet (`cue` says so).
- The closing talk sits on `commute`. An `aside` says that each bounce doubles the point, and that real ECDH also needs chords.

## Not decided

- Whether the end state is too busy (author: "let us see"). Options: fewer old tangents, or hide hollow dots after their jump.
- Narration for the three new steps.

## Tests

- Model (`tests/elliptic.test.ts`): root, parameter round trip, paths without NaN, doubling lands on the curve and the tangent, chains stop without throwing on a grid of curves incl. singular ones, the fixed setting is not singular, keeps five bounces in view, keeps all points apart and changes sides more than once, the step table only adds bounces and removes the sliders for good.
- Slide: every slider setting on a grid, every step, no throw and no NaN in the DOM. Arrows fade once a newer tangent shows. The formula hides with the sliders. Slider values do not change the picture after `move`.
