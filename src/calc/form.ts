import { currentTheme, onThemeChange, setTheme } from "../deck/theme";
import { computeKeys, parseNumber } from "../math/calculator";
import { decrypt, encrypt } from "../math/cipher";
import "./form.css";
import { formatDigits, regroupDigits } from "./format";
import type { CalcText, FieldId } from "./text";

interface FieldDef {
  id: FieldId;
  kind: "public" | "secret";
  /** Computed by the page, read-only for the user. */
  output: boolean;
  /** A number: grouped in threes. */
  numeric: boolean;
  dice: boolean;
  section: "exchange" | "cipher";
}

/** The fields in page order. Language-neutral: the words come from `CalcText`. */
export const FIELDS: readonly FieldDef[] = [
  {
    id: "g",
    kind: "public",
    output: false,
    numeric: true,
    dice: true,
    section: "exchange",
  },
  {
    id: "p",
    kind: "public",
    output: false,
    numeric: true,
    dice: true,
    section: "exchange",
  },
  {
    id: "a",
    kind: "secret",
    output: false,
    numeric: true,
    dice: true,
    section: "exchange",
  },
  {
    id: "A",
    kind: "public",
    output: true,
    numeric: true,
    dice: false,
    section: "exchange",
  },
  {
    id: "B",
    kind: "public",
    output: false,
    numeric: true,
    dice: false,
    section: "exchange",
  },
  {
    id: "K",
    kind: "secret",
    output: true,
    numeric: true,
    dice: false,
    section: "exchange",
  },
  {
    id: "plain",
    kind: "secret",
    output: false,
    numeric: false,
    dice: false,
    section: "cipher",
  },
  {
    id: "cipher",
    kind: "public",
    output: true,
    numeric: false,
    dice: false,
    section: "cipher",
  },
  {
    id: "cipherIn",
    kind: "public",
    output: false,
    numeric: false,
    dice: false,
    section: "cipher",
  },
  {
    id: "plainOut",
    kind: "secret",
    output: true,
    numeric: false,
    dice: false,
    section: "cipher",
  },
];

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/** One random decimal digit. Dice for the workshop, not for security. */
function randomDigit(): string {
  const buf = new Uint8Array(1);
  do crypto.getRandomValues(buf);
  while ((buf[0] as number) >= 250);
  return String((buf[0] as number) % 10);
}

export interface MountOptions {
  /**
   * Embedded in a slide: only the key exchange fields, without page header, theme switch,
   * intro, section heading and the naive encryption. The fields are the same.
   */
  embed?: boolean;
}

/**
 * Builds the stateless key exchange form into `root`. Every output is a pure function of the
 * inputs, so several windows (for example for the man-in-the-middle game) never interfere.
 * `prefix` keeps ids unique when more than one form is on a page.
 * Returns a function that removes the form and stops its listeners.
 */
export function mountCalc(
  root: HTMLElement,
  text: CalcText,
  prefix = "calc",
  options: MountOptions = {},
): () => void {
  const embed = options.embed === true;
  const inputs = new Map<FieldId, HTMLInputElement>();
  const errors = new Map<FieldId, HTMLElement>();
  const id = (f: FieldId) => `${prefix}-${f}`;

  const main = el(embed ? "div" : "main", "calc");
  let stopTheme = (): void => {};

  if (!embed) {
    // Light or dark: starts with the system setting, not stored (the page is stateless).
    const theme = el("button", "calc-theme", text.darkTheme);
    theme.type = "button";
    const showTheme = () =>
      theme.setAttribute("aria-pressed", String(currentTheme() === "dark"));
    theme.addEventListener("click", () => {
      setTheme(currentTheme() === "dark" ? "light" : "dark");
      showTheme();
    });
    stopTheme = onThemeChange(showTheme);
    showTheme();

    const head = el("header", "calc-head");
    head.append(el("h1", "calc-title", text.title), theme);
    main.append(head, el("p", "calc-intro", text.intro));
  }

  const sections = {
    exchange: el("section", "calc-group"),
    cipher: el("section", "calc-group"),
  };
  sections.exchange.dataset.section = "exchange";
  sections.cipher.dataset.section = "cipher";
  if (!embed)
    sections.exchange.append(el("h2", "calc-heading", text.exchangeHeading));
  sections.cipher.append(
    el("h2", "calc-heading", text.cipherHeading),
    el("p", "calc-intro", text.cipherIntro),
  );
  const cipherStatus = el("p", "calc-status");
  cipherStatus.id = `${id("cipher")}-status`;
  cipherStatus.setAttribute("aria-live", "polite");

  for (const f of FIELDS) {
    if (embed && f.section !== "exchange") continue;
    const words = text.fields[f.id];
    const box = el("div", "calc-field");
    box.dataset.kind = f.kind;

    const label = el("label", "calc-label");
    label.htmlFor = id(f.id);
    label.append(
      el("span", "calc-name", words.label),
      el(
        "span",
        "calc-tag",
        f.kind === "public" ? text.publicTag : text.secretTag,
      ),
    );

    const input = el("input", "calc-input");
    input.id = id(f.id);
    input.type = "text";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.readOnly = f.output;
    if (f.numeric) input.inputMode = "numeric";

    const hint = el("p", "calc-hint", words.hint);
    hint.id = `${id(f.id)}-hint`;
    const error = el("p", "calc-error");
    error.id = `${id(f.id)}-error`;
    error.setAttribute("aria-live", "polite");
    input.setAttribute("aria-describedby", `${hint.id} ${error.id}`);

    const row = el("div", "calc-row");
    row.append(input);
    if (f.dice) {
      const dice = el("button", "calc-dice", "🎲");
      dice.type = "button";
      dice.id = `${id(f.id)}-dice`;
      dice.title = text.diceLabel;
      dice.setAttribute("aria-label", `${text.diceLabel}: ${words.label}`);
      dice.addEventListener("click", () => {
        input.value = formatDigits(
          input.value.replace(/\s/g, "") + randomDigit(),
        );
        update();
      });
      row.append(dice);
    }

    box.append(label, row, hint, error);
    sections[f.section].append(box);
    inputs.set(f.id, input);
    errors.set(f.id, error);

    if (!f.output) {
      input.addEventListener("input", () => {
        if (f.numeric) {
          const caret = input.selectionStart ?? input.value.length;
          const next = regroupDigits(input.value, caret);
          if (next.value !== input.value) {
            input.value = next.value;
            input.setSelectionRange?.(next.caret, next.caret);
          }
        }
        update();
      });
    }
  }
  sections.cipher.append(cipherStatus);
  if (embed) main.append(sections.exchange);
  else main.append(sections.exchange, sections.cipher);
  root.replaceChildren(main);

  const value = (f: FieldId): string => inputs.get(f)?.value ?? "";
  const set = (f: FieldId, v: string): void => {
    const input = inputs.get(f);
    if (input) input.value = v;
  };
  const say = (f: FieldId, message: string): void => {
    const node = errors.get(f);
    if (node && node.textContent !== message) node.textContent = message;
  };

  function update(): void {
    for (const f of ["g", "p", "a", "B"] as const) {
      const raw = value(f);
      say(
        f,
        raw.trim() !== "" && parseNumber(raw) === null
          ? text.errors.digits
          : "",
      );
    }
    if (parseNumber(value("p")) === 0n) say("p", text.errors.zeroModulus);

    const keys = computeKeys({
      g: value("g"),
      p: value("p"),
      a: value("a"),
      B: value("B"),
    });
    set("A", formatDigits(keys.A));
    set("K", formatDigits(keys.K));

    const key = parseNumber(keys.K);
    const plain = value("plain");
    const cipherIn = value("cipherIn");
    if (key === null) {
      set("cipher", "");
      set("plainOut", "");
      say("cipherIn", "");
      const wants = plain !== "" || cipherIn.trim() !== "";
      cipherStatus.textContent = wants ? text.errors.needKey : "";
      return;
    }
    cipherStatus.textContent = "";
    set("cipher", plain === "" ? "" : encrypt(plain, key));
    const result = cipherIn.trim() === "" ? null : decrypt(cipherIn, key);
    set("plainOut", result?.ok ? result.text : "");
    say("cipherIn", result && !result.ok ? text.errors[result.error] : "");
  }

  update();

  return () => {
    stopTheme();
    root.replaceChildren();
  };
}
