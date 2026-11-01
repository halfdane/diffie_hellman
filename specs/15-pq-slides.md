# 15 Post-quantum part: slides

Status: implemented. The author reviews and adapts.
Position: after slide 17 (elliptic curve) and before the closing slides.
The count of 20 slides applies to the original walkthrough only (see `00-goals.md`).

## Structure

Each slide is a folder `src/slides/<id>/` with `slide.ts` and `de.ts`.
Most slides use `partsSlide` (`src/slides/pq-parts.ts`).
The DOM is built once. A step sets `data-shown` on named parts. CSS fades the parts.
The root has `data-step` with the step id.
A slide that names a part in a step but never builds it throws when it is created.

Shared code:

- `src/slides/pq-parts.ts`: `partsSlide`, `equationRow`, `box`, `num`, `signed`.
- `src/slides/pq-ring.ts`: the ring of residues as SVG.
- `src/slides/pq-canvas.ts`: a sharp canvas that follows the theme.
- `src/slides/pq-grid.ts`: drawing helpers for the 97 x 97 field.
- `src/slides/pq-compare.ts`: the comparison table.
- `src/slides/pq-blocks.css`: shared styles. Shared classes start with `pq-`.
- `src/slides/pq-words-de.ts`: words that several slides share ("öffentlich", "geheim").

## Block A: why

| Slide | Steps | Content |
|---|---|---|
| `pq-title` | 1 | Heading: "Und wenn es Quantencomputer gibt?". |
| `pq-harvest` | 3 | Three cards with arrows: today, later, then. Recorded traffic is read later. |
| `pq-stripes` | 4 | A 96 x 96 field. Cells with equal values form stripes. |
| `pq-bridge` | 3 | The old one-way function falls. A new one is needed. |

`pq-stripes` steps:

1. `field`: the empty field and the formula.
2. `paint`: the cells are painted from the top. The paint runs 1.8 seconds on the forward step only.
3. `direction`: a dashed line follows one stripe.
4. `other`: another secret, another direction.

## Block B: tools

| Slide | Steps | Content |
|---|---|---|
| `pq-eq-real` | 3 | `2x + y = 15` and `x + y = 11` on a grid of whole numbers. The lines meet in (4, 7). |
| `pq-eq-mod` | 4 | The same modulo 97 on a 97 x 97 field. Each equation marks 97 cells. |
| `pq-distance` | 4 | The ring. Near 0 (up to 5 away), near 48, two zones. |
| `pq-add` | 4 | Two true equations add up to a true equation. Reduce modulo 97. Check. |

## Block C: the hard problem

| Slide | Steps | Content |
|---|---|---|
| `pq-error` | 6 | Four exact equations. Then one error per step, from the top equation down. Then only the numbers are visible. |
| `pq-candidates` | 5 | The pairs that fit: 9 409, 1 067, 121, 14, 4. Four pairs fit equally well: the error makes the secret unclear. Removed pairs fade out in 0.9 seconds. |
| `pq-scale` | 5 | 2, 3, 10 and 256 unknowns. A note says that 2 is far too few. |

## Block D: the method

| Slide | Steps | Content |
|---|---|---|
| `pq-overview` | 5 | Alice, wire, Bob. Three steps from top to bottom. |
| `pq-alice` | 5 | Secret, four rows, exact right sides, errors, public frame. |
| `pq-combine` | 5 | Bob picks rows, adds them, reduces, sees the errors add up. |
| `pq-hide` | 5 | Bob adds 0 or 48 to the right side. Both cases are shown side by side. |
| `pq-decode` | 5 | Alice puts in x and y. The ring shows the difference. |
| `pq-key` | 10 | Eight rounds, one per step, then the wire and the key. A ring on the right shows the difference of the round as a pointer and the value that Bob aimed at as a dot. The pointer glides from round to round. The bit columns are bold. |
| `pq-selfdo` | 2 | Group activity and decoder (see `16-pq-activity.md`). |

Colours and shapes:

- Public things: green, solid edge, tag "öffentlich".
- Secret things: red, double edge, tag "geheim".
- Alice is blue and Bob is orange, through the formula markup `[a:...]` and `[b:...]`.
- Equation 1 uses green circles. Equation 2 uses purple squares. The colours are `--pq-1` and `--pq-2`.
- Zone 0 is green with a solid edge. Zone 1 is purple with a dashed edge. Both have a text label.
- An error is a small dashed pill in muted text.

## Block E: placing the method

| Slide | Steps | Content |
|---|---|---|
| `pq-real` | 3 | Mini method next to ML-KEM-768. Bars for the sizes. A note on blocks of 256 numbers. |

## Content rules

- Slide texts are German. Code and specs are English.
- `speak` holds bullet points with **bold** key words. It is not a script.
- `read` is prose for the self-learner.
- `cue` holds stage directions. `aside` is not used here.
- Formulas in plain text slots use the formula markup. A text slot never holds `^`, braces or `[a:`.
- Animations are CSS transitions between parts, or short canvas animations (stripes, candidates).
- `prefers-reduced-motion` turns the animations off.
- Every step has a well-defined end state. `render(step)` after any history gives the same picture.

## Open points for the author

- `pq-selfdo` is optional.
- ML-KEM and its sizes follow FIPS 203 (ML-KEM-768).

## Tests

- `tests/lwe.test.ts`: the model, all numbers that the texts quote, candidates, stripes, typed numbers.
- `tests/pq-slides.test.ts`: structure of the pq block, the ring, the candidate counter, the key table, the decoder.
- The generic invariants of `tests/slide-invariants.test.ts` cover every pq slide: render of every step, same DOM after any history, class prefixes, no raw markup, no dashes.
- `tests/tokens.test.ts`: contrast of `--pq-1` and `--pq-2` in both themes.
- Layout and animation were checked by hand in headless Chromium, light theme only.
