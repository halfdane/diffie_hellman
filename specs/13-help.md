# 13 Help

Status: implemented.

## Goal

Show what the deck can do: keys, URL parameters and a few more features.
It is a button in the top right corner and a dialog.
Key `?` shows and hides the dialog too.

## Button

- A round button with `?`, 32 px, in the top right corner of the window (`.deck-help-button`).
- It is outside the stage, so it does not scale with the slide.
- It has 40 % opacity, and full opacity on hover, focus and while the dialog is open.
- `aria-label`, `aria-expanded` and `aria-controls` (the id of the dialog).
- After a click with the mouse it gives back the focus, so the keys navigate again.
- The notes window has the same button and its own dialog.

## Dialog

- A `div` with `role="dialog"` over the page, like the overview (`.deck-help`). The attribute `hidden` shows and hides it.
- A card with three sections: keys, URL parameters, more features.
- Closes with `?`, `Escape`, the close button, a click beside the card, and a click on the button.
- On open the focus goes to the close button. On close it goes back to where it was.
- While it is open it keeps the keys to itself: no navigation, no overview, no notes. `Escape` closes the help first, then the overview.

## Where the text comes from

The text is German and lives in `src/deck/help.ts`. The lists come from the code, so they cannot fall behind it:

- Keys: `ACTIONS` and `keysFor` in `src/deck/keys.ts` read the key map. Every key needs a label in `KEY_LABELS`. Every action needs a text in `ACTION_TEXT` (the type checks it).
- URL parameters: `URL_PARAMS` in `src/deck/options.ts` names them. `PARAM_TEXT` needs an example and a text for each (the type checks it).
- Features: `FEATURE_TEXT`, written by hand.
- Dev-only and internal parameters (`?curve=`, `?view=notes`) are not listed.

## Notes window

- `?` in the notes window opens the help of that window. It is not passed to the audience window, so it never shows on the projector (`FORWARDED` does not contain `help`).
- While the help of the notes window is open, no key reaches the audience window.

## Acceptance tests

- H1. The button and a closed dialog exist at the start.
- H2. `?` and the button open and close the dialog. A click beside the card closes it.
- H3. `Escape` closes the help before the overview.
- H4. While the help is open, navigation, overview and notes keys do nothing.
- H5. Every key, action, URL parameter and feature shows in the dialog.
- H6. `?` in the notes window opens only the help of the notes window.
