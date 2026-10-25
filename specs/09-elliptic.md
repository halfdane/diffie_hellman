# 09 Slide 17: elliptic curve as a billiard table

Status: draft, awaiting author review.
Replaces the old JSXGraph slide `elliptic2.js`. Built by hand in SVG (author decision). JSXGraph is the fallback, and switching needs a talk with the author first.

## Behaviour

- Curve `y^2 = x^3 + ax + b` in a square view of -5..5. Axes only: no grid, no ticks, no numbers (same clean look as slide 8).
- Two sliders `a` and `b` (-5..5, start -3 and 3), labelled only with the letters. They exist until the step `move`, then they are gone for good.
- After mouse use a slider gives the focus back, so the arrow keys navigate again. A slider reached with Tab keeps the arrow keys (the deck ignores keys inside form controls).
- Point 0 sits on the unbounded part of the curve. It can be dragged with the mouse in every step. The chain follows live.
- A bounce = tangent at the point, second intersection (hollow dot), vertical jump to the mirror point (filled, numbered). Point n is reached after n bounces.
- Earlier tangents fade. The current tangent is drawn in full.
- Jump arrows fade too, but one bounce later: the arrow of the latest bounce stays bright until the next bounce is done.
- Step `move`: point 0 glides in 2 s to a convenient place, from which as much of a five-bounce chain as possible stays in view, with the numbered points far apart. The place is computed from the current curve, so the steps adapt to any slider setting.
- Five bounces. The last step `commute` rings point 2 (me), point 3 (X) and point 5 (both) and shows a legend: `0 -> 2 -> 5` and `0 -> 3 -> 5`. Rings differ in colour and in style (solid, dashed), so colour is not the only cue.
- Where a bounce is not defined (vertical tangent, singular curve, far away), the chain stops there. Nothing throws.
- Only the forward step into `move` animates. Every other change, and every jump or backward move, snaps. `prefers-reduced-motion` turns the glide off.
- `render` is pure in the step and the slide inputs (a, b, the dragged position of point 0 before and after the move).

## Code

- `src/slides/elliptic/model.ts`: curve, largest root, parameter of a point (x = root + u^2, sign of u = half), doubling, chain, convenient start, SVG paths, step table.
- `src/slides/elliptic/slide.ts`: SVG drawing, sliders, dragging, glide.
- Colours come from theme variables: `--plot-axis`, `--plot-curve`, `--plot-dot`, `--plot-probe`, `--mark-a`, `--mark-b`.

## Text

- The narration of the old ten steps is kept. Steps `jump-4`, `tangent-5` and `jump-5` are new and have no narration yet (`cue` says so).
- The closing talk sits on `commute`. An `aside` says that each bounce doubles the point, and that real ECDH also needs chords.

## Not decided

- Whether the end state is too busy (author: "let us see"). Options: fewer old tangents, or hide hollow dots after their jump.
- Narration for the three new steps.

## Tests

- Model (`tests/elliptic.test.ts`): root, parameter round trip, paths without NaN, doubling lands on the curve and the tangent, chains stop without throwing on a grid of curves incl. singular ones, the convenient start keeps five bounces in view on the default curve, the step table only adds bounces and removes the sliders for good.
- Slide: every slider setting on a grid, every step, no throw and no NaN in the DOM.
