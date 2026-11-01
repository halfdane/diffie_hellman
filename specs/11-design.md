# 11 Design: themes and typography

Status: approved.

## Tone

- Sober and clear, but not cold (author decision).
- Backgrounds are slightly warm (`#fbfaf7` light, `#171614` dark), not pure white or pure black. Pure white glares on projectors, pure black blooms on screenshare.
- Nothing decorative that competes with the content.

## Themes

- Light and dark. The default follows the system setting.
- Key `t` switches to the other theme, starting from the system setting (`src/deck/theme.ts`). It sets `data-theme` on `<html>`. There is no URL parameter (author decision). The choice is not stored.
- The notes window follows the deck window (channel message `theme`, also sent on `hello`).
- The calculator has no `t` key, because its fields take text input. It has a switch button instead (see below).
- The change is announced to screen readers.
- Canvas slides repaint on a change (`onThemeChange`). SVG and CSS follow by themselves.

## Colour tokens (`src/theme/tokens.css`)

- Every colour token is `light-dark(light, dark)` or an alias of one. The used value follows `color-scheme`, which `data-theme` sets.
- Roles: `--bg`, `--surface`, `--text`, `--text-muted`, `--line`, `--accent-a` (me / Alice, blue), `--accent-b` (X / Bob, orange), plot aliases (`--plot-dot`, `--plot-probe`, `--plot-axis`, `--plot-curve`, `--mark-a`, `--mark-b`), calculator fields (`--field-public-*`, `--field-secret-*`), post-quantum part (`--pq-1` bluish green, `--pq-2` reddish purple: two classes of dots and zones, always with a second cue such as shape or label).
- Accents come from the Okabe-Ito palette, darkened in light mode for contrast. Blue and orange differ in hue, not in brightness. This is fine because meaning never depends on colour alone.
- Contrast, checked by `tests/tokens.test.ts` in both themes: text 7:1, coloured text 4.5:1, graphics and borders 3:1.
- Canvas code reads tokens through a hidden probe element (`themeColor`), because `light-dark()` only resolves when applied to a property.
- Formulas mark the two parties with `[a:...]` and `[b:...]`, styled by `--accent-a` and `--accent-b`.

## Typography

- Font: Atkinson Hyperlegible Next (OFL), bundled locally (`@fontsource-variable/atkinson-hyperlegible-next`), with italics. Chosen for legibility: clear 0/O and 1/l/I, which matters because participants read numbers aloud and type them. The zero is slashed.
- Formulas are set in the text font, not with KaTeX (author decision: the contrast to the text was too strong). See "Formula markup" below.
- Type scale in stage pixels (the stage is 1280 x 720 and scaled as a whole). The sizes follow the classic typographic scale (24, 32, 40, 44, 72, 144 = 2 x 72), so 144 rather than 150:

| Token | Size | Use |
|---|---|---|
| `--text-small` | 24 px | references, legends |
| `--text-body` | 32 px | body text, bullets, formula lines |
| `--text-lead` | 40 px | subheadings, the moving numbers on slide 2 |
| `--text-h2` | 44 px | slide headings |
| `--text-quote` | 44 px | the quote on slide 4 (author decision) |
| `--text-h1` | 72 px | section and closing slides |
| `--text-display` | 144 px | the big formula of slides 5, 9 and 13 (`--text-formula`) and the title of slide 1 |

- Line height `--leading` 1.35, headings 1.15.
- Slide headings and lists are styled once in `src/theme/base.css` (`.deck-slide h1`, `h2`, `h3`, lists). Slides do not set their own sizes.
- Notes below the slide, the notes window and the calculator are not on the stage. They use screen sizes in `rem`.

## Formula markup (`src/slides/formula-markup.ts`)

The formulas of this workshop are simple, so a small markup in the text files replaces TeX:

| Markup | Result |
|---|---|
| `g^a`, `2^10`, `3^{4 * 5}` | exponent: a letter run, a number, or a `{group}` |
| `8^2^4` | chained exponents nest right to left: `8<sup>2<sup>4</sup></sup>` |
| `ZZ_{/11}` | subscript; `ZZ` is a bold Z (the font has no double-struck Z) |
| `8 * 8` | centred multiplication dot |
| `mod` | an operator word. All letters are upright, like the text (author decision: no italics in formulas) |
| `[a:4]`, `[b:5]` | the two parties, in accent A and B |
| `->` | stays as typed for now (the font has no arrow, author decision) |

- Everything else is text, never HTML. Broken markup never throws.
- Each formula has `role="img"` and an `aria-label` in words ("g hoch a mod p"). The spoken words are German for now.
- KaTeX is gone. The build is about 1 MB smaller.
- A test checks that no raw markup reaches a slide.

## Theme switch in the calculator

- A button "Dunkles Design" in the header, `aria-pressed` while dark. Starts with the system setting, not stored.
- The pressed state also shows as a filled dot, so it does not rely on colour.

## Rules (tests)

- Slide CSS takes colours from tokens: no hex values, no system colour keywords (`tests/css-rules.test.ts`). The same holds for the deck and the calculator CSS.
- Slide code contains no colour literals and no `\textcolor`.
- Slide CSS takes font sizes from the type scale, or relative `em` values. SVG labels set `font-size` as an attribute in viewBox units.
- A one-off browser check (not part of `task test`) showed that every step of every slide fits the stage in both themes, at 1280 x 720, 1280 x 800 and 1024 x 768.

## Changes made for the bigger type

- Slide 7: the clock is 470 px instead of 560 px, so it fits under the two headings.
- Slides 6, 10, 11: formula lines use tighter margins.
- Slide 15: the two form pictures get a fixed height (they were never sized before and stuck out of the stage).
- Slide 20: the references use the small size and long URLs may break.
- Overview thumbnails now carry the slide class, so they look exactly like the slides (they had no padding before).


## Layout (first pass)

- Title, section and closing slides (1, 16, 18, 19) are one centred heading. Slide 1 uses the display size, the others `--text-h1`.
- Slide 14: the links on the left, the QR code on the right (380 px). URLs never break, because participants type them. The QR code keeps a white quiet zone in both themes (`--qr-bg`), so phones can scan it from the dark theme too.
- Slide 8: dots are 6 logical units (4.5 px on the stage) instead of 4.
- Notes below the slide take 30 % of the window height by default (`NOTES_SHARE` in `src/deck/deck.ts`), and can be dragged between 15 % and 60 % (see `03-notes.md`). The stage is fitted into the rest, so the notes never cover the slide.
- Overview thumbnails scale to the width of their cell, also when the window changes size.
- Slide 12 is stretched over the full content height: the equation in `--text-h1`, names in `--text-lead`, formulas in `--text-h2`, three rows of 120 px. The flight is unchanged (it moves by one cell).
- Kept as they are (author decisions): the formula label in the middle of the plot on slide 8; headings on the left and centred formula lines on slides 6, 10 and 11.

- Slide 2: pictograms are 160 px, code books 120 px (see `08-intro.md`).
