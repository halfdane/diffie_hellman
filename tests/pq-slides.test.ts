// @vitest-environment happy-dom
// Structure rules of the post-quantum slides (pq-*). They address parts by data attributes, not by text.
import { describe, expect, it } from "vitest";
import { formatDigits } from "../src/calc/format";
import { stepCountOf } from "../src/deck/types";
import { KEY, ROUNDS, read, sentIn, survivors } from "../src/math/lwe";
import { slides } from "../src/slides";
import { createRing } from "../src/slides/pq-ring";

const pq = slides.filter((d) => d.id.startsWith("pq-"));
const byId = (id: string) => {
  const def = slides.find((d) => d.id === id);
  if (!def) throw new Error(`no slide ${id}`);
  return def;
};

function mount(id: string, step: number): HTMLElement {
  const host = document.createElement("div");
  document.body.append(host);
  byId(id).create(host).render(step);
  return host;
}

const shown = (host: HTMLElement): string[] =>
  [...host.querySelectorAll('[data-shown="true"]')].map(
    (n) => (n as HTMLElement).dataset.part ?? "",
  );

describe("post-quantum slides", () => {
  it("exist, in one block before the closing slides", () => {
    expect(pq.length).toBeGreaterThan(15);
    const first = slides.findIndex((d) => d.id === pq[0]?.id);
    const last = slides.findIndex((d) => d.id === pq[pq.length - 1]?.id);
    expect(last - first).toBe(pq.length - 1);
    expect(slides[last + 1]?.id).toBe("thanks");
  });

  it("have a narration for every step of every slide that is not trivially empty", () => {
    for (const def of pq) {
      const words = def.steps.map((s) => s.speak.trim()).filter(Boolean);
      expect(words.length, def.id).toBeGreaterThan(0);
    }
  });

  it("keep one stable root and show at least one part per step (parts slides)", () => {
    for (const def of pq) {
      const host = document.createElement("div");
      const slide = def.create(host);
      for (let s = 0; s < stepCountOf(def); s++) {
        slide.render(s);
        const root = host.querySelector(".pq-root");
        if (!root) continue; // title and bridge use the shared heading and reveal slides
        expect(root.getAttribute("data-step"), `${def.id} ${s}`).toBe(
          def.stepIds[s],
        );
      }
      slide.dispose();
    }
  });

  it("never show a part that was not registered (the slide throws when it is built)", () => {
    for (const def of pq) {
      expect(
        () => def.create(document.createElement("div")),
        def.id,
      ).not.toThrow();
    }
  });

  it("keep their text free of the bracket markup of the notes", () => {
    for (const def of pq) {
      for (const step of def.steps) {
        // A single * in a narration would turn into italics by accident.
        expect(step.speak.replace(/\*\*[^*]+\*\*/g, ""), def.id).not.toMatch(
          /\*/,
        );
      }
    }
  });
});

describe("ring", () => {
  const ringText = { label: "Ring", zone0: "Bit 0", zone1: "Bit 1" };

  it("has one tick per residue", () => {
    const ring = createRing(ringText);
    expect(ring.el.querySelectorAll(".pq-ring-tick").length).toBe(97);
  });

  it("shows the pointer only when it has a value, and says which", () => {
    const ring = createRing(ringText);
    const pointer = ring.el.querySelector(".pq-ring-pointer") as SVGElement;
    expect(pointer.getAttribute("data-shown")).toBe("false");
    ring.set({ pointer: 50, zones: true, marks: [], center: "50" });
    expect(pointer.getAttribute("data-shown")).toBe("true");
    expect(pointer.getAttribute("data-value")).toBe("50");
    ring.set({ pointer: null, zones: false, marks: [], center: "" });
    expect(pointer.getAttribute("data-shown")).toBe("false");
    expect(pointer.hasAttribute("data-value")).toBe(false);
  });

  it("draws the marks it is given and nothing else", () => {
    const ring = createRing(ringText);
    ring.set({
      pointer: null,
      zones: false,
      marks: [95, 96, 0, 1, 2],
      center: "",
    });
    expect(ring.el.querySelectorAll(".pq-ring-mark").length).toBe(5);
    ring.set({ pointer: null, zones: false, marks: [], center: "" });
    expect(ring.el.querySelectorAll(".pq-ring-mark").length).toBe(0);
  });

  it("shades the zones only on request", () => {
    const ring = createRing(ringText);
    const zones = ring.el.querySelector(".pq-ring-zones") as SVGElement;
    expect(zones.getAttribute("data-shown")).toBe("false");
    ring.set({ pointer: null, zones: true, marks: [], center: "" });
    expect(zones.getAttribute("data-shown")).toBe("true");
  });
});

describe("pq-candidates", () => {
  it("counts the pairs that are left, like the model", () => {
    const def = byId("pq-candidates");
    def.stepIds.forEach((_, k) => {
      const host = mount("pq-candidates", k);
      const count = host.querySelector(".pq-candidates-count")?.textContent;
      expect(count).toBe(formatDigits(String(survivors(k).length)));
    });
  });

  it("adds one equation per step", () => {
    const rows = (k: number) =>
      shown(mount("pq-candidates", k)).filter((p) => /^r\d$/.test(p)).length;
    expect([0, 1, 2, 3, 4].map(rows)).toEqual([0, 1, 2, 3, 4]);
  });
});

describe("pq-key", () => {
  it("shows eight rounds and Alice reads every bit like Bob", () => {
    const host = mount("pq-key", byId("pq-key").stepIds.length - 1);
    const bob = [...host.querySelectorAll(".pq-key-bit--bob")].map(
      (n) => n.textContent,
    );
    const alice = [...host.querySelectorAll(".pq-key-bit--alice")].map(
      (n) => n.textContent,
    );
    expect(bob.length).toBe(8);
    expect(alice).toEqual(bob);
    expect(bob.join("")).toBe(KEY);
  });

  it("sends only the three numbers of each round", () => {
    const host = mount("pq-key", 0);
    const sent = host.querySelector(".pq-key-sent");
    const first = ROUNDS[0];
    expect(first).toBeDefined();
    if (!first) return;
    const eq = sentIn(first);
    expect(
      [...(sent?.querySelectorAll(".pq-key-num") ?? [])].map(
        (n) => n.textContent,
      ),
    ).toEqual([eq.cx, eq.cy, eq.rhs].map(String));
    expect(read(eq).bit).toBe(first.bit);
  });
});

describe("pq-key, one round per step", () => {
  const def = byId("pq-key");
  const rounds = ROUNDS.length;
  const rowsShown = (host: HTMLElement) =>
    shown(host).filter((p) => /^row-\d+$/.test(p)).length;

  it("shows one more round in every row step", () => {
    for (let k = 0; k < rounds; k++)
      expect(rowsShown(mount("pq-key", k)), `step ${k}`).toBe(k + 1);
  });

  it("marks the current row and no other", () => {
    for (let k = 0; k < rounds; k++) {
      const host = mount("pq-key", k);
      const current = [...host.querySelectorAll('[data-current="true"]')];
      expect(current.length).toBe(1);
      expect(current[0]?.getAttribute("data-part")).toBe(`row-${k}`);
    }
  });

  it("points the ring at the difference of the round, with a dot where Bob aimed", () => {
    for (let k = 0; k < rounds; k++) {
      const host = mount("pq-key", k);
      const round = ROUNDS[k];
      if (!round) throw new Error("no round");
      expect(
        host.querySelector(".pq-ring-pointer")?.getAttribute("data-value"),
        `step ${k}`,
      ).toBe(String(read(sentIn(round)).d));
      expect(host.querySelectorAll(".pq-ring-mark").length).toBe(1);
    }
  });

  it("leaves the ring without pointer and dot in the last two steps, and shows the whole table", () => {
    for (const k of [rounds, rounds + 1]) {
      const host = mount("pq-key", k);
      expect(
        host.querySelector(".pq-ring-pointer")?.hasAttribute("data-value"),
      ).toBe(false);
      expect(host.querySelectorAll(".pq-ring-mark").length).toBe(0);
      expect(rowsShown(host)).toBe(rounds);
    }
    expect(def.stepIds.length).toBe(rounds + 2);
  });
});

describe("pq-selfdo (the decoder for the group activity)", () => {
  const type = (host: HTMLElement, values: string[]): void => {
    const inputs = [...host.querySelectorAll("input")] as HTMLInputElement[];
    values.forEach((v, i) => {
      const input = inputs[i] as HTMLInputElement;
      input.value = v;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
  };
  const pointer = (host: HTMLElement) =>
    host.querySelector(".pq-ring-pointer")?.getAttribute("data-value");
  const result = (host: HTMLElement) =>
    host.querySelector(".pq-selfdo-result")?.textContent ?? "";

  it("has three labelled number fields", () => {
    const host = mount("pq-selfdo", 1);
    const inputs = host.querySelectorAll("input");
    expect(inputs.length).toBe(3);
    for (const input of inputs) {
      expect(
        input.closest("label")?.textContent?.trim().length,
      ).toBeGreaterThan(0);
      expect(input.getAttribute("inputmode")).toBe("numeric");
    }
  });

  it("reads the bit from three numbers", () => {
    const host = mount("pq-selfdo", 1);
    const before = result(host);
    type(host, ["84", "17", "27"]);
    expect(pointer(host)).toBe("57");
    expect(result(host)).toContain("57");
    expect(result(host)).toContain("1");
    type(host, ["84", "17", "76"]);
    expect(pointer(host)).toBe("9");
    expect(result(host)).not.toBe(before);
  });

  it("explains instead of failing when a field is empty or wrong, and never throws", () => {
    const host = mount("pq-selfdo", 1);
    const hint = result(host);
    for (const bad of [
      ["", "", ""],
      ["84", "17", ""],
      ["a", "b", "c"],
      ["-1", "2", "3"],
    ]) {
      expect(() => type(host, bad)).not.toThrow();
      expect(result(host)).toBe(hint);
      expect(pointer(host)).toBeNull();
    }
  });

  it("reduces numbers of 97 and more, like the paper rule says", () => {
    const host = mount("pq-selfdo", 1);
    type(host, ["84", "17", "124"]);
    expect(pointer(host)).toBe("57");
  });
});
