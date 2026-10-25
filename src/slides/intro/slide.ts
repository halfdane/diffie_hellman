import type { SlideModule } from "../define";
import { asset, el } from "../dom";
import {
  type AltKey,
  findSlot,
  type Pos,
  type Slot,
  type StepId,
  sceneAt,
  stepIds,
  type TextKey,
} from "./model";
import "./slide.css";

export type { Slot, StepId };
export { stepIds };

interface Role {
  name: "client" | "server" | "hacker";
  normal: { file: string; alt: AltKey };
  bond: { file: string; alt: AltKey };
}

/** Each role shows one picture per cast. Roles stay when a picture is swapped. */
const ROLES: readonly Role[] = [
  {
    name: "client",
    normal: { file: "client.jpg", alt: "clientAlt" },
    bond: { file: "agent.jpg", alt: "agentAlt" },
  },
  {
    name: "server",
    normal: { file: "shop.png", alt: "shopAlt" },
    bond: { file: "hq.jpg", alt: "hqAlt" },
  },
  {
    name: "hacker",
    normal: { file: "hacker.jpg", alt: "hackerAlt" },
    bond: { file: "villain.jpg", alt: "villainAlt" },
  },
];

const flag = (on: boolean): string => (on ? "true" : "false");

/** Slide 2: a purchase on the internet, then the agent story with a code book. */
export const introSlide: SlideModule<StepId, Slot> = {
  id: "intro",
  stepIds,
  create(host, text) {
    const slot = (key: Slot): string =>
      findSlot(
        stepIds.map((id) => text.steps[id].show),
        key,
      );

    const textOf = (key: TextKey): string => slot(key);

    const scene = el("div", "intro-scene");
    const line = el("div", "intro-line");
    const tap = el("div", "intro-tap");
    const tapLine = el("div", "intro-tapline");

    const actors = new Map<Role["name"], HTMLElement>();
    for (const role of ROLES) {
      const actor = el("div", `intro-actor intro-actor--${role.name}`);
      for (const cast of ["normal", "bond"] as const) {
        const img = el("img", `intro-picture intro-picture--${cast}`);
        img.src = asset(`img/intro/${role[cast].file}`);
        img.alt = slot(role[cast].alt);
        actor.append(img);
      }
      actors.set(role.name, actor);
    }

    const codebooks = ["left", "right"].map((side) => {
      const book = el("div", `intro-codebook intro-codebook--${side}`);
      const img = el("img", "intro-picture");
      img.src = asset("img/intro/codebook.jpg");
      img.alt = slot("codebookAlt");
      book.append(img);
      return book;
    });

    const message = el("div", "intro-msg intro-msg--message");
    const copy = el("div", "intro-msg intro-msg--copy");

    scene.append(
      line,
      tap,
      tapLine,
      ...actors.values(),
      ...codebooks,
      message,
      copy,
    );

    const moving = (
      node: HTMLElement,
      m: { show: boolean; text: TextKey; pos: Pos },
    ): void => {
      node.dataset.shown = flag(m.show);
      node.dataset.pos = m.pos;
      node.textContent = textOf(m.text);
    };

    return {
      render(step) {
        if (host.firstChild === null) host.append(scene);
        const s = sceneAt(step);
        scene.dataset.cast = s.cast;
        scene.dataset.snap = flag(s.snap);

        line.dataset.shown = flag(s.line);
        tap.dataset.shown = flag(s.tap);
        tapLine.dataset.shown = flag(s.tapLine);
        actors.get("client")?.setAttribute("data-shown", flag(s.client));
        actors.get("server")?.setAttribute("data-shown", flag(s.server));
        actors.get("hacker")?.setAttribute("data-shown", flag(s.hacker));
        for (const book of codebooks) book.dataset.shown = flag(s.codebooks);
        // A copy splits off the original: it appears exactly where the original is, without fading,
        // and only then moves to its target. Forcing a layout between the two writes makes the
        // browser treat them as two states, so the transition starts at the original's place.
        const splitFrom =
          !s.snap &&
          s.copy.show &&
          copy.dataset.shown !== "true" &&
          message.dataset.shown === "true"
            ? message.dataset.pos
            : undefined;
        moving(message, s.message);
        if (splitFrom) {
          copy.style.transition = "none";
          copy.dataset.pos = splitFrom;
          copy.dataset.shown = "true";
          copy.textContent = textOf(s.copy.text);
          void copy.offsetWidth;
          copy.style.removeProperty("transition");
        }
        moving(copy, s.copy);
      },
      dispose() {
        host.replaceChildren();
      },
    };
  },
};
