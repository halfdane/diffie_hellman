/** Digit grouping for the calculator. Pure. Groups make long numbers easy to read aloud. */

const ONLY_DIGITS_AND_SPACES = /^[\d\s]*$/;

/** "12345678" -> "12 345 678". Anything that is not only digits and spaces stays as it is. */
export function formatDigits(value: string): string {
  if (!ONLY_DIGITS_AND_SPACES.test(value)) return value;
  const digits = value.replace(/\s/g, "");
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

/**
 * Regroups a value while the user types, and puts the caret after the same digit as before.
 * Invalid input is left alone, so the user sees exactly what was typed.
 */
export function regroupDigits(
  value: string,
  caret: number,
): { value: string; caret: number } {
  if (!ONLY_DIGITS_AND_SPACES.test(value)) return { value, caret };
  const before = value.slice(0, caret).replace(/\D/g, "").length;
  const next = formatDigits(value);
  let seen = 0;
  let pos = 0;
  while (pos < next.length && seen < before) {
    if (/\d/.test(next[pos] as string)) seen++;
    pos++;
  }
  return { value: next, caret: pos };
}
