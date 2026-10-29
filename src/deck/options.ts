import type { Lang } from "../content/types";

/** Options of one presentation, read from the URL. See specs/02-content.md. */
export interface DeckOptions {
  lang: Lang;
  /** Name on the shop sign of slide 2 and in the shop texts. `?shop=Name`. */
  shop: string;
}

/** The URL parameters of the deck. The help describes each of them. */
export const URL_PARAMS = ["shop", "lang", "notes"] as const;
export type UrlParam = (typeof URL_PARAMS)[number];

export const DEFAULT_SHOP = "ebay";
const LANGS: readonly Lang[] = ["de"];
const MAX_SHOP = 24;

export function parseOptions(search: string): DeckOptions {
  const params = new URLSearchParams(search);
  const lang = params.get("lang");
  const shop = (params.get("shop") ?? "").trim().slice(0, MAX_SHOP);
  return {
    lang: LANGS.find((l) => l === lang) ?? "de",
    shop: shop || DEFAULT_SHOP,
  };
}

export type Vars = Record<string, string>;

/** Replaces `{name}` with the value of `name`. Unknown placeholders stay as they are. */
export function fillVars(text: string, vars: Vars): string {
  return text.replace(/\{(\w+)\}/g, (all, name: string) => vars[name] ?? all);
}
