# 03 Notes and self-learner view

Status: draft, awaiting author review.

## Modes

The author controls the speaker notes with key `n`. The mode cycles in this order:

| Mode | Behaviour |
|---|---|
| `off` | No notes visible anywhere. The audience sees the slide only. |
| `below` | `speak`, `cue` and `aside` of the current step show in a text area below the slide content. |
| `window` | A second browser window shows the notes. The audience window shows nothing extra. |

- Default mode is `off`.
- The mode is remembered in `localStorage` for the author's browser.
- `?notes=below|window|off` in the URL overrides it.
- Mode `off` is a hard guarantee: no note text exists in the audience DOM. It is not merely hidden with CSS.

## Notes window

- Opened by `n` (mode `window`) with `window.open`. If the popup is blocked, the mode falls back to `below` and says so.
- The window shows: current slide title, `speak`, `cue`, `aside` of the current step, the next step's `speak` as a preview, a step counter, and a timer.
- The two windows stay in sync through `BroadcastChannel`. The position is the pair `(slide, step)` from `01-navigation.md`.
- Navigation keys work in both windows.
- Closing the notes window switches the mode to `off`.
- The audience window never depends on the notes window being open.

## Self-learner view (later)

- The author decided to defer this. This spec only reserves the shape.
- Route: `?view=read`. It shows all steps of a slide in one scroll, each with `show`, then `read`, then `aside`.
- It does not show `speak` or `cue`.
- No work on this view starts before the author confirms it.

## Privacy and safety

- `cue` can contain remarks the author does not want public. The published build may omit `cue` and `speak` via a build flag (`VITE_PUBLISH_NOTES=false`).
- Default for the published build: `speak` and `aside` included, `cue` removed.

## Accessibility

- Notes text uses a readable size and respects both themes.
- The `below` area is a labelled region with `role="complementary"`.
- Changing the mode announces the new mode to screen readers (`aria-live="polite"`).

## Acceptance tests

- N1. Mode `off` produces a DOM without any `speak`, `cue` or `aside` text.
- N2. Mode `below` shows exactly the strings of the current step.
- N3. Position changes in one window arrive in the other within one event loop turn (BroadcastChannel stubbed).
- N4. A blocked popup falls back to `below`.
- N5. The published build with `VITE_PUBLISH_NOTES=false` contains no `cue` strings.
