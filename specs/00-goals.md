# 00 Goals

Status: approved.
Source of truth for slide content: `notes/slides.md`.

## Purpose

This project is a workshop deck about Diffie-Hellman key exchange.
The deck teaches with school maths and real numbers.
The deck uses no analogies except the postcard (slide 3) and the billiard table (slide 17).

## Goals

- G1. The slide order is fixed (20 slides, see `notes/slides.md`).
- G2. The deck runs in a browser. Output is static HTML, JS and CSS.
- G3. The deck is hosted on GitHub Pages.
- G4. Navigation never crashes and never reaches an undefined state (see `01-navigation.md`).
- G5. Every slide has a complete overview entry.
- G6. Arrow keys and clicker keys (PageUp, PageDown) navigate.
- G7. A light theme exists for projectors.
- G8. A dark theme exists for screenshare.
- G9. Meaning never depends on colour alone (red/green must have a second cue).
- G10. Speaker notes and self-learner text come from one source but are differentiated between `speak` and `read`
- G11. Notes can show below the content, in a second window, or not at all.
- G12. Content is stored per language. Only German is filled at first.
- G13. The maths code is tested (modPow, the slide 8 functions, the calculator).
- G14. The calculator uses native `BigInt` and no library.
- G15. The deck needs no third-party host at runtime (fonts, MathJax, images are local).
- G16. The repository has `flake.nix`, `.envrc`, `Taskfile.yml`. `task check` and `task test` exist (ADR 0002).
- G23. The overview (`m`) shows a thumbnail grid of all slides, see `01-navigation.md`.
- G24. Style, theme and layout are separated from slide logic, so slides can be restyled later. Design details are discussed later.
- G17. Entropy claim on slide 8: removed (author decision). Slide 8 (period) and slide 17 (modulo view) now show the point instead of claiming it.
- G18. Slide 2 step 13 renders with and without "= 68437". A config flag selects the variant. The author decides after seeing both.
- G19. Replace the intro pictures with a stylised SVG set (client, shop, hacker, agent, M, Blofeld, code book). Done in the layout and design phase (author decision). Roles are recognisable by props. Colours come from theme variables. Own artwork avoids licence questions. Until then the old pictures stay and `public/img/intro/SOURCES.md` records them.
- G20. New neutral screenshot for slide 3.
- G21. Real modular arithmetic on slide 8 (BigInt) and fix of `17 + x mod 97`.
- G22. Second language for slides, speaker notes and self-learner text should be prepared.

## Tooling decisions

See `06-build.md`.

## Non-goals

- No PDF or PPTX export.
- No author name, no date on any slide.
- No change to slide order. 
- No offline use of the calculator is required beyond what a static page gives.
- The license slide is not required (author decision).

## Language rules

- Code, comments, specs and dev artefacts: English.
- Slide content and narration: German.

