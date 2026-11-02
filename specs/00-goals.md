# 00 Goals

Status: approved.
Source of truth for slide content: `notes/slides.md`.

## Purpose

This project is a workshop deck about Diffie-Hellman key exchange.
The deck teaches with school maths and real numbers.
The deck uses no analogies except the postcard (slide 3) and the billiard table (slide 17).
The post-quantum part (slides after 17) uses no analogies at all. It uses small maths models.

## Goals

- G1. The slide order is fixed. The original walkthrough has 20 slides (see `notes/slides.md`).
  The author lifted the limit of 20 slides for the post-quantum part (G25).
  The slides of that part sit between slide 17 and the closing slides.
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
- G15. The deck needs no third-party host at runtime (fonts, formulas and pictures are local).
- G16. The repository has `flake.nix`, `.envrc`, `Taskfile.yml`. `task check` and `task test` exist (ADR 0002).
- G23. The overview (`m`) shows a thumbnail grid of all slides, see `01-navigation.md`.
- G24. Style, theme and layout are separated from slide logic, so slides can be restyled later (see `11-design.md`).
- G17. Entropy claim on slide 8: removed (author decision). Slide 8 (period) and slide 17 (modulo view) now show the point instead of claiming it.
- G18. Slide 2 step 13 shows "7626 + 60811 = 68437" (author decision; the short variant is gone).
- G19. Replace the intro pictures with one stylised set (client, shop, hacker, agent, M, Blofeld, code book). Done: transparent WebP illustrations in one flat style on a light card (see `08-intro.md`). The old photos are removed.
- G20. New neutral screenshot for slide 3: replaced by a staged HTTP request in text (see `04-static-slides.md`).
- G21. Real modular arithmetic on slide 8 (BigInt) and fix of `17 + x mod 97`.
- G22. A second language is prepared: one text file per slide and language, `?lang=` selects it. Only German exists.
- G25. A post-quantum part explains one method (learning with errors, the idea of ML-KEM) with small numbers. See `14-pq-model.md` and `15-pq-slides.md`.
- G26. The audience of that part does not know matrices. Tools are taught on their own slides first (equations, the ring, adding equations).
- G27. The post-quantum part has an optional group activity on paper. See `16-pq-activity.md`.
- G28. The model of that part is exact and tested. Slides quote numbers that the tests check.

## Tooling decisions

See `06-build.md`.

## Non-goals

- No PDF or PPTX export.
- No author name, no date on any slide.
- No change to the order of the original 20 slides.
- No offline use of the calculator is required beyond what a static page gives.
- The license slide is not required (author decision).

## Language rules

- Code, comments, specs and dev artefacts: English.
- Slide content and narration: German.

