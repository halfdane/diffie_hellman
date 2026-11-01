// @vitest-environment happy-dom
// Behaviour of the Bob form (bob.html). Fields are found by their id.
import { beforeEach, describe, expect, it } from "vitest";
import { de } from "../src/bob/de";
import { mountBob, sumLine } from "../src/bob/form";
import { ROWS, read } from "../src/math/lwe";

function page(prefix = "bob") {
  const root = document.createElement("div");
  document.body.append(root);
  mountBob(root, de, prefix);
  const q = <T extends HTMLElement>(sel: string) =>
    root.querySelector(`#${prefix}-${sel}`) as T;
  const row = (i: number) => q<HTMLInputElement>(`row-${i}`);
  const bit = (b: 0 | 1) => q<HTMLInputElement>(`bit-${b}`);
  const set = (input: HTMLInputElement, on: boolean) => {
    input.checked = on;
    input.dispatchEvent(new Event("change", { bubbles: true }));
  };
  const numbers = () =>
    (["x", "y", "rhs"] as const).map((k) => q(`out-${k}`).textContent ?? "");
  return { root, q, row, bit, set, numbers };
}

beforeEach(() => {
  document.body.innerHTML = "";
});

describe("Bob form", () => {
  it("lists Alice's four equations, each with a labelled checkbox", () => {
    const p = page();
    for (let i = 0; i < ROWS.length; i++) {
      const box = p.row(i);
      expect(box.type).toBe("checkbox");
      expect(box.closest("label")?.textContent).toContain(String(ROWS[i]?.rhs));
    }
    expect(p.root.querySelectorAll('input[type="checkbox"]').length).toBe(4);
  });

  it("offers the bits 0 and 1 as one radio group", () => {
    const p = page();
    expect(p.bit(0).name).toBe(p.bit(1).name);
    p.set(p.bit(1), true);
    expect(p.bit(1).checked).toBe(true);
  });

  it("shows no numbers and says what is missing until rows and a bit are chosen", () => {
    const p = page();
    expect(p.numbers()).toEqual(["", "", ""]);
    const needRow = p.q("status").textContent;
    expect(needRow).toBeTruthy();
    p.set(p.row(0), true);
    expect(p.numbers()).toEqual(["", "", ""]);
    const needBit = p.q("status").textContent;
    expect(needBit).toBeTruthy();
    expect(needBit).not.toBe(needRow);
    p.set(p.bit(0), true);
    expect(p.q("status").textContent).toBe("");
  });

  it("gives the worked example: rows 1, 3, 4 and bit 1 give 84, 17, 27", () => {
    const p = page();
    for (const i of [0, 2, 3]) p.set(p.row(i), true);
    p.set(p.bit(1), true);
    expect(p.numbers()).toEqual(["84", "17", "27"]);
  });

  it("changes only the right side with the bit", () => {
    const p = page();
    for (const i of [0, 2, 3]) p.set(p.row(i), true);
    p.set(p.bit(0), true);
    expect(p.numbers()).toEqual(["84", "17", "76"]);
  });

  it("writes the calculation down, step by step", () => {
    const p = page();
    for (const i of [0, 2, 3]) p.set(p.row(i), true);
    p.set(p.bit(1), true);
    const text = p.q("steps").textContent ?? "";
    expect(text).toContain("31 + 45 + 8 = 84");
    expect(text).toContain("58 + 90 + 63 = 211, mod 97 = 17");
    expect(text).toContain("48 + 36 + 89 = 173, mod 97 = 76");
    expect(text).toContain("76 + 48 = 124, mod 97 = 27");
  });

  it("gives Alice the bit back for every choice, read like on the `pq-selfdo` slide", () => {
    for (let mask = 1; mask < 16; mask++) {
      for (const b of [0, 1] as const) {
        document.body.innerHTML = "";
        const p = page();
        [0, 1, 2, 3].forEach((i) => {
          if ((mask >> i) & 1) p.set(p.row(i), true);
        });
        p.set(p.bit(b), true);
        const [cx, cy, rhs] = p.numbers().map(Number) as [
          number,
          number,
          number,
        ];
        expect(read({ cx, cy, rhs }).bit, `mask ${mask} bit ${b}`).toBe(b);
      }
    }
  });

  it("starts again with the reset button", () => {
    const p = page();
    for (const i of [0, 1]) p.set(p.row(i), true);
    p.set(p.bit(1), true);
    (p.root.querySelector(".bob-reset") as HTMLButtonElement).click();
    expect(p.row(0).checked).toBe(false);
    expect(p.bit(1).checked).toBe(false);
    expect(p.numbers()).toEqual(["", "", ""]);
  });

  it("marks the numbers for Alice as public and the choices as secret", () => {
    const p = page();
    const kinds = [...p.root.querySelectorAll(".bob-group")].map((g) =>
      g.getAttribute("data-kind"),
    );
    expect(kinds).toContain("public");
    expect(kinds).toContain("secret");
    expect(p.q("out-x").closest(".bob-result")?.getAttribute("data-kind")).toBe(
      "public",
    );
  });

  it("keeps two forms on one page apart", () => {
    const a = page("a");
    const b = page("b");
    a.set(a.row(0), true);
    a.set(a.bit(1), true);
    expect(a.numbers()[0]).not.toBe("");
    expect(b.numbers()).toEqual(["", "", ""]);
  });
});

describe("sumLine", () => {
  it("writes the sum, and the rest only when it is 97 or more", () => {
    expect(sumLine([31, 45, 8], 84)).toBe("31 + 45 + 8 = 84");
    expect(sumLine([58, 90, 63], 211)).toBe("58 + 90 + 63 = 211, mod 97 = 17");
    expect(sumLine([97], 97)).toBe("97 = 97, mod 97 = 0");
  });
});
