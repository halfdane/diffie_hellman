# Development

The deck and the calculator are static pages built with Vite and TypeScript.
They run in any current browser and need no server and no third-party host at runtime.

## Setup

1. Install Nix with flakes enabled.
2. Run `direnv allow` once, or start a shell with `nix develop`.
3. The shell prints the main commands.

## Commands

| Command | Purpose |
|---|---|
| `task dev` | Start the dev server (deck on `/`, calculator on `/calc.html`, Bob form on `/bob.html`). |
| `task check` | Fast checks: format, lint, type check. |
| `task test` | Full tests (runs `check` first). |
| `task build` | Build the static site into `dist/`. |
| `task unused` | Report unused files, exports and dependencies (knip). Not part of `check` or `test`. |

## Presenting

| Key | Action |
|---|---|
| Right, Down, Space, PageDown | Next step |
| Left, Up, PageUp | Previous step |
| Home, End | First and last slide |
| `m` | Overview of all slides |
| `n` | Notes: read text below the slide (start), speaker notes in a second window, everything off, and again |
| `t` | Switch between light and dark (default: system setting) |
| `?` | Help: keys, URL parameters and more (also the button in the top right corner) |
| Esc | Close the help or the overview |

- The URL hash holds the position, for example `#7.3` is slide 7, step 3. A reload keeps the position.
- The deck starts with the `read` text below the slide. `?notes=below` starts with the speaker notes below the slide instead.
- Drag the bar on the top edge of the text panel to change its height. A double click resets it.
- `?shop=Name` sets the shop of slide 2 (default: ebay), for example `?shop=otto.de`. The notes of slide 1 show the current name.
- `?lang=` selects the language (only `de` exists for now).
- The notes window needs popups for this page. If the browser blocks it, the speaker notes show below the slide.

## Changing content

- Each slide is a folder in `src/slides/<id>/`.
- `slide.ts` holds the steps and the drawing code.
- `de.ts` holds the German text: what the slide shows (`show`), the narration (`speak`), stage directions (`cue`) and extras (`aside`).
- The slide order is the list in `src/slides/index.ts`.
- To add a step, add its id to `stepIds` in `slide.ts`, handle it in `render`, and add its text in every language file. The compiler reports a missing text.
- A blank line in a narration starts a new paragraph in the notes.
- The words of the deck itself (help, notes, overview, theme names) are in `src/deck/de.ts`. The type `DeckText` in `src/deck/text.ts` lists every word. A new language needs one more file like `de.ts` and an entry in `src/deck/texts.ts`.
- The calculator is in `src/calc/`, the maths in `src/math/`.
- The post-quantum part is the block of `pq-*` slides before the closing slides. Its toy model is `src/math/lwe.ts`. Specs: `specs/14-pq-model.md`, `15-pq-slides.md`, `16-pq-activity.md`.
- The specs in `specs/` describe the behaviour.

## Deploying

- Publish the content of `dist/` with GitHub Pages.
- `calc.html` must stay next to `index.html`. The deck, the short URL and the QR code on the `calculator` slide link to it.
- `bob.html` also stays next to `index.html`. The `pq-selfdo` slide names its address.

