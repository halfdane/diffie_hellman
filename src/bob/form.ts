import { currentTheme, onThemeChange, setTheme } from "../deck/theme";
import { type Bit, bobWork, HALF, Q, ROWS } from "../math/lwe";
import "./bob.css";
import type { BobText } from "./text";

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

/** The sum of some numbers, written out: `31 + 45 + 8 = 84`, and `mod 97 = 17` when it is 97 or more. */
export function sumLine(terms: readonly number[], sum: number): string {
  const base = `${terms.join(" + ")} = ${sum}`;
  return sum >= Q ? `${base}, mod ${Q} = ${sum % Q}` : base;
}

/**
 * Builds the Bob form into `root`. Every output is a pure function of the checked rows and the
 * chosen bit. Nothing is stored and nothing goes to a server.
 * `prefix` keeps ids unique. Returns a function that removes the form and stops its listeners.
 */
export function mountBob(
  root: HTMLElement,
  text: BobText,
  prefix = "bob",
): () => void {
  const id = (name: string) => `${prefix}-${name}`;

  const main = el("main", "bob");

  const theme = el("button", "bob-theme", text.darkTheme);
  theme.type = "button";
  const showTheme = () =>
    theme.setAttribute("aria-pressed", String(currentTheme() === "dark"));
  theme.addEventListener("click", () => {
    setTheme(currentTheme() === "dark" ? "light" : "dark");
    showTheme();
  });
  const stopTheme = onThemeChange(showTheme);
  showTheme();

  const head = el("header", "bob-head");
  head.append(el("h1", "bob-title", text.title), theme);

  const group = (kind: "public" | "secret", heading: string, hint: string) => {
    const section = el("section", "bob-group");
    section.dataset.kind = kind;
    const title = el("h2", "bob-heading");
    title.append(
      el("span", "", heading),
      el(
        "span",
        "bob-tag",
        kind === "public" ? text.publicTag : text.secretTag,
      ),
    );
    section.append(title, el("p", "bob-hint", hint));
    return section;
  };

  // 1. the rows
  const rowsGroup = group("public", text.rowsHeading, text.rowsHint);
  const rowBoxes: HTMLInputElement[] = [];
  const rows = el("div", "bob-rows");
  ROWS.forEach((row, i) => {
    const label = el("label", "bob-row");
    const box = el("input", "bob-check");
    box.type = "checkbox";
    box.id = id(`row-${i}`);
    box.value = String(i);
    rowBoxes.push(box);
    label.append(
      box,
      el("span", "bob-equation", `${row.cx} x + ${row.cy} y = ${row.rhs}`),
    );
    rows.append(label);
  });
  rowsGroup.append(rows);

  // 2. the bit
  const bitGroup = group("secret", text.bitHeading, text.bitHint);
  const bitSet = el("fieldset", "bob-bits");
  const bitInputs: HTMLInputElement[] = [];
  for (const bit of [0, 1] as const) {
    const label = el("label", "bob-bit");
    const radio = el("input", "bob-radio");
    radio.type = "radio";
    radio.name = id("bit");
    radio.id = id(`bit-${bit}`);
    radio.value = String(bit);
    bitInputs.push(radio);
    label.append(radio, el("span", "", bit === 0 ? text.bit0 : text.bit1));
    bitSet.append(label);
  }
  bitGroup.append(bitSet);

  // 3. the steps
  const stepsGroup = el("section", "bob-group bob-steps-group");
  stepsGroup.append(el("h2", "bob-heading", text.stepsHeading));
  const steps = el("div", "bob-steps");
  steps.id = id("steps");
  steps.setAttribute("aria-live", "polite");
  stepsGroup.append(steps);

  // 4. the three numbers for Alice
  const result = group("public", text.resultHeading, text.resultHint);
  result.classList.add("bob-result");
  const numbers = el("div", "bob-numbers");
  numbers.setAttribute("aria-live", "polite");
  const outputs: Record<"x" | "y" | "rhs", HTMLElement> = {
    x: el("output", "bob-number-value"),
    y: el("output", "bob-number-value"),
    rhs: el("output", "bob-number-value"),
  };
  for (const [key, label] of [
    ["x", text.labelX],
    ["y", text.labelY],
    ["rhs", text.labelRhs],
  ] as const) {
    const cell = el("div", "bob-number");
    outputs[key].id = id(`out-${key}`);
    cell.append(el("span", "bob-number-label", label), outputs[key]);
    numbers.append(cell);
  }
  const status = el("p", "bob-status");
  status.id = id("status");
  status.setAttribute("aria-live", "polite");
  result.append(numbers, status);

  const reset = el("button", "bob-reset", text.reset);
  reset.type = "button";

  main.append(
    head,
    el("p", "bob-intro", text.intro),
    rowsGroup,
    bitGroup,
    stepsGroup,
    result,
    reset,
  );
  root.replaceChildren(main);

  const picked = (): number[] =>
    rowBoxes.flatMap((b, i) => (b.checked ? [i] : []));
  const chosenBit = (): Bit | null => {
    const on = bitInputs.find((r) => r.checked);
    return on ? (Number(on.value) as Bit) : null;
  };

  function update(): void {
    const bit = chosenBit();
    const work = bobWork(picked(), bit);

    steps.replaceChildren();
    if (!work) {
      steps.append(el("p", "bob-step bob-step--empty", text.stepsEmpty));
    } else {
      const line = (label: string, math: string): HTMLElement => {
        const p = el("p", "bob-step");
        p.append(el("span", "bob-step-label", label), el("span", "", math));
        return p;
      };
      steps.append(
        line(
          text.labelX,
          sumLine(
            work.rows.map((r) => r.cx),
            work.raw.cx,
          ),
        ),
        line(
          text.labelY,
          sumLine(
            work.rows.map((r) => r.cy),
            work.raw.cy,
          ),
        ),
        line(
          text.labelRhs,
          sumLine(
            work.rows.map((r) => r.rhs),
            work.raw.rhs,
          ),
        ),
      );
      if (bit === 1) {
        const shifted = work.reduced.rhs + HALF;
        steps.append(
          line(
            text.bitAdd,
            `${work.reduced.rhs} + ${HALF} = ${shifted}${
              shifted >= Q ? `, mod ${Q} = ${shifted % Q}` : ""
            }`,
          ),
        );
      } else if (bit === 0) {
        steps.append(line(text.bitNothing, String(work.reduced.rhs)));
      }
    }

    const sent = work?.sent ?? null;
    outputs.x.textContent = sent ? String(sent.cx) : "";
    outputs.y.textContent = sent ? String(sent.cy) : "";
    outputs.rhs.textContent = sent ? String(sent.rhs) : "";
    status.textContent = !work
      ? text.needRow
      : bit === null
        ? text.needBit
        : "";
  }

  for (const input of [...rowBoxes, ...bitInputs])
    input.addEventListener("change", update);
  reset.addEventListener("click", () => {
    for (const input of [...rowBoxes, ...bitInputs]) input.checked = false;
    update();
  });
  update();

  return () => {
    stopTheme();
    root.replaceChildren();
  };
}
