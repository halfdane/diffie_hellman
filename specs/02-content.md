# 02 Content format

Status: draft, awaiting author review.

## Principles

- Content is data. Slide code does not contain German text.
- One content module per slide and language: `src/content/<lang>/<slide-id>.ts`.
- German is the only filled language. The structure allows more (goal G12, G22).
- Content modules are typed TypeScript objects. The compiler rejects missing fields.
- Slide order lives in one list, `src/slides/index.ts`. Content files do not define order.

## Schema

```ts
interface SlideContent {
  title: string;              // used in the overview and as slide heading
  steps: StepContent[];       // length must equal the slide's stepCount
}

interface StepContent {
  show?: Record<string, string>;  // named text slots the slide renders (e.g. { heading, line1 })
  speak: string;                  // author narration, spoken form, verbatim from notes/slides.md
  read?: string;                  // written text for self-learners (optional)
  aside?: string;                 // extra for maths-minded readers (optional)
  cue?: string;                   // stage direction for the author, never shown to the audience
}
```

## Field rules

- `show` holds what the audience sees. Slots are named per slide. The slide module decides layout.
- `speak` is the author's narration. It keeps spoken style (fillers, pointing words).
- `read` is written prose without pointing gestures and without live moments. If missing, the self-learner view falls back to the title and `show` only. It never shows `speak`.
- `aside` is shown in both the speaker view and the self-learner view.
- `cue` is for the author only. Examples: "wait until everybody has the form open", "point at the participant by name".
- Maths in text uses KaTeX syntax between `$...$`.
- Text uses only the minus sign `-`. No en or em dashes.

## Step count

- The content file is the single source of the step count. `Slide.stepCount` is derived: `stepCount = content.steps.length`. No second number exists.
- `render(step)` must handle every `step` in `0 .. stepCount-1`. A unit test renders every step of every slide and expects no error.
- Step 0 is the entry state. Its `speak` is what the author says on arrival.
- A step with nothing new to say has `speak: ""`. This is allowed and explicit.
- Adding a step means adding one entry to `steps` and handling it in `render`.

## Language handling

- The active language comes from `?lang=de` in the URL, default `de`.
- Missing language -> fall back to `de` and log a console warning in dev builds.
- A test checks that every language file has the same step count as the German one.
- Images that contain text are avoided so that they need no translation.

## Source material

- The narration for all 20 slides is already in `notes/slides.md`.
- A one-time migration copies each narration into `speak`, verbatim.
- After migration `notes/slides.md` is frozen history. `src/content` is the source of truth.

## Acceptance tests

- C1. Every slide has a content module in `de`.
- C2. Every step of every slide renders without error.
- C3. No content string contains an en dash or em dash.
- C4. Every other language has the same step counts as `de`.
- C5. No slide module under `src/slides` contains a German literal (checked by a simple lint rule or test).
