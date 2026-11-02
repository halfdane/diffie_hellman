import type { SlideText } from "../content/types";
import { DEFAULT_SHOP, DEFAULT_STYLE, type DeckOptions } from "../deck/options";
import type { SlideDef } from "../deck/types";
import { resolve, type SlideModule, type Texts } from "./define";

/**
 * The fixed slide order, by folder name. The first slides are the original walkthrough.
 * The `pq-*` slides are the post-quantum part (specs/14-pq-model.md). They sit before the closing slides.
 * Every folder in `src/slides/` with a `slide.ts` must be listed here, and the other way round.
 */
export const SLIDE_ORDER = [
  "title",
  "intro",
  "situation",
  "basic-idea",
  "formula-parts",
  "modulo",
  "modulo-clock",
  "exponential",
  "formula-oneway",
  "power",
  "commutative-1",
  "commutative-2",
  "formula-commutative",
  "selfdo",
  "calculator",
  "elliptic-title",
  "elliptic",
  "pq-title",
  "pq-harvest",
  "pq-bridge",
  "pq-eq-real",
  "pq-eq-mod",
  "pq-distance",
  "pq-add",
  "pq-error",
  "pq-candidates",
  "pq-scale",
  "pq-overview",
  "pq-alice",
  "pq-combine",
  "pq-hide",
  "pq-decode",
  "pq-key",
  "pq-selfdo",
  "pq-real",
  "thanks",
  "questions",
  "references",
] as const;

type AnyModule = SlideModule<string, string>;
type AnyTexts = SlideText<string, string>;

const slideFiles = import.meta.glob<Record<string, unknown>>("./*/slide.ts", {
  eager: true,
});
/** One file per language, named by its two-letter code: `de.ts`, later `en.ts`. */
const textFiles = import.meta.glob<Record<string, AnyTexts>>(
  "./*/[a-z][a-z].ts",
  { eager: true },
);

const folderOf = (path: string): string => path.split("/")[1] as string;

const isSlideModule = (value: unknown): value is AnyModule =>
  typeof value === "object" &&
  value !== null &&
  "stepIds" in value &&
  typeof (value as AnyModule).create === "function";

function moduleOf(folder: string, exports: Record<string, unknown>): AnyModule {
  const found = Object.values(exports).find(isSlideModule);
  if (!found) throw new Error(`${folder}/slide.ts exports no slide module`);
  if (found.id !== folder)
    throw new Error(
      `${folder}/slide.ts: slide id "${found.id}" differs from the folder`,
    );
  return found;
}

function collect(): Map<
  string,
  { mod: AnyModule; texts: Texts<string, string> }
> {
  const out = new Map<
    string,
    { mod: AnyModule; texts: Texts<string, string> }
  >();
  for (const [path, exports] of Object.entries(slideFiles)) {
    const folder = folderOf(path);
    out.set(folder, {
      mod: moduleOf(folder, exports),
      texts: {} as Texts<string, string>,
    });
  }
  for (const [path, exports] of Object.entries(textFiles)) {
    const folder = folderOf(path);
    const lang = path.slice(path.lastIndexOf("/") + 1, -3);
    const entry = out.get(folder);
    if (entry && exports[lang])
      (entry.texts as Record<string, AnyTexts>)[lang] = exports[lang];
  }
  return out;
}

const registry = collect();

const unlisted = [...registry.keys()].filter(
  (folder) => !(SLIDE_ORDER as readonly string[]).includes(folder),
);
if (unlisted.length > 0)
  throw new Error(`Slides missing in SLIDE_ORDER: ${unlisted.join(", ")}`);

export function buildSlides(
  options: DeckOptions = {
    lang: "de",
    shop: DEFAULT_SHOP,
    style: DEFAULT_STYLE,
  },
): SlideDef[] {
  const vars = { shop: options.shop, style: options.style };
  return SLIDE_ORDER.map((folder) => {
    const entry = registry.get(folder);
    if (!entry)
      throw new Error(`SLIDE_ORDER lists "${folder}" but no such slide exists`);
    return resolve(entry.mod, entry.texts, options.lang, vars);
  });
}

export const slides: SlideDef[] = buildSlides();
