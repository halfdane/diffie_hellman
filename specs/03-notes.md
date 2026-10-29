# 03 Notes and self-learner view

Status: approved.

## Modes

The deck starts with the `read` text of the current step below the slide. The author controls the rest with key `n`. The mode cycles `read -> window -> off -> read`:

| Mode | Behaviour |
|---|---|
| `read` | The `read` text of the current step shows in a panel below the slide, for self-learners. Nothing of the narration shows. A step without `read` text shows a muted placeholder, so the stage does not jump from step to step. |
| `window` | A second browser window shows the notes. The audience window shows only the slide. |
| `off` | No text below the slide and no notes window. The audience sees the slide only. |
| `below` | Fallback and `?notes=below`: the narration stream (see "Note stream") and the `cue` and `aside` of the current step show below the slide. |

- Default mode is `read`.
- The mode is not persisted. It starts as `read` on every load.
- `?notes=below` in the URL starts with the notes below. A notes window needs a key press (browsers only open popups on a user action), so `?notes=window` is not supported.
- Mode `read` has a panel of its own (`data-kind="read"`, region label "Text zum Nachlesen"). `below` has the stream panel (`data-kind="stream"`). Both use the same box and the same height (`NOTES_SHARE`).
- Modes `window` and `off` are a hard guarantee: no note text and no `read` text exists in the audience DOM. It is not merely hidden with CSS. Mode `read` has no `speak`, `cue` or `aside` text in the DOM.
- From `below`, `n` opens the popup (like from `read`). If it is blocked, `below` stays with the hint, and the next `n` turns everything off.
- The panel height can be changed. A handle on the top edge of the panel (`.deck-notes-grip`, `role="separator"`) is dragged with the mouse or pointer. With keyboard focus on the handle, ArrowUp and ArrowDown change the height by 2 % of the window height each. A double click sets it back to `NOTES_SHARE`. The height stays between 15 % and 60 % of the window height. It is kept while the page is open, across modes, and not stored. The stage fits into the rest.

## Notes window

- Opened by `n` (mode `window`) with `window.open`, called directly inside the key handler so that the browser counts it as a user action. It is the same page with `?view=notes` (`src/deck/notes-view.ts`).
- A blocked popup raises no permission prompt. `window.open` returns `null` and the browser shows a small icon in the address bar. The code checks for `null` and falls back to mode `below` with a visible hint. The next `n` turns everything off, so the cycle never gets stuck.
- The window shows: slide number and title, step number, `cue` and `aside` of the current step, the narration stream (see "Note stream"), and a timer with a restart button. It has no preview of the next step: the stream already shows it.
- The two windows stay in sync through `BroadcastChannel` (`src/deck/channel.ts`). Messages: `hello` (notes window asks for the position), `pos` (audience window sends the position after every change), `action` (navigation key pressed in the notes window), `bye` (notes window closes).
- Navigation keys work in both windows. The notes window sends every key action to the audience window: next, prev, first, last, overview (`m`), notes (`n`), theme (`t`) and close (`Escape`). The list is `FORWARDED` in `src/deck/keys.ts`, used by both windows. The help (`?`) is not passed on: the notes window has its own help button and dialog, and while it is open it keeps all keys to itself (`13-help.md`).
- Closing the notes window switches the mode to `off`. Leaving the mode `window` with `n` closes the notes window and also switches to `off`.
- The audience window never depends on the notes window being open.

## Text structure

- Like a small subset of Markdown: a blank line in `speak`, `cue` or `aside` starts a new paragraph. A single line break counts as a space, so texts can be wrapped freely in the editor, also in indented template literals. A line that ends in two spaces or a backslash keeps a hard line break.
- A block whose first line starts with `- ` renders as a bullet list. Later lines in the same block that do not start with `- ` continue the previous item, wrapped like a paragraph.
- `**text**` renders bold, `*text*` renders italic. An unmatched `*` stays literal.
- Nothing else is markup (`src/content/render.ts`): the renderer only ever builds text nodes, `<strong>`, `<em>`, `<p>` and `<li>`/`<ul>` from the syntax above, so stray `<...>` in the source always shows as text. One renderer serves the notes below the slide, the notes window and, later, the self-learner view.

## Note stream

- Both note surfaces show the `speak` of the whole deck as one list (`src/deck/note-stream.ts`). Details and reasons: `12-notes-stream.md`.
- The current step is marked (`.note-current`: colour bar and tinted background). Up to 3 steps before and after it stay visible, fading with distance. The rest of the list has opacity 0.
- The list scrolls so that the current step is in the middle of the box. Moving to a neighbour step scrolls smoothly. A jump further than 3 steps cuts. With `prefers-reduced-motion` it always cuts.
- Steps without `speak` text show nothing, except while they are current: then a muted placeholder shows.
- A thin line (`--slide-divider`) separates the steps of two slides. It fades like the steps next to it and has no title.
- `cue` and `aside` are not part of the stream. They show once above it, for the current step.

## Self-learner view (deferred)

- The author decided to defer this. This spec only reserves the shape.
- Until then the mode `read` of the deck shows the `read` text below the slide.
- Route: `?view=read`. It shows all steps of a slide in one scroll, each with `show`, then `read`, then `aside`.
- It does not show `speak` or `cue`.
- No work on this view starts before the author confirms it.

## Publishing

- All note fields (`speak`, `cue`, `aside`) are public in the published build. The author reviews content before pushing.

## Accessibility

- Notes text uses a readable size and respects both themes.
- The `read` and `below` areas are labelled regions with `role="complementary"`.
- Changing the mode announces the new mode to screen readers (`aria-live="polite"`, a visually hidden region).

## Acceptance tests

- N1. Mode `off` produces a DOM without any `speak`, `cue`, `aside` or `read` text. Mode `read` shows only the `read` text of the current step.
- N2. Mode `below` shows the `speak` of the current step marked as current, and the `speak` of up to 3 steps before and after it.
- N3. Position changes in one window arrive in the other within one event loop turn (BroadcastChannel stubbed).
- N4. A blocked popup falls back to `below`, and the next `n` turns everything off.
- N7. `n` cycles `read`, `window`, `off`, `read`.
- N5. Paragraphs in the text show as paragraphs.
- N6. Keys in the notes window navigate the audience window. Closing the notes window turns the notes off.
- N7. A `- ` block shows as a bullet list; `**bold**` and `*italic*` spans show as `<strong>`/`<em>`; anything else in the source stays literal text.

## Possible later

- Richer markup (headings, links, nested lists) if the self-learner view needs it. It goes into the shared renderer, so the speaker notes get it too.
