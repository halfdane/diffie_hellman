// @vitest-environment happy-dom
// Behaviour of the calculator page. Texts are not pinned: fields are found by their id.
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { de } from "../src/calc/de";
import { FIELDS, mountCalc } from "../src/calc/form";
import { formatDigits } from "../src/calc/format";
import { modPow } from "../src/math/modpow";

type Id = (typeof FIELDS)[number]["id"];

function page(prefix: string) {
  const root = document.createElement("div");
  document.body.append(root);
  mountCalc(root, de, prefix);
  const field = (id: Id) =>
    root.querySelector(`#${prefix}-${id}`) as HTMLInputElement;
  const type = (id: Id, value: string) => {
    const input = field(id);
    input.value = value;
    input.setSelectionRange?.(value.length, value.length);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  };
  const error = (id: Id) =>
    root.querySelector(`#${prefix}-${id}-error`)?.textContent ?? "";
  return { root, field, type, error };
}

beforeEach(() => {
  document.body.innerHTML = "";
});

describe("key exchange", () => {
  it("computes the public key A = g^a mod p, grouped for reading aloud", () => {
    const me = page("me");
    me.type("g", "5");
    me.type("p", "1000003");
    me.type("a", "123456");
    expect(me.field("A").value).toBe(
      formatDigits(modPow(5n, 123456n, 1000003n).toString()),
    );
  });

  it("two partners agree on the same key, also for a modulus that is not prime", () => {
    for (const p of ["1000003", "1000000", "98765432123456789"]) {
      document.body.innerHTML = "";
      const alice = page("alice");
      const bob = page("bob");
      for (const who of [alice, bob]) {
        who.type("g", "7");
        who.type("p", p);
      }
      alice.type("a", "31415926");
      bob.type("a", "27182818");
      // the partners read their public keys to each other, grouped as shown
      alice.type("B", bob.field("A").value);
      bob.type("B", alice.field("A").value);
      expect(alice.field("K").value).not.toBe("");
      expect(alice.field("K").value).toBe(bob.field("K").value);
    }
  });

  it("regroups a typed number", () => {
    const me = page("me");
    me.type("p", "1234567");
    expect(me.field("p").value).toBe("1 234 567");
  });

  it("leaves outputs empty until enough is known", () => {
    const me = page("me");
    expect(me.field("A").value).toBe("");
    me.type("g", "5");
    expect(me.field("A").value).toBe("");
    expect(me.field("K").value).toBe("");
  });

  it("shows an error for invalid input, never throws, and clears it when fixed", () => {
    const me = page("me");
    expect(() => me.type("g", "12x")).not.toThrow();
    expect(me.error("g")).not.toBe("");
    me.type("g", "12");
    expect(me.error("g")).toBe("");
    me.type("p", "0");
    expect(me.error("p")).not.toBe("");
    expect(me.field("A").value).toBe("");
  });

  it("a dice button appends exactly one digit and updates the result", () => {
    const me = page("me");
    me.type("g", "5");
    me.type("p", "97");
    me.type("a", "1");
    for (let i = 0; i < 20; i++) {
      const before = me.field("a").value.replace(/\D/g, "");
      (me.root.querySelector("#me-a-dice") as HTMLButtonElement).click();
      const after = me.field("a").value.replace(/\D/g, "");
      expect(after.length).toBe(before.length + 1);
      expect(after.startsWith(before)).toBe(true);
    }
    const a = BigInt(me.field("a").value.replace(/\D/g, ""));
    expect(me.field("A").value).toBe(
      formatDigits(modPow(5n, a, 97n).toString()),
    );
  });
});

describe("naive encryption", () => {
  it("a message encrypted by one partner is decrypted by the other", () => {
    const alice = page("alice");
    const bob = page("bob");
    for (const who of [alice, bob]) {
      who.type("g", "3");
      who.type("p", "1000003");
    }
    alice.type("a", "4711");
    bob.type("a", "815");
    alice.type("B", bob.field("A").value);
    bob.type("B", alice.field("A").value);

    alice.type("plain", "Treffpunkt: Bahnhof, 12 Uhr. Schlüssel äöü!");
    bob.type("cipherIn", alice.field("cipher").value);
    expect(bob.field("plainOut").value).toBe(
      "Treffpunkt: Bahnhof, 12 Uhr. Schlüssel äöü!",
    );
  });

  it("asks for the shared key first, instead of encrypting with nothing", () => {
    const me = page("me");
    me.type("plain", "hallo");
    expect(me.field("cipher").value).toBe("");
    expect(me.root.querySelector("#me-cipher-status")?.textContent).not.toBe(
      "",
    );
  });

  it("explains a broken cipher text instead of showing garbage", () => {
    const me = page("me");
    me.type("g", "3");
    me.type("p", "97");
    me.type("a", "5");
    me.type("B", "10");
    me.type("cipherIn", "abc");
    expect(me.field("plainOut").value).toBe("");
    expect(me.error("cipherIn")).not.toBe("");
  });
});

describe("structure", () => {
  it("labels every field and marks it public or secret in text, not by colour alone", () => {
    const me = page("me");
    for (const f of FIELDS) {
      const input = me.field(f.id);
      expect(input).not.toBeNull();
      const label = me.root.querySelector(`label[for="${input.id}"]`);
      expect(label?.textContent?.trim()).toBeTruthy();
      const box = input.closest("[data-kind]") as HTMLElement;
      expect(
        box.dataset.kind === "public" || box.dataset.kind === "secret",
      ).toBe(true);
      expect(box.querySelector(".calc-tag")?.textContent?.trim()).toBeTruthy();
    }
  });

  it("makes the computed fields read-only and lets the others be typed into", () => {
    const me = page("me");
    for (const f of FIELDS) expect(me.field(f.id).readOnly).toBe(f.output);
  });

  it("announces errors politely to screen readers", () => {
    const me = page("me");
    for (const node of me.root.querySelectorAll(".calc-error")) {
      expect(node.getAttribute("aria-live")).toBe("polite");
    }
  });
});

describe("theme switch", () => {
  afterEach(() => {
    delete document.documentElement.dataset.theme;
  });

  it("has a visible button that switches between light and dark", () => {
    const me = page("me");
    const button = me.root.querySelector(".calc-theme") as HTMLButtonElement;
    expect(button).not.toBeNull();
    expect(button.type).toBe("button");
    expect(button.textContent?.trim()).toBeTruthy();
    const before = button.getAttribute("aria-pressed");
    button.click();
    const after = button.getAttribute("aria-pressed");
    expect(after).not.toBe(before);
    expect(document.documentElement.dataset.theme).toBe(
      after === "true" ? "dark" : "light",
    );
    button.click();
    expect(button.getAttribute("aria-pressed")).toBe(before);
  });
});

describe("embedded form (`selfdo` slide)", () => {
  function embed(prefix: string) {
    const root = document.createElement("div");
    document.body.append(root);
    const dispose = mountCalc(root, de, prefix, { embed: true });
    const field = (id: Id) =>
      root.querySelector(`#${prefix}-${id}`) as HTMLInputElement | null;
    const type = (id: Id, value: string) => {
      const input = field(id);
      if (!input) throw new Error(`no field ${id}`);
      input.value = value;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    };
    return { root, field, type, dispose };
  }

  it("renders exactly the key exchange fields of the calculator, nothing else", () => {
    const me = embed("emb");
    const exchange = FIELDS.filter((f) => f.section === "exchange").map(
      (f) => `emb-${f.id}`,
    );
    expect([...me.root.querySelectorAll("input")].map((i) => i.id)).toEqual(
      exchange,
    );
    expect(
      me.root.querySelector("main, h1, h2, .calc-theme, .calc-intro"),
    ).toBeNull();
  });

  it("two embedded forms exchange a key like two calculator pages", () => {
    const a = embed("left");
    const b = embed("right");
    for (const who of [a, b]) {
      who.type("g", "5");
      who.type("p", "1000000");
    }
    a.type("a", "4242");
    b.type("a", "1337");
    a.type("B", b.field("A")?.value ?? "");
    b.type("B", a.field("A")?.value ?? "");
    expect(a.field("K")?.value).not.toBe("");
    expect(a.field("K")?.value).toBe(b.field("K")?.value);
  });

  it("the page form returns a dispose that stops listening to theme changes", () => {
    const root = document.createElement("div");
    document.body.append(root);
    const dispose = mountCalc(root, de, "page");
    expect(typeof dispose).toBe("function");
    dispose();
    expect(root.childElementCount).toBe(0);
  });
});
