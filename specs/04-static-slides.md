# 04 Static slides (steps revealed by content only)

Status: draft, awaiting author review.
Texts and narration come verbatim from `notes/slides.md`. This file fixes ids, slots and behaviour.

## Reusable building blocks

| Block | File | Slots | Steps |
|---|---|---|---|
| Heading | `src/slides/heading.ts` | `heading` | `main` |
| Formula | `src/slides/formula.ts` | `formula` (formula markup) | `main` |
| Reveal lines | `src/slides/reveal-lines.ts` | `heading`, `subheading`, `line` (formula markup) | first id is the intro, each further id reveals one line |

## Slides

| # | Id | Block | Step ids |
|---|---|---|---|
| 1 | `title` | heading | `main` |
| 3 | `situation` | own | `intro`, `plaintext`, `request`, `decoded`, `same-key`, `other-ways`, `scope` |
| 4 | `basic-idea` | own | `intro`, `one-way`, `commutative` |
| 5 | `formula-parts` | formula | `main` |
| 6 | `modulo` | reveal lines | `intro`, `mod-4-3` .. `mod-8-3` |
| 9 | `formula-oneway` | formula | `main` |
| 10 | `power` | reveal lines | `intro`, `power-2`, `power-3`, `power-4` |
| 11 | `commutative-1` | reveal lines | `intro`, 7 line steps |
| 13 | `formula-commutative` | formula | `main` |
| 14 | `calculator` | own | `main` |
| 15 | `selfdo` | own | `main` |
| 16 | `elliptic-title` | heading | `main` |
| 18 | `thanks` | heading | `main` |
| 19 | `questions` | heading | `main` |
| 20 | `references` | own | `main` |

All 20 slides exist. The animated slides have their own specs: 2 (`08-intro.md`), 8 (`07-exponential.md`), 17 (`09-elliptic.md`).

## Slide 7: modulo clock

- Id `modulo-clock`, steps `clock`, `hl-7`, `hl-8`, `hl-9`, `hl-10`, `hl-0`, `hl-1` (7 states).
- Eleven residues in clockwise order from 3 o'clock: 2 3 4 5 6 7 8 9 10 0 1. The top gap lies between 10 and 0, like a classic clock.
- The positions are computed in code (no hand-written rotation classes).
- Exactly one residue is highlighted per step after the first. The last highlight (1) stays and has no narration (author: the highlight "keeps running" while the talk moves on).
- The highlight is marked with border, bold weight, background and `aria-current`, not by colour alone.
- Center label is a formula slot (`center`): `ZZ_{/11}`, a bold Z with the subscript /11.
- The calculation ("18 mod 11 = 7") is spoken only, not shown (author decision).

## Slide 12: Alice and Bob (commutative-2)

- Id `commutative-2`, steps `intro`, `heads`, `alice`, `bob`, `swap`, `result` (6 states).
- The intermediate steps `3^(4*5)` and `3^(5*4)` are dropped (author decision). The equation `(3^4)^5 = (3^5)^4` (without the multiplied exponent) shows on entry in step `intro`. Alice and Bob appear in the next step, and the equation does not move.
- Notation uses brackets: `(3^4)^5` (author agreed, will rework later).
- A visibility table in `slide.ts` (`VISIBLE`) defines which part shows at which step. It is the whole behaviour.
- The DOM is built once. Steps only change `data-shown` and `data-flown`. CSS transitions animate the flight in step `swap`. `render` stays idempotent and independent of history.
- In `swap` the received values start on the other side, one row up, and move to their place. In `result` they are replaced by the final values with `=` between.
- Colours: Okabe-Ito blue for Alice and orange for Bob (replaces blue and green). People are also labelled by text ("ALICE (4)", "BOB (5)") and by column.
- `prefers-reduced-motion` turns the transitions off.

## Decisions applied

- Slide 3: instead of the Wireshark screenshot, an HTTP login request is set as text (monospace, on a surface): request line, host and `Authorization: Basic ...`. One step later the Base64 is decoded to `jbond:goldfinger`. The Base64 is computed from the credentials in `de.ts`, so both always match (a test decodes the header). The request is staged, not a real capture (the cue says so). The author's narration of the old screenshot step is split over the two steps.
- Slide 4: spelling "Hellman". The word "Trapdoor" is not used. The quote looks like the original deck: a bar on the left, italic text, the two points appear one by one, and the author line stays at the bottom (it never moves).
- Slide 1: the title is set in the display size (144 px) and centred.
- Slide 5, 9, 13: three slides, one block. Titles in the overview differ: "Die Formel", "Die Formel (Einwegfunktion)", "Die Formel (gemeinsamer Schlüssel)". These titles are new and can be changed.
- Slide 9 carries the sentence that leads into slide 10 ("Nachdem wir uns mit dem modulo-Teil ... beschäftigt haben").
- Slide 11: lines use bracketed powers, `(8^2)^4` and `(8^4)^2`, instead of the old `8^{2^4}`. Reason: the old form reads as 8^(2^4). Author said the old form is acceptable. Revert in `de.ts` if the old look is wanted.
- Slide 13: the "modulo and commutativity" remark is an `aside`.
- Slide 14: the URL is the old GitHub Pages URL. It changes with the hosting decision.
- Slide 15: two live key exchange forms side by side, without a heading (author decision). They are the calculator form itself (`mountCalc` with `embed: true`): only the key exchange fields, without page header, theme switch, intro, section heading and naive encryption. The hint lines are hidden visually, but stay for screen readers. The form is drawn with `zoom: var(--selfdo-zoom)` (0.95, measured: 649 px at zoom 1, 624 px available). Both forms start empty on every visit. Each form is a `role="group"` named "Partner A" and "Partner B". The stage directions and the Man-in-the-Middle option stay in `cue` unchanged. The closing "never roll your own crypto" is part of the narration.
- Slide 20: the licence block is dropped (author decision). Link data lives in `slide.ts`, group labels in the text file.
- Slide 15's `aside` records that the workshop does not rely on primes.

## Acceptance tests

See the testing rules in `06-build.md`. This file pins no slide order, no step counts and no texts.
