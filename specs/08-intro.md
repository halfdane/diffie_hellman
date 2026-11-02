# 08 Slide 2: intro (shopping on the internet)

Status: approved.
Replaces the old canvas animation `intro.js`.

## Behaviour

- 21 steps. Narration per step is in `src/slides/intro/de.ts` (verbatim from the author). The old code had 20; the author's pauses give 21.
- The slide is plain DOM and CSS, not a canvas. Pictures are `<img>` elements (`src/slides/intro/pictures.ts`) with an alt text. Numbers are text, so screen readers and the notes can read them.
- All behaviour is a table of changes per step in `src/slides/intro/model.ts` (`CHANGES`). A step lists only what is new. Scenes are built by applying the changes in order, so `sceneAt(step)` is pure and independent of history.
- Appearance and motion come from data attributes (`data-shown`, `data-pos`, `data-cast`, `data-snap`) and CSS transitions. A moving number slides because its `data-pos` changes.
- The two scene changes (steps `client`, `agent` and `present`) replace everything at once without sliding (`data-snap`).
- `prefers-reduced-motion` turns the transitions off.

## Story

1. Plain internet: client, shop (`{shop}`, default ebay), the secret 7626, the line, a tap point and a listener (hacker). The secret goes to the shop, and a copy goes to the hacker.
2. Agent story: agent, headquarters (M), the villain (Blofeld) and a code book on both sides. The sum 7626 + 60811 travels as 68437. The villain gets 68437, headquarters subtracts and reads 7626.
3. Back in the present: no code book from the shop. A key is needed: `7626 + Key` on one side, `Key` on the other. The key must not travel the wire.

## Decisions applied

- Step `sum` shows `7626 + 60811 = 68437` (author decision). The short variant was removed.
- A copy splits off the original only where the model says so (`split`, the two leaks to the listener): it appears exactly where the original is, without fading, and then moves to its target. Any other copy appears in its own place and does not move. In particular the key on the shop side (step `key`) appears there: it does not travel the wire (author decision, it was a bug). Both positions use the same box width and alignment, so only left and top change. The render code writes the start state, forces a layout, and then writes the target.
- Pictures are illustrations in a flat vector style, one per role (`client`, `shop`, `hacker`, `agent`, `hq`, `villain`, `codebook`), 160 px (code books 120 px). They are WebP files with a transparent background in `public/img/intro/<style>/`, 480 x 480 px, and every figure stands on the same bottom line. Roles are recognisable by props: the cart, the shop with an empty sign, the balaclava and the laptop, the tuxedo with the pistol, M behind a desk with a name plate, the bald villain with a cat in an armchair, an open code booklet with a pencil. The old photos and logos are gone.
- There are two drawing styles, each with all seven files: `kurzgesagt` (default) and `southpark` (cut-out paper look).
- `?style=kurzgesagt|southpark` picks the style. An unknown value gives the default.
- The option reaches the slide through the placeholder `{style}` in the slot `pictureStyle` (`intro/de.ts`).
- A new style needs a folder with the seven files and an entry in `PICTURE_STYLES` (`src/deck/options.ts`). A test checks that every file exists.
- The sign board sits in another place in each style. `slide.css` has one rule per style for the sign text (`data-style`).
- The illustrations were made with an image model. The background was removed by a chroma key (green, or magenta for the hacker). The source images are not part of the repository.
- The pictures always sit on a light card with round corners, also in the dark theme (author decision: dark colours were not readable). In the light theme the card equals the background.
- The shop sign shows a word from the language file (`shopSign`, "otto.de"), not a logo. The image holds an empty board. The text is an HTML element on top of it (`intro-pic-sign`), hidden from screen readers because the alt text already names the sign.
- In the old code the code books stayed visible during the return to the present until their own step. This is kept (`present` shows them, `no-codebooks` removes them).
- The old code had hard-coded numbers in the sequence. The numbers now live in the text file.

## Notes

- The film roles are named "agent", "headquarters" and "villain" in the alt texts. The narration says "James Bond", "M" and "Blofeld".

## Tests

- Structural model rules (`tests/intro.test.ts`): purity, clamping, cast change only at a snap, no message without a client, and so on.
- The invariants from `06-build.md` cover render, history independence, class prefixes and notes.
