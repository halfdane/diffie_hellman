# 06 Build, tooling and quality gates

Status: approved.

## Stack

- Language: TypeScript, strict mode. No UI framework.
- Bundler and dev server: Vite. Output is a static `dist/` for GitHub Pages.
- Package manager: pnpm, with a committed lockfile.
- Maths rendering: own small formula markup in the text font (`src/slides/formula-markup.ts`). No KaTeX.
- Graphs:
  - Slide 8 (exponential): own canvas or SVG code. Reason: discrete integer points, zoom and highlight lines. JSXGraph fits continuous functions.
  - Slide 17 (elliptic): own SVG code (author decision; JSXGraph was the fallback and was not needed).
- Lint and format: Biome.
- Unit tests: Vitest.
- Node: 22 (from `flake.nix`).

## Test strategy

- Pure logic first: navigation state machine, `modPow`, slide 8 functions, calculator, cipher.
- DOM tests run in Vitest with happy-dom where needed.
- A real browser is the last resort. Use it only for what a DOM stub cannot show (real layout, canvas pixels, JSXGraph).
- Browser tests are few smoke tests. They run in `task test`, not in `task check`.
- No browser tests for logic that can run without one.
- Tests check logic and invariants, not content. Texts, step counts and slide order change freely without touching a test.
- Invariants run over every slide automatically (render every step, history independence, class prefixes, alt text, disposal). A new slide is covered without test work.
- A test of one slide's behaviour is allowed when it states a structural rule (for example: one highlight at a time, nothing replays backwards). It addresses parts by data attribute or class, never by step number or text.

## Tasks (ADR 0002)

| Task | Content |
|---|---|
| `check` | install (skipped when unchanged), `biome check`, `tsc --noEmit` (strict, with `noUnusedLocals` and `noUnusedParameters`) |
| `test` | `check`, then Vitest |
| `dev` | Vite dev server |
| `build` | Vite build into `dist/` |
| `install` | `pnpm install --frozen-lockfile`, with `sources` and `generates` so it is skipped when nothing changed |

- `test` runs `check` first as a sequential step.

## Environment

- `flake.nix` provides `go-task`, `nodejs_22`, `pnpm`, `biome`, `typescript-language-server`.
- `.envrc` contains `use flake`.
- The flake provides the toolchain. Project dependencies come from `pnpm install`.
- Browser test tooling is added to the flake only when the first browser test exists.

## Repository layout

```
index.html        the deck
calc.html         the calculator (must stay next to index.html)
bob.html          the Bob form of the post-quantum part (next to index.html, see 16-pq-activity.md)
specs/            specs, source of truth for behaviour
notes/            walkthrough notes from the author (input for content), plus assets kept for reference
src/
  deck/           navigation, stage scaling, overview, notes, notes window
  slides/<id>/    slide.ts (steps, drawing) and de.ts (text), one folder per slide
  slides/         shared slide blocks (heading, formula, reveal lines, canvas, animation helpers)
  calc/           calculator page
  bob/            Bob form page
  content/        text types and the note renderer
  math/           modPow, calculator, toy cipher, the LWE toy model (lwe.ts)
  theme/          design tokens and base CSS
public/           static assets (pictures, printable form)
tests/
```

## CI and deploy

- GitHub Actions run `task check` and `task test`, then deploy `dist/` to GitHub Pages.
- CI config is not part of the first scaffold. The team owns it.

## Branch and release

- Work happens on `redesign`. `master` stays untouched until the work is done.
- Then `redesign` replaces `master`.
- Note: team ADR 0005 prefers trunk-based development. This private project deliberately deviates for the rewrite.

## Browser checks

- There are no browser tests in `task test`. Layout, animation and two-window behaviour were checked by hand and with one-off headless Chromium scripts (not part of the repository).

## CSS conventions

- Deck-owned classes (stage, overview, notes) start with `deck-`. The calculator form keeps its `calc-` classes on slide 15, as a shared block.
- Slide classes start with the slide id: `modulo-clock-mod`, `situation-plaintext`. Shared blocks use their block name: `reveal-line`, `formula-display`.
- The post-quantum slides share blocks that start with `pq-` (`pq-part`, `pq-root`, `pq-eq`, `pq-num`, `pq-swap`, `pq-box`, `pq-tag`, `pq-chip`, `pq-ring`, `pq-compare`, `pq-sym`). The test lists them.
- Rules for `<p>` and `<h3>` in slide CSS: `.deck-slide p` and `.deck-slide h3` set margins and sizes. A slide rule needs the prefix `.pq-root` to win.
- Each slide that needs CSS has `slide.css` in its folder, imported from `slide.ts`. Shared blocks have their own CSS file next to the block.
- Every slide host carries `data-slide="<id>"`. Slide CSS may use it as a scope.
- State is expressed with attributes (`aria-current`, `data-*`), not with generic state classes like `highlight`.
- A test checks that every class a slide renders has an allowed prefix.
- Themes (light, dark) restyle slides through these stable class names and `data-slide`. CSS Modules are not used for that reason.
- Colours and font sizes come from design tokens only (see `11-design.md`). Tests enforce it.

## Stage and scaling

- Every slide is laid out in one design size, 1280x720 stage pixels (`src/deck/stage.ts`).
- The stage is scaled as a whole to the window with `transform: scale()` and centred (letterbox). Slides never see the window size.
- Slide CSS uses stage pixels or `rem`. It uses no viewport units (`vh`, `vw`, ...) and no width or height media queries. A test enforces this (`tests/css-rules.test.ts`). `prefers-reduced-motion` and colour-scheme queries are allowed.
- The scale is published as the CSS variable `--stage-scale` and as the event `deck:stage-scale`.
- Canvas slides use `sharpCanvas` (`src/slides/canvas.ts`) so the drawing stays sharp at any scale and pixel density.
- Colours that canvas or SVG code needs come from CSS variables (for example `--plot-dot`), never from literals in code. The variables are set in `src/theme/base.css` per colour scheme. Real palettes come with the design phase.

## Dead code

- `tsc` rejects unused locals, imports and parameters (`tsconfig.json`), so `task check` catches them.
- tokensave `dead_code` (branch `redesign` tracked) does not resolve TypeScript imports in this project: it reports used functions such as `encrypt` or `mountCalc` as dead. It is not useful as a gate here.
- A one-off check of exports against all other files found three unused exports (`MAX_JUMPS`, `TEXT_KEYS`, `ALT_KEYS`). They are removed. Types that are part of an exported signature stay exported.
