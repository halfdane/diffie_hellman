# 02 Content format

Status: approved.

## Principles

- Text is data. Slide drawing code contains no German text.
- Each slide is a folder: `src/slides/<id>/slide.ts` (steps and drawing) and `src/slides/<id>/<lang>.ts` (text).
- German (`de.ts`) is the only filled language. A second language is planned (goals G12, G22) and is one more file per slide.
- Slide order lives in one list, `src/slides/index.ts`. It is written by hand and is not generated.
- Steps have stable ids. Text files map ids to text. They do not rely on position.
- Typed slots: the slide declares its slot names. A text file that misses or misspells a slot or an id fails to compile.

## Schema

```ts
interface StepText<Slot extends string> {
  show?: Partial<Record<Slot, string>>;  // named text slots the slide renders
  speak: string;                         // author narration, spoken form
  read?: string;                         // written text for self-learners (optional)
  aside?: string;                        // extra for maths-minded readers (optional)
  cue?: string;                          // stage direction for the author, never shown to the audience
}

interface SlideText<Id extends string, Slot extends string> {
  title: string;                         // overview and heading
  steps: Record<Id, StepText<Slot>>;     // exactly the ids the slide declares
}
```

Example (slide 6):

```ts
// slide.ts
export const stepIds = ["intro", "mod-4-3", "mod-5-3", "mod-6-3", "mod-7-3", "mod-8-3"] as const;
// de.ts
const de: SlideText<StepId, Slot> = { title: "...", steps: { intro: {...}, "mod-4-3": {...}, ... } };
```

## Writing long texts

- `speak`, `read`, `cue` and `aside` that do not fit on one code line are template literals, wrapped near column 120.
- Lines break at sentence ends where possible; a sentence is split only when it alone is far too long.
- A blank line starts a new paragraph. Single line breaks and indentation do not show (see `03-notes.md`).
- Lists (`- `), `**bold**` and `*italic*` are available (see `03-notes.md`).
- Short texts stay normal strings.

## Field rules

- `show` holds what the audience sees. Slots are named per slide. The slide module decides layout.
- `speak` is the author's speaker note: a memory aid for orientation and structure, not a transcript. Short bullet points and key phrases, with `**bold**` for the words to hit. No fillers.
- `read` is written prose for self-learners. It leads the reader in, then explains clearly. It addresses the reader with "du". It has no pointing gestures and no live moments. If missing, the self-learner view falls back to the title and `show` only. It never shows `speak`.
- `aside` is shown in both the speaker view and the self-learner view.
- `cue` is for the author only. Examples: "wait until everybody has the form open", "point at the participant by name".
- Formulas in `show` slots use the formula markup of `11-design.md` (`^`, `_`, `*`, `mod`, `[a:...]`, `[b:...]`).
- Text uses only the minus sign `-`. No en or em dashes.

## Step count

- The slide module is the single source of the step count: `stepCount = stepIds.length`.
- A text file has exactly the keys of `stepIds`. The compiler checks this. A unit test checks the same at runtime for every language.
- `render(step)` must handle every step. A unit test renders every step of every slide.
- Step 0 is the entry state. Its `speak` is what the author says on arrival.
- A step with nothing new to say has `speak: ""`. This is allowed and explicit.
- Adding a step means: add one id to `stepIds`, handle it in `render`, add one entry per language.
- Inserting a step in the middle moves no text, because text is keyed by id.

## Placeholders and URL options

- Text fields may contain placeholders `{name}`. They are filled when a slide is bound to its text (`resolve` in `src/slides/define.ts`), in `title`, `show`, `speak`, `read`, `aside` and `cue`.
- `{shop}`: the shop of slide 2. Default `ebay`, set per workshop with `?shop=Name` (at most 24 characters, `src/deck/options.ts`).
  - Used on the shop sign, in its accessible name and in the visible texts of slide 3.
  - The narration (`speak`) keeps its own words for now (author decision: it will be reworked anyway).
  - The notes of slide 1 and slide 2 say which shop is set and how to change it, so the option is not forgotten.
- URL options apply to the deck and to the notes window, which opens with the same URL.
- A test checks that no placeholder stays unfilled on any slide.

## Language handling

- The active language comes from `?lang=` in the URL, default `de`. An unknown language falls back to `de`. `<html lang>` follows the language.
- A missing text file for a language falls back to `de` for that slide.
- The words of the deck shell (help, notes, overview, theme names) follow the same rule: `src/deck/<lang>.ts` has the type `DeckText`, and `deckText(lang)` in `src/deck/texts.ts` picks it.
- A test checks that every language file has exactly the step ids of the slide.
- Images that contain text are avoided so that they need no translation.

## Source material

- The narration for all 20 slides is already in `notes/slides.md`.
- A one-time migration copies each narration into `speak`, verbatim.
- After migration `notes/slides.md` is frozen history. The slide folders are the source of truth.

## Acceptance tests

- C1. Every slide has a `de.ts`.
- C2. Every step of every slide renders without error.
- C3. No content string contains an en dash or em dash.
- C4. Every language file has exactly the step ids of its slide.
- C5. No slide module under `src/slides` contains a German literal (checked by a simple lint rule or test).
