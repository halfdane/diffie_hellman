# 10 Calculator page (`calc.html`)

Status: approved.
Replaces the old `calc.html`. Same address, so the deck, the short URL and the QR code on slide 14 keep working once this branch becomes the main branch.

## Behaviour

- Second page of the Vite build: `calc.html` next to `index.html` (`vite.config.ts`, `pages`). A test guards this.
- Stateless: every output is a pure function of the inputs. Nothing is stored, nothing goes to a server. Several windows never interfere, so the man-in-the-middle game works with two extra windows.
- Key exchange fields, in page order: `g`, `p`, `a` (with dice buttons), `A` (computed), `B` (typed in from the partner), `K` (computed).
- Naive encryption: message -> encrypted message (computed), partner's encrypted message -> decrypted message (computed).
- Native `BigInt` and `modPow` from `src/math`. No library, no third-party host.
- Numbers are shown in groups of three digits ("12 345 678") so they are easy to read aloud. Typing regroups at once and keeps the caret after the same digit. Spaces in a typed number are allowed, so a grouped number can be pasted or typed as read.
- Invalid input never throws. A field explains the problem in words ("Bitte nur Ziffern eingeben.", "p darf nicht 0 sein."). A broken encrypted message is explained instead of shown as garbage. Without `K` the page asks for the key first instead of encrypting with nothing.
- Dice buttons append one random digit (`crypto.getRandomValues`, for the workshop only, not for security).
- Public and secret fields differ in colour, in the edge style (solid, double) and in a text tag ("öffentlich", "geheim"). Colour is never the only cue. The narration on slide 15 still says "green" and "red", and the default colours still match it.
- Every input has a label, a hint and an error line (`aria-describedby`). Errors are announced with `aria-live="polite"`. Number fields use `inputmode="numeric"` for phone keyboards.
- Light and dark follow the system setting. Colours come from `src/theme/tokens.css`, shared with the deck.

## Print view

- Printing `calc.html` gives the paper form (the old `DH-Form.odt` is gone, author decision).
- Only the key exchange is printed: the naive encryption, the dice and the theme switch are hidden. It fits one A4 page.
- It always prints in the light colours, and keeps the public and secret field colours (`print-color-adjust: exact`).
- Each section carries `data-section` (`exchange`, `cipher`), so print styles can pick them.

## Dice button

- A square button in the look of the fields, with the dice emoji (author's choice), a small roll on click, a focus ring, and no motion with `prefers-reduced-motion`.

## Embedded on slide 15

- `mountCalc(root, text, prefix, { embed: true })` renders only the fields with `section: "exchange"`, from the same field list, with the same logic and CSS (`src/calc/form.css`).
- No `<main>`, no page header, theme switch, intro, section heading or naive encryption.
- Page styles (body, page width, header, theme switch) are in `src/calc/page.css`, so the deck does not import them.
- `mountCalc` returns a function that removes the form and stops its listeners.
- The calculator words come from `calcText(lang)` (`src/calc/texts.ts`), shared by the page and the slide.
- Keys typed in a field stay in the field. The deck navigates again after the field loses focus (click on the background). No special clicker handling (author decision).

## Text

- German, in `src/calc/de.ts`. The shape is `CalcText` (`src/calc/text.ts`). A second language is one more file, selected with `?lang=`.
- The encryption heading says what the code does: XOR with numbers derived from `K`. It says that the scheme is naive and unsafe, and that real encryption needs much more, for example protection against side-channel attacks.
- `p` is called "Modulo-Zahl p", and the hint says that the workshop does not need a prime.

## Changes in shared code

- `parseNumber` accepts spaces between digits.
- `decrypt` returns language-neutral error codes (`odd-length`, `invalid-character`, `out-of-range`).
- Design tokens moved from `src/theme/base.css` to `src/theme/tokens.css`.

## Possible later

- The old repository had `domainparms.sh`, a script for the paper forms. Its finding: with random 4 to 5 digit numbers, a result is sometimes "strange" (equal to g, p or a, or below 10), which confuses participants. The script is gone. A hint in the calculator for strange results is a possible later feature, not planned.


## Tests

- `tests/calc-format.test.ts`: grouping, regrouping with caret, a random test that no digit is lost and the caret never crosses a digit.
- `tests/calc-page.test.ts`: A is computed, two partners agree (prime and non-prime `p`, grouped values read across), regrouping while typing, empty outputs until enough is known, errors appear and clear, the dice adds exactly one digit, encryption round trip between two partners, missing key, broken encrypted message, labels and tags for every field, read-only outputs, polite live regions.
- `tests/build.test.ts`: `calc.html` is a build input next to `index.html`.
