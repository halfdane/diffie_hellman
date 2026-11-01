# 01 Navigation and step model

Status: approved.

## Model

- The deck is an ordered list of slides. The list never changes at runtime.
- Each slide has `stepCount >= 1` states, numbered `0 .. stepCount-1`.
- State 0 is the state on entry when moving forward.
- The position is the pair `(slide, step)`.
- A slide renders as a pure function: `render(step)`.
- `render(step)` depends only on `step`. It does not depend on the previous step or on history.
- Animations are transitions into `render(step)`. They never hold state that `render` lacks.

## Moves

- `next`: if `step < stepCount-1` go to `(slide, step+1)`. Else if a next slide exists go to `(slide+1, 0)`. Else do nothing.
- `prev`: if `step > 0` go to `(slide, step-1)`. Else if a previous slide exists go to `(slide-1, stepCount-1)`. Else do nothing.
- `jump(slide)`: go to `(slide, 0)`.
- Moves are total. Every move from every position is defined.
- Out-of-range input is clamped or ignored. It never throws.

## Rapid input

- A move during a running animation finishes that animation at once, then applies.
- Held keys and fast clicks never leave a slide half-drawn.

## URL hash

- The hash holds `#<slide>.<step>`, one-based slide, zero-based step. Example: `#7.3`.
- A reload restores the position.
- An invalid hash falls back to `#1.0`. A step beyond `stepCount-1` is clamped, and the URL is rewritten to the position shown.
- Browser back and forward follow the hash.

## Overview

- Key `m` toggles an overview.
- The overview is a grid of thumbnails of all slides, in order, each with number and title.
- A thumbnail shows the slide drawn at its last step, scaled down, without animation.
- A thumbnail is a normal `render(lastStep)` into a scaled container. No separate content list exists.
- If thumbnails prove too slow (canvas and JSXGraph slides), canvas slides use a static preview image generated at build time. Standard slides stay live.
- The list is built from the same slide list as navigation. It cannot differ from it.
- Selecting an entry calls `jump`.
- Thumbnails are `inert` (no focus, no tab stops), and the stage is `inert` while the overview is open.

## Keys

| Key | Action |
|---|---|
| Right, Down, Space, PageDown | next |
| Left, Up, PageUp | prev |
| Home, End | first and last slide |
| m | overview |
| n | cycle notes mode (read, window, off), see `03-notes.md` |
| t | switch between light and dark theme |
| ? | show or hide the help, see `13-help.md` |
| Escape | close the help, or else the overview |

## Slide contract

```ts
interface Slide {
  render(step: number): void;  // pure in `step`, idempotent
  dispose(): void;             // stops timers, rAF loops, listeners
}

interface SlideModule<Id extends string, Slot extends string> {
  id: string;                  // stable, used in tests
  stepIds: readonly Id[];      // the slide owns its steps, in order
  create(host: HTMLElement, text: SlideText<Id, Slot>): Slide;
}
```

- `stepCount = stepIds.length`. The slide module is the only source of the step count.
- `render` is idempotent.
- `render` is pure in the step and in the slide's own inputs (for example sliders or a dragged point on slide 17). Inputs start at fixed defaults in every new instance.
- An animation may play on a forward step to the next step. Jumps and backward moves snap.
- Keys pressed inside a focused form control are left to that control and do not navigate.
- `dispose` runs when the slide is left. Re-entry builds a fresh instance.
- Canvas slides (2, 8) and the JSXGraph slide (17) use `render(step)` as well.
- For canvas slides, an animation may play on a step change. The end state equals `render(step)` drawn from scratch.

## Acceptance tests

- A1. For every position, `next` then `prev` returns to that position (except at the last position).
- A2. For every position, `prev` then `next` returns to that position (except at the first position).
- A3. A random walk of 10000 moves never throws and never leaves the valid range.
- A4. The overview has one entry per slide and the order equals the slide list.
- A5. Hash round trip: for every position, setting the hash and reloading gives that position.
- A6. For every slide and step, drawing from scratch equals the state reached by stepping there.
- A7. `dispose` leaves no running timer or rAF callback.

## Step counts (from `notes/slides.md`, each slide module owns its own)

The table covers the original 20 slides. The post-quantum slides are listed in `15-pq-slides.md`.

| Slide | States |
|---|---|
| 1 | 1 |
| 2 | 21 (20 presses in old code, author pauses about 21) |
| 3 | 6 |
| 4 | 3 |
| 5 | 1 |
| 6 | 6 |
| 7 | 7 |
| 8 | 12 |
| 9 | 1 |
| 10 | 4 |
| 11 | 8 |
| 12 | 10 |
| 13 | 1 |
| 14 | 1 |
| 15 | 1 |
| 16 | 1 |
| 17 | 11 |
| 18 | 1 |
| 19 | 1 |
| 20 | 1 |
