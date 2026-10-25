import type { DecryptError } from "../math/cipher";

export type FieldId =
  | "g"
  | "p"
  | "a"
  | "A"
  | "B"
  | "K"
  | "plain"
  | "cipher"
  | "cipherIn"
  | "plainOut";

export interface FieldText {
  label: string;
  hint: string;
}

/** All words of the calculator page. One object per language. */
export interface CalcText {
  pageTitle: string;
  title: string;
  intro: string;
  exchangeHeading: string;
  cipherHeading: string;
  cipherIntro: string;
  publicTag: string;
  secretTag: string;
  diceLabel: string;
  fields: Record<FieldId, FieldText>;
  errors: Record<"digits" | "zeroModulus" | "needKey", string> &
    Record<DecryptError, string>;
}
