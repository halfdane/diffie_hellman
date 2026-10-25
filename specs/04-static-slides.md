# 04 Static slides (steps revealed by content only)

Status: draft, awaiting author review.
Texts and narration come verbatim from `notes/slides.md`. This file fixes ids, slots and behaviour.

## Reusable building blocks

| Block | File | Slots | Steps |
|---|---|---|---|
| Heading | `src/slides/heading.ts` | `heading` | `main` |
| Formula | `src/slides/formula.ts` | `formula` (KaTeX) | `main` |
| Reveal lines | `src/slides/reveal-lines.ts` | `heading`, `subheading`, `line` (KaTeX) | first id is the intro, each further id reveals one line |

## Slides

| # | Id | Block | Step ids |
|---|---|---|---|
| 1 | `title` | heading | `main` |
| 3 | `situation` | own | `intro`, `plaintext`, `screenshot`, `same-key`, `other-ways`, `scope` |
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

Missing (animations, own specs later): 2 `intro`, 8 `exponential`, 12 `commutative-2`, 17 `elliptic`.

## Slide 7: modulo clock

- Id `modulo-clock`, steps `clock`, `hl-7`, `hl-8`, `hl-9`, `hl-10`, `hl-0`, `hl-1` (7 states).
- Eleven residues in clockwise order from 3 o'clock: 2 3 4 5 6 7 8 9 10 0 1. The top gap lies between 10 and 0, like a classic clock.
- The positions are computed in code (no hand-written rotation classes).
- Exactly one residue is highlighted per step after the first. The last highlight (1) stays and has no narration (author: the highlight "keeps running" while the talk moves on).
- The highlight is marked with border, bold weight, background and `aria-current`, not by colour alone.
- Center label is a KaTeX slot (`center`), kept as the author's `\mathbb Z_{/ 11}`.
- Not decided: a visible "18 mod 11 = 7" label per step.

## Decisions applied

- Slide 3: the Wireshark screenshot is a placeholder box with an accessible label until a new, neutral screenshot exists (G20).
- Slide 4: spelling "Hellman". The word "Trapdoor" is not used.
- Slide 5, 9, 13: three slides, one block. Titles in the overview differ: "Die Formel", "Die Formel (Einwegfunktion)", "Die Formel (gemeinsamer Schlüssel)". These titles are new and can be changed.
- Slide 9 carries the sentence that leads into slide 10 ("Nachdem wir uns mit dem modulo-Teil ... beschäftigt haben").
- Slide 11: lines use bracketed powers, `(8^2)^4` and `(8^4)^2`, instead of the old `8^{2^4}`. Reason: the old form reads as 8^(2^4). Author said the old form is acceptable. Revert in `de.ts` if the old look is wanted.
- Slide 13: the "modulo and commutativity" remark is an `aside`.
- Slide 14: the URL is the old GitHub Pages URL. It changes with the hosting decision.
- Slide 15: two images stand in for the live windows. The stage directions (two prepared windows, the Man-in-the-Middle option) are in `cue`. The closing "never roll your own crypto" is part of the narration.
- Slide 20: the licence block is dropped (author decision). Link data lives in `slide.ts`, group labels in the text file.
- Slide 15's `aside` records that the workshop does not rely on primes.

## Acceptance tests

- S1. The 15 existing slides appear in the fixed order.
- S2. Reveal slides show one more line per step.
- S3. Every image has non-empty alt text.
- S4. Formula slides render KaTeX.
