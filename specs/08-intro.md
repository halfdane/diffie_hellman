# 08 Slide 2: intro (shopping on the internet)

Status: draft, awaiting author review.
Replaces the old canvas animation `intro.js`.

## Behaviour

- 21 steps. Narration per step is in `src/slides/intro/de.ts` (verbatim from the author). The old code had 20; the author's pauses give 21.
- The slide is plain DOM and CSS, not a canvas. Pictures are inline SVG pictograms (`src/slides/intro/pictures.ts`) with `role="img"` and an accessible name. Numbers are text, so screen readers and the notes can read them.
- All behaviour is a table of changes per step in `src/slides/intro/model.ts` (`CHANGES`). A step lists only what is new. Scenes are built by applying the changes in order, so `sceneAt(step)` is pure and independent of history.
- Appearance and motion come from data attributes (`data-shown`, `data-pos`, `data-cast`, `data-snap`) and CSS transitions. A moving number slides because its `data-pos` changes.
- The two scene changes (steps `client`, `agent` and `present`) replace everything at once without sliding (`data-snap`).
- `prefers-reduced-motion` turns the transitions off.

## Story

1. Plain internet: client, shop (eBay), the secret 7626, the line, a tap point and a listener (hacker). The secret goes to the shop, and a copy goes to the hacker.
2. Agent story: agent, headquarters (M), the villain (Blofeld) and a code book on both sides. The sum 7626 + 60811 travels as 68437. The villain gets 68437, headquarters subtracts and reads 7626.
3. Back in the present: no code book from the shop. A key is needed: `7626 + Key` on one side, `Key` on the other. The key must not travel the wire.

## Decisions applied

- Step `sum` shows `7626 + 60811 = 68437` (author decision). The short variant was removed.
- A copy splits off the original only where the model says so (`split`, the two leaks to the listener): it appears exactly where the original is, without fading, and then moves to its target. Any other copy appears in its own place and does not move. In particular the key on the shop side (step `key`) appears there: it does not travel the wire (author decision, it was a bug). Both positions use the same box width and alignment, so only left and top change. The render code writes the start state, forces a layout, and then writes the target.
- Pictures are own pictograms, one per role (`client`, `shop`, `hacker`, `agent`, `hq`, `villain`, `codebook`), 160 px (code books 120 px). Roles are recognisable by props: the cart, the shop sign, the balaclava in front of a green glow, the tuxedo with bow tie and the pistol raised beside the face (after a reference picture from the author), M behind a desk with his initial, the bald villain with high collar and a cat. The old photos and logos are gone, so no licence question remains.
- The pictograms always use the light-theme colours, also in the dark theme, on a light card with round corners (author decision: dark colours were not readable). In the light theme the card equals the background.
- The shop sign shows a word from the language file (`shopSign`, "otto.de"), not a logo.
- In the old code the code books stayed visible during the return to the present until their own step. This is kept (`present` shows them, `no-codebooks` removes them).
- The old code had hard-coded numbers in the sequence. The numbers now live in the text file.

## Not decided

- Final look: sizes, spacing, colours of the line (design phase).
- The film role names in the text: agent, headquarters and villain are used in the alt texts, and the narration says "James Bond", "M" and "Blofeld".

## Tests

- Structural model rules (`tests/intro.test.ts`): purity, clamping, cast change only at a snap, no message without a client, and so on.
- The invariants from `06-build.md` cover render, history independence, class prefixes and notes.
