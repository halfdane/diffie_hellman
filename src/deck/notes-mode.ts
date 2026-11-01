/**
 * Where the notes are shown. `read`: the reading text below the slide. `below`: the narration
 * below the slide (also the fallback when the popup is blocked). `window`: a second window.
 */
export type NotesMode = "read" | "below" | "window" | "off";

export type NotesStep = "read" | "popup" | "off";

/**
 * What the key `n` does: read -> popup -> off -> read. `?notes=below` starts at `below`, and `n`
 * tries the popup from there too. After a blocked popup (`blocked`) the next `n` turns the notes off.
 */
export function notesStep(mode: NotesMode, blocked: boolean): NotesStep {
  if (mode === "off") return "read";
  if (mode === "read" || (mode === "below" && !blocked)) return "popup";
  return "off";
}
