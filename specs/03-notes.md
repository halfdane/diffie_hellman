# 03 Notes and self-learner view

Status: draft, awaiting author review.

## Modes

The author controls the speaker notes with key `n`. The mode cycles `off -> below -> window -> off`:

| Mode | Behaviour |
|---|---|
| `off` | No notes visible anywhere. The audience sees the slide only. |
| `below` | `speak`, `cue` and `aside` of the current step show in a text area below the slide content. |
| `window` | A second browser window shows the notes. The audience window shows nothing extra. |

- Default mode is `off`.
- The mode is not persisted. It starts as `off` on every load.
- `?notes=below` in the URL starts with notes below. A notes window needs a key press (browsers only open popups on a user action), so `?notes=window` is not supported.
- Mode `off` is a hard guarantee: no note text exists in the audience DOM. It is not merely hidden with CSS.

## Notes window

- Opened by `n` (mode `window`) with `window.open`, called directly inside the key handler so that the browser counts it as a user action. It is the same page with `?view=notes` (`src/deck/notes-view.ts`).
- A blocked popup raises no permission prompt. `window.open` returns `null` and the browser shows a small icon in the address bar. The code checks for `null` and falls back to mode `below` with a visible hint. The next `n` turns the notes off, so the cycle never gets stuck.
- The window shows: slide number and title, step number, `cue`, `speak` and `aside` of the current step, the next step as a preview (with the title of the next slide when it changes), and a timer with a restart button.
- The two windows stay in sync through `BroadcastChannel` (`src/deck/channel.ts`). Messages: `hello` (notes window asks for the position), `pos` (audience window sends the position after every change), `action` (navigation key pressed in the notes window), `bye` (notes window closes).
- Navigation keys work in both windows. The notes window only sends next, prev, first and last.
- Closing the notes window switches the mode to `off`. Leaving the mode `window` with `n` closes the notes window.
- The audience window never depends on the notes window being open.

## Text structure

- Like Markdown paragraphs: a blank line in `speak`, `cue` or `aside` starts a new paragraph. A single line break counts as a space, so texts can be wrapped freely in the editor, also in indented template literals. A line that ends in two spaces or a backslash keeps a hard line break.
- The text is rendered as text, never as markup (`src/content/render.ts`). One renderer serves the notes below the slide, the notes window and, later, the self-learner view.

## Self-learner view (later)

- The author decided to defer this. This spec only reserves the shape.
- Route: `?view=read`. It shows all steps of a slide in one scroll, each with `show`, then `read`, then `aside`.
- It does not show `speak` or `cue`.
- No work on this view starts before the author confirms it.

## Publishing

- All note fields (`speak`, `cue`, `aside`) are public in the published build. The author reviews content before pushing.

## Accessibility

- Notes text uses a readable size and respects both themes.
- The `below` area is a labelled region with `role="complementary"`.
- Changing the mode announces the new mode to screen readers (`aria-live="polite"`, a visually hidden region).

## Acceptance tests

- N1. Mode `off` produces a DOM without any `speak`, `cue` or `aside` text.
- N2. Mode `below` shows exactly the strings of the current step.
- N3. Position changes in one window arrive in the other within one event loop turn (BroadcastChannel stubbed).
- N4. A blocked popup falls back to `below`, and the next `n` turns the notes off.
- N5. Paragraphs in the text show as paragraphs.
- N6. Keys in the notes window navigate the audience window. Closing the notes window turns the notes off.

## Open (later)

- Light markup (for example Markdown) if the self-learner view needs it. It goes into the shared renderer, so the speaker notes get it too.
