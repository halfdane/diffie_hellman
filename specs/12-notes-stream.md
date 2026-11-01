# 12 Continuous note stream

Status: implemented. Look and size are still to tune by hand (box height, opacity table, font size of the faded steps).

## Goal

The notes show the `speak` text as one continuous stream instead of one step at a time.
The current step is highlighted.
Up to 3 steps before and 3 steps after it stay visible and fade with distance.
The stream scrolls by itself, so the current step stays vertically centered.
The stream runs across slide boundaries.

Authors write one or two short sentences of `speak` per step, and the code builds the stream.
There are no hand-written scene lists any more.

## Scope

In scope:
- `speak` only.
- Both notes surfaces: the panel below the slide (`src/deck/deck.ts`) and the notes window (`src/deck/notes-view.ts`).
- Context radius 3, fixed. Not configurable by the author.

Not part of this change:
- `cue` and `aside`. They show once above the stream, for the current step, as before.

Removed:
- The "next step" preview of the notes window. The stream replaces it.

## Design

### One persistent list

The first version re-rendered a window of 7 steps on every step.
That cannot glide: the current step always sits at the same place and only the text changes.

So the stream renders every step of the deck once, as one element per step.
A move to the next step only changes classes and opacity, and then scrolls.
Because the elements and the scroll container stay, the browser animates the scroll.

Rules that follow from this:
- The scroll container must not be detached and attached again, because that resets its scroll position. `deck.ts` and `notes-view.ts` create it once and only update it.
- `update()` is called for every step change. The very first call cuts.

### Module `src/deck/note-stream.ts`

Pure functions (unit-tested):
- `flattenSteps(defs)`: every step of the deck in order, as `{ slide, step, speak }`.
- `flatIndex(counts, pos)`: the position of a `(slide, step)` pair in that list.
- `contextWindow(flat, current, radius)`: the steps from `current - radius` to `current + radius`, cut at both ends of the deck, each with its `offset` from the current step. It leaves out steps without text, except the current one. The radius counts steps, not shown rows.

DOM:
- `createNoteStream(flat)` returns `{ element, update(current), recenter() }`.
- `update(current)`:
  - Marks the current step with class `note-current`.
  - Sets opacity by distance: 1, 0.85, 0.6, 0.4 for distance 0 to 3. Everything else gets opacity 0 and `aria-hidden`.
  - Hides steps without text (attribute `hidden`), except the current one, which shows a muted placeholder.
  - Fades the line between two slides like the nearer of its two neighbour steps.
  - Scrolls the current step to the middle of the box. It uses `scrollTo` on the container, not `scrollIntoView`, because `scrollIntoView` also scrolls the page around the box.
  - A step taller than the box starts at the top of the box.
  - The scroll is smooth when the new step is at most 3 steps away from the last one, and when `prefers-reduced-motion` is off. Otherwise it cuts.
- `recenter()` centers the current step again without animation. The deck calls it after a window resize and after it sets the height of the notes box.

### CSS (`src/theme/base.css`)

- `[data-notes]` is a flex column with fixed height (`NOTES_SHARE`, set in `Deck.onResize`) and `overflow: hidden`.
- `.deck-note-extras` (blocked hint, `cue`, `aside`) does not grow. `.deck-note-stream` takes the rest and scrolls.
- The stream has a `mask-image` fade at the top and the bottom.
- Two spacers (`::before`, `::after`, 50 % each) let the first and the last step reach the middle too.
- `.deck-note-stream-item.note-current` has the colour bar and the tinted background.
- `.deck-note-stream-divider` is the line between two slides: 2 px, colour `--slide-divider` (an alias of `--field-secret-edge` in `tokens.css`, named for its use here). It is an element of its own, not a border of the first step, so it stays when that step has no text and is hidden.
- Steps that are not current have a smaller font (80 %).
- The notes window page (`.deck-notes-page #app`) is a flex column with the stream filling the space under the header and the `cue`/`aside` block.

### Names

- `.note-current` is the current stream item. It is set by code.

## Tests

- `tests/note-stream.test.ts`: the pure functions, and the DOM state of the stream (current marked, fading, elements kept between steps, placeholder only while an empty step is current).
- `tests/notes.test.ts` and `tests/deck-notes.test.ts` read the current step from `.note-current`.
- Scrolling and the look are tested by hand in the browser. No test asserts on scroll position or timing.

## Manual check

1. `task dev`, open the deck, press `n`.
2. Go through slide 2 step by step. The current step stays in the middle and the list glides.
3. Cross a slide boundary. The stream runs on, with a red line between the two slides.
4. Press `n` again for the notes window and repeat.
5. Check both themes, a jump (Home, End, overview) and `prefers-reduced-motion` in the dev tools.

## To tune together

- Height of the notes box (`NOTES_SHARE`).
- The opacity table in `note-stream.ts` and the font size of the faded steps.
- The fade of the mask.

## Possible later

- A title of the new slide on the line (decided against for now).
