import type { SlideModule } from "../define";
import { el } from "../dom";
import "./slide.css";

export const stepIds = [
  "intro",
  "plaintext",
  "request",
  "decoded",
  "same-key",
  "other-ways",
  "scope",
] as const;
export type StepId = (typeof stepIds)[number];
export type Slot =
  | "heading"
  | "key"
  | "plaintext"
  | "requestLine"
  | "host"
  | "credentials"
  | "decodedLabel"
  | "requestLabel"
  | "sameKey"
  | "otherWays"
  | "scope";

/** Base64 of a text, as the browser puts it into the Authorization header. UTF-8 safe. */
export function base64(text: string): string {
  let bin = "";
  for (const byte of new TextEncoder().encode(text))
    bin += String.fromCharCode(byte);
  return btoa(bin);
}

/**
 * Slide 3: starting situation. Bullets appear one by one. After the first, an HTTP request
 * shows a login in plain text; one step later its Basic header is decoded.
 */
export const situationSlide: SlideModule<StepId, Slot> = {
  id: "situation",
  stepIds,
  create(host, text) {
    const show = (id: StepId) => text.steps[id].show ?? {};
    const at = (id: StepId) => stepIds.indexOf(id);

    /** The request as it travels over the wire. Protocol words stay as they are. */
    const request = (decoded: boolean): HTMLElement => {
      const r = show("request");
      const credentials = r.credentials ?? "";
      const box = el("figure", "situation-request");
      box.setAttribute("aria-label", r.requestLabel ?? "");
      const pre = el("pre", "situation-wire");
      const auth = el("span", "situation-auth");
      auth.append(
        "Authorization: Basic ",
        el("span", "situation-secret", base64(credentials)),
      );
      pre.append(`${r.requestLine ?? ""}\n`, `Host: ${r.host ?? ""}\n`, auth);
      box.append(pre);
      if (decoded) {
        const out = el("p", "situation-decoded");
        out.append(
          el(
            "span",
            "situation-decoded-label",
            show("decoded").decodedLabel ?? "",
          ),
          " ",
          el("span", "situation-secret situation-plain", credentials),
        );
        box.append(out);
      }
      return box;
    };

    return {
      render(step) {
        const nodes: HTMLElement[] = [
          el("h2", "", show("intro").heading ?? text.title),
        ];
        const list = el("ul");

        const first = el("li", "", show("intro").key ?? "");
        if (step >= at("plaintext")) {
          first.append(
            " ",
            el(
              "span",
              "situation-plaintext",
              show("plaintext").plaintext ?? "",
            ),
          );
        }
        list.append(first);

        if (step >= at("request")) {
          const item = el("li", "situation-wire-item");
          item.append(request(step >= at("decoded")));
          list.append(item);
        }
        if (step >= at("same-key"))
          list.append(el("li", "", show("same-key").sameKey ?? ""));
        if (step >= at("other-ways"))
          list.append(el("li", "", show("other-ways").otherWays ?? ""));
        if (step >= at("scope"))
          list.append(el("li", "", show("scope").scope ?? ""));

        nodes.push(list);
        host.replaceChildren(...nodes);
      },
      dispose() {
        host.replaceChildren();
      },
    };
  },
};
