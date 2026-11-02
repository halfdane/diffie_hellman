/**
 * Pure model of slide 2. A scene says what is on stage in one step. No DOM here.
 * Scenes are built by applying changes in step order, so a step only lists what is new.
 */

export const stepIds = [
  "client",
  "shop",
  "secret",
  "line",
  "to-middle",
  "tap",
  "hacker",
  "leak",
  "agent",
  "hq",
  "villain",
  "codebooks",
  "sum",
  "encrypted",
  "enc-middle",
  "enc-leak",
  "decrypt",
  "decrypted",
  "present",
  "no-codebooks",
  "key",
] as const;
export type StepId = (typeof stepIds)[number];

/** Text of the moving numbers. The values live in the language file. */
export type TextKey =
  | "secret"
  | "sum"
  | "encrypted"
  | "decrypt"
  | "withKey"
  | "key";

/** Alt texts of the pictures. The values live in the language file. */
export type AltKey =
  | "clientAlt"
  | "shopAlt"
  | "hackerAlt"
  | "agentAlt"
  | "hqAlt"
  | "villainAlt"
  | "codebookAlt";

/**
 * `shopSign` is the word on the shop sign (a brand name, so it is text, not part of the picture).
 * `pictureStyle` names the drawing style (`?style=`), filled in from the URL option.
 */
export type Slot = TextKey | AltKey | "shopSign" | "pictureStyle";

type Cast = "normal" | "bond";
export type Pos = "client" | "middle" | "server" | "hacker";

interface Moving {
  show: boolean;
  text: TextKey;
  pos: Pos;
}

export interface Scene {
  cast: Cast;
  client: boolean;
  server: boolean;
  hacker: boolean;
  line: boolean;
  tap: boolean;
  tapLine: boolean;
  codebooks: boolean;
  message: Moving;
  copy: Moving;
  /** The step starts a new scene: everything changes at once, without sliding. */
  snap: boolean;
  /**
   * The copy splits off the message in this step: it appears where the message is and moves
   * from there (a listener copies the data). Without it, a copy appears in its own place
   * (the key on the shop side does not travel the wire).
   */
  split: boolean;
}

type Change = Omit<Partial<Scene>, "message" | "copy"> & {
  message?: Partial<Moving>;
  copy?: Partial<Moving>;
};

const EMPTY: Scene = {
  cast: "normal",
  client: false,
  server: false,
  hacker: false,
  line: false,
  tap: false,
  tapLine: false,
  codebooks: false,
  message: { show: false, text: "secret", pos: "client" },
  copy: { show: false, text: "secret", pos: "middle" },
  snap: false,
  split: false,
};

/** A new scene replaces everything. Used for the two scene changes. */
const FRESH = (c: Change): Change => ({
  ...EMPTY,
  ...c,
  message: { ...EMPTY.message, ...c.message },
  copy: { ...EMPTY.copy, ...c.copy },
});

/** What is new in each step. This table is the whole behaviour of the slide. */
const CHANGES: Record<StepId, Change> = {
  // Plain internet: a customer, a shop and a listener on the line.
  client: { client: true, snap: true },
  shop: { server: true },
  secret: { message: { show: true } },
  line: { line: true },
  "to-middle": { message: { pos: "middle" } },
  tap: { tap: true },
  hacker: { tapLine: true, hacker: true },
  leak: {
    message: { pos: "server" },
    copy: { show: true, pos: "hacker" },
    split: true,
  },
  // The agent story with a code book.
  agent: FRESH({ cast: "bond", client: true, snap: true }),
  hq: { server: true, line: true, message: { show: true } },
  villain: { tap: true, tapLine: true, hacker: true },
  codebooks: { codebooks: true },
  sum: { message: { text: "sum" } },
  encrypted: { message: { text: "encrypted" }, copy: { text: "encrypted" } },
  "enc-middle": { message: { pos: "middle" } },
  "enc-leak": {
    message: { pos: "server" },
    copy: { show: true, pos: "hacker" },
    split: true,
  },
  decrypt: { message: { text: "decrypt" } },
  decrypted: { message: { text: "secret" } },
  // Back to the present: no code book from the shop, so a key is needed.
  present: FRESH({
    client: true,
    server: true,
    hacker: true,
    line: true,
    tap: true,
    tapLine: true,
    codebooks: true,
    message: { show: true },
    copy: { pos: "server" },
    snap: true,
  }),
  "no-codebooks": { codebooks: false },
  key: {
    message: { text: "withKey" },
    copy: { show: true, text: "key", pos: "server" },
  },
};

function apply(prev: Scene, change: Change): Scene {
  return {
    ...prev,
    ...change,
    message: { ...prev.message, ...change.message },
    copy: { ...prev.copy, ...change.copy },
    snap: change.snap ?? false,
    split: change.split ?? false,
  } as Scene;
}

const SCENES: Scene[] = (() => {
  const out: Scene[] = [];
  let scene = EMPTY;
  for (const id of stepIds) {
    scene = apply(scene, CHANGES[id]);
    out.push(scene);
  }
  return out;
})();

/** The scene of a step. Out-of-range steps are clamped. */
export function sceneAt(step: number): Scene {
  const i = Math.min(Math.max(Math.trunc(step) || 0, 0), SCENES.length - 1);
  return SCENES[i] as Scene;
}

type Shows = ReadonlyArray<Partial<Record<Slot, string>> | undefined>;

/** The text of a slot. It is defined in the step where it first appears, in step order. */
export function findSlot(shows: Shows, key: Slot): string {
  for (const show of shows) {
    const value = show?.[key];
    if (value !== undefined) return value;
  }
  return "";
}
