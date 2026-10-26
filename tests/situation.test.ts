// @vitest-environment happy-dom
// Slide 3: the request in the wire really carries the shown credentials (structure, not content).
import { describe, expect, it } from "vitest";
import { slides } from "../src/slides";
import { base64 } from "../src/slides/situation/slide";

const def = slides.find((d) => d.id === "situation");

function at(step: string): HTMLElement {
  if (!def) throw new Error("no situation slide");
  const host = document.createElement("div");
  def.create(host).render(def.stepIds.indexOf(step));
  return host;
}

describe("situation slide", () => {
  it("encodes like the browser does, also beyond ASCII", () => {
    expect(base64("Aladdin:open sesame")).toBe("QWxhZGRpbjpvcGVuIHNlc2FtZQ==");
    expect(atob(base64("äöü"))).toBe("\u00c3\u00a4\u00c3\u00b6\u00c3\u00bc");
  });

  it("shows the request first, and the decoded credentials one step later", () => {
    expect(at("request").querySelector(".situation-request")).not.toBeNull();
    expect(at("request").querySelector(".situation-decoded")).toBeNull();
    expect(at("decoded").querySelector(".situation-decoded")).not.toBeNull();
  });

  it("decodes the header in the wire to exactly the shown credentials", () => {
    const host = at("decoded");
    const header =
      host.querySelector(".situation-auth .situation-secret")?.textContent ??
      "";
    const plain = host.querySelector(".situation-plain")?.textContent ?? "";
    expect(plain).not.toBe("");
    expect(
      new TextDecoder().decode(
        Uint8Array.from(atob(header), (c) => c.charCodeAt(0)),
      ),
    ).toBe(plain);
  });

  it("keeps the request when later bullets appear", () => {
    if (!def) return;
    const host = document.createElement("div");
    def.create(host).render(def.stepIds.length - 1);
    expect(host.querySelector(".situation-request")).not.toBeNull();
    expect(host.querySelector(".situation-decoded")).not.toBeNull();
  });
});
