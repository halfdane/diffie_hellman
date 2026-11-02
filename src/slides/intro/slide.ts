import type { SlideModule } from "../define";
import { el } from "../dom";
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
import { type PictureId, picture } from "./pictures";
import "./slide.css";

export type { Slot, StepId };
export { stepIds };

interface Role {
  name: "client" | "server" | "hacker";
  normal: { picture: PictureId; alt: AltKey };
  bond: { picture: PictureId; alt: AltKey };
}

/** Each role shows one picture per cast. Roles stay when a picture is swapped. */
const ROLES: readonly Role[] = [
  {
    name: "client",
    normal: { picture: "client", alt: "clientAlt" },
    bond: { picture: "agent", alt: "agentAlt" },
  },
  {
    name: "server",
    normal: { picture: "shop", alt: "shopAlt" },
    bond: { picture: "hq", alt: "hqAlt" },
  },
  {
    name: "hacker",
    normal: { picture: "hacker", alt: "hackerAlt" },
    bond: { picture: "villain", alt: "villainAlt" },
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
    const style = slot("pictureStyle");

    const scene = el("div", "intro-scene");
    const line = el("div", "intro-line");
    const tap = el("div", "intro-tap");
    const tapLine = el("div", "intro-tapline");

    const actors = new Map<Role["name"], HTMLElement>();
    for (const role of ROLES) {
      const actor = el("div", `intro-actor intro-actor--${role.name}`);
      for (const cast of ["normal", "bond"] as const) {
        const pic = picture(
          role[cast].picture,
          slot(role[cast].alt),
          slot("shopSign"),
          style,
        );
        pic.classList.add("intro-picture", `intro-picture--${cast}`);
        actor.append(pic);
      }
      actors.set(role.name, actor);
    }

    const codebooks = ["left", "right"].map((side) => {
      const book = el("div", `intro-codebook intro-codebook--${side}`);
      const pic = picture("codebook", slot("codebookAlt"), "", style);
      pic.classList.add("intro-picture");
      book.append(pic);
      return book;
    });

    const message = el("div", "intro-msg intro-msg--message");
    const copy = el("div", "intro-msg intro-msg--copy");
    // Fixed attribute order, so the DOM of a step never depends on how it was reached.
    for (const node of [message, copy]) {
      node.dataset.shown = "false";
      node.dataset.pos = "client";
    }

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
        // A copy that splits off the original (the model says so) appears exactly where the
        // original is, without fading, and only then moves to its target. Forcing a layout
        // between the two writes makes the browser treat them as two states, so the transition
        // starts at the original's place. Any other copy appears in its own place.
        const splitFrom =
          s.split &&
          copy.dataset.shown !== "true" &&
          message.dataset.shown === "true"
            ? message.dataset.pos
            : undefined;
        if (!s.split && s.copy.show && copy.dataset.shown !== "true") {
          // not moving while fading in: take the target place before it becomes visible
          copy.style.transition = "none";
          copy.dataset.pos = s.copy.pos;
          void copy.offsetWidth;
          copy.style.removeProperty("transition");
          if (copy.getAttribute("style") === "") copy.removeAttribute("style");
        }
        moving(message, s.message);
        if (splitFrom) {
          copy.style.transition = "none";
          copy.dataset.pos = splitFrom;
          copy.dataset.shown = "true";
          copy.textContent = textOf(s.copy.text);
          void copy.offsetWidth;
          copy.style.removeProperty("transition");
          if (copy.getAttribute("style") === "") copy.removeAttribute("style");
        }
        moving(copy, s.copy);
      },
      dispose() {
        host.replaceChildren();
      },
    };
  },
};
