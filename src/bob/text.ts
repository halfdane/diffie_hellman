/** All words of the Bob form. One object per language. */
export interface BobText {
  pageTitle: string;
  title: string;
  intro: string;
  publicTag: string;
  secretTag: string;
  /** Label of the theme switch. The button is pressed while the dark theme is on. */
  darkTheme: string;
  rowsHeading: string;
  rowsHint: string;
  bitHeading: string;
  bitHint: string;
  bit0: string;
  bit1: string;
  stepsHeading: string;
  stepsEmpty: string;
  labelX: string;
  labelY: string;
  labelRhs: string;
  /** The step for bit 1 and for bit 0. */
  bitAdd: string;
  bitNothing: string;
  resultHeading: string;
  resultHint: string;
  needRow: string;
  needBit: string;
  reset: string;
}
