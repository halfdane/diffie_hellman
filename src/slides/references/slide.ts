import type { SlideModule } from "../define";
import { el } from "../dom";
import "./slide.css";

export const stepIds = ["main"] as const;
export type StepId = (typeof stepIds)[number];
export type Slot = "heading" | "presentation" | "repo" | "rfcs" | "more";

interface Group {
  slot: Exclude<Slot, "heading">;
  items: readonly string[];
}

/** Language-neutral reference data. Only the group labels come from the text file. */
const groups: readonly Group[] = [
  {
    slot: "presentation",
    items: [
      "https://halfdane.github.io/diffie_hellman/",
      "https://tinyurl.com/yyobmbo8",
    ],
  },
  {
    slot: "repo",
    items: [
      "https://github.com/halfdane/diffie_hellman",
      "https://tinyurl.com/y6hxpvnv",
    ],
  },
  {
    slot: "rfcs",
    items: [
      "2409: The Internet Key Exchange",
      "3526: More Modular Exponential Diffie-Hellman groups",
    ],
  },
  {
    slot: "more",
    items: [
      "https://arstechnica.com/information-technology/2013/10/a-relatively-easy-to-understand-primer-on-elliptic-curve-cryptography/",
      "https://www.golem.de/news/dsa-diffie-hellman-primzahlen-koennen-hintertuer-enthalten-1610-123778.html",
      "https://jsxgraph.uni-bayreuth.de/wp/index.html",
    ],
  },
];

/** Slide 20: references. The license part of the old slide is gone (author decision). */
export const referencesSlide: SlideModule<StepId, Slot> = {
  id: "references",
  stepIds,
  create(host, text) {
    return {
      render() {
        const show = text.steps.main.show ?? {};
        const list = el("ul", "references-list");
        for (const group of groups) {
          const item = el("li", "", show[group.slot] ?? "");
          const sub = el("ul");
          for (const entry of group.items) sub.append(el("li", "", entry));
          item.append(sub);
          list.append(item);
        }
        host.replaceChildren(el("h2", "", show.heading ?? text.title), list);
      },
      dispose() {
        host.replaceChildren();
      },
    };
  },
};
