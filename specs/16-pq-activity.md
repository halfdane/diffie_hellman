# 16 Post-quantum part: group activity

Status: implemented as slide `pq-selfdo`. Optional. The author may remove it.

## Idea

- The group plays Bob. The presenter plays Alice.
- Participants use paper and a pen. They need no calculator and no device.
- Alice's four public equations are on the slide (the same as on `pq-alice`).

## Steps for a participant

1. Pick two or three of the equations.
2. Add them: the numbers before x, the numbers before y and the right sides.
3. If a sum is 97 or more, subtract 97.
4. Think of a bit, 0 or 1. With a 1, add 48 to the right side. Subtract 97 again if needed.
5. Say three numbers: before x, before y and the right side. Keep the bit secret.

## Steps for the presenter

- Press the key for the next step. The slide shows a decoder.
- Click into the first field. Type the three numbers.
- The decoder shows the difference and the bit. The ring shows the pointer.
- Ask the participant if the bit is right.
- If it is not right, look for a mistake in the adding. The method is not wrong.
- Click on the background to give the keys back to the deck.

## Why it is simple

- Only additions of numbers up to 96. Subtracting 97 is the only modulo step.
- Participants who prefer a screen use the Bob form.
- The participant never sees the secret `x` and `y`.
- The whole round fits on a small note.
- It works with any group size. One participant is enough.

## Decoder behaviour

- Three fields: number before x, number before y, right side.
- Every field has a visible label and `inputmode="numeric"`.
- Spaces in a number are allowed.
- A number of 97 or more is reduced modulo 97.
- Empty or wrong input shows a hint. It never throws.
- The result is announced with `aria-live="polite"`.
- Keys in a field stay in the field (see `01-navigation.md`).

## The Bob form (`bob.html`)

Status: implemented. A page of its own, like `calc.html`. Participants may use it instead of paper.
Code: `src/bob/` (`form.ts`, `text.ts`, `de.ts`, `bob.css`). The maths is `bobWork` in `src/math/lwe.ts`.
The page has no state and sends nothing to a server.

Layout, from top to bottom:

1. Alice's four equations, each with a checkbox. The block is green with a solid edge and the tag "öffentlich".
2. The bit: two radio buttons, 0 and 1. The block is red with a double edge and the tag "geheim".
3. The calculation in small type, like on slide 33:
   - The three column sums with every term written out, for example `31 + 45 + 8 = 84`.
   - `mod 97 = ...` only where a sum is 97 or more.
   - For bit 1 the line `76 + 48 = 124, mod 97 = 27`. For bit 0 the line "nichts dazu".
4. The three numbers for Alice: big and bold, in three boxes with the labels "Zahl vor x", "Zahl vor y" and "rechte Seite". Green, solid edge, tag "öffentlich".

Rules:

- A status line says what is missing: "Wähle mindestens eine Gleichung." or "Wähle dein Bit."
- The numbers stay empty until at least one row and a bit are chosen.
- Any choice of one to four rows works. Alice reads the right bit every time (a test checks all choices).
- A button "Neu anfangen" clears all choices.
- The theme follows the system. A switch button sets light or dark. Nothing is stored.
- The page address is `bob.html` next to `index.html`. Slide 35 names it. A test checks the build input.
- There is no QR code yet. The author can add one next to the one of slide 14.

The presenter plays Alice with the decoder on slide 35, step 2. It takes the three numbers and shows the bit. This is the "error correction" moment: the presenter says which bit the participant chose.

## Variants the author can try

- Two groups: one group builds the equation, the other reads it with the presenter's help.
- A second round with a new bit, to show that the equations do not change.
- A printed card with the four equations, for participants without a view of the screen.
- The Bob form could get an Alice mode with the decoder. This is not planned.

## Tests

- `tests/pq-slides.test.ts`, section `pq-selfdo`.
