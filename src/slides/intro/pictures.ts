/**
 * Pictograms of slide 2, drawn as inline SVG so they take their colours from the theme.
 * Roles are recognisable by props, not by faces (see specs/08-intro.md):
 * the customer pushes a cart, the shop has a sign, the hacker wears a balaclava,
 * the agent wears a tuxedo and a bow tie and raises a pistol beside his face, M sits behind a desk with
 * his initial, the villain is bald, wears a high collar and holds a white cat.
 *
 * Every picture uses a 100 x 100 viewBox. Colours come from classes in slide.css, never from
 * literals. Words (the shop sign) come from the language file.
 */

const NS = "http://www.w3.org/2000/svg";

/** Colour roles of the pictograms. Each maps to a class `intro-pic-<role>` in slide.css. */
type Paint =
  | "ink"
  | "inkEdge"
  | "lapel"
  | "line"
  | "light"
  | "mid"
  | "surface"
  | "a"
  | "b"
  | "code"
  | "glow"
  | "label";

type Shape = [
  tag: "circle" | "ellipse" | "rect" | "path" | "line" | "text",
  paint: Paint,
  attrs: Record<string, string | number>,
  text?: string,
];

export type PictureId =
  | "client"
  | "shop"
  | "hacker"
  | "agent"
  | "hq"
  | "villain"
  | "codebook";

function shapes(id: PictureId, sign: string): Shape[] {
  switch (id) {
    case "client":
      return [
        ["circle", "ink", { cx: 30, cy: 18, r: 8 }],
        ["rect", "ink", { x: 22, y: 28, width: 16, height: 34, rx: 6 }],
        ["rect", "ink", { x: 23, y: 58, width: 6, height: 32, rx: 3 }],
        ["rect", "ink", { x: 31, y: 58, width: 6, height: 32, rx: 3 }],
        ["line", "line", { x1: 36, y1: 38, x2: 52, y2: 48, "stroke-width": 5 }],
        ["rect", "a", { x: 62, y: 38, width: 18, height: 16, rx: 2 }],
        [
          "path",
          "line",
          { d: "M50 48 H57 L61 74 H84 L88 52 H59", "stroke-width": 4 },
        ],
        ["circle", "ink", { cx: 65, cy: 84, r: 5 }],
        ["circle", "ink", { cx: 81, cy: 84, r: 5 }],
      ];
    case "shop":
      return [
        [
          "rect",
          "surface",
          { x: 12, y: 40, width: 76, height: 52, "stroke-width": 3 },
        ],
        ["path", "b", { d: "M8 40 L14 28 H86 L92 40 Z" }],
        [
          "path",
          "light",
          {
            d: "M26 28 L23 40 H35 L36 28 Z M46 28 L45 40 H55 L54 28 Z M64 28 L65 40 H77 L74 28 Z",
            "stroke-width": 0,
          },
        ],
        ["rect", "ink", { x: 18, y: 6, width: 64, height: 20, rx: 3 }],
        ["text", "label", { x: 50, y: 21, "font-size": 15 }, sign],
        [
          "rect",
          "light",
          { x: 18, y: 50, width: 32, height: 24, "stroke-width": 2.5 },
        ],
        ["rect", "ink", { x: 58, y: 54, width: 22, height: 38 }],
        ["circle", "light", { cx: 75, cy: 74, r: 1.8, "stroke-width": 0 }],
      ];
    case "hacker":
      return [
        // fills the whole card (its radius is 12 px on a 160 px picture, so 7.5 units)
        ["rect", "glow", { x: 0, y: 0, width: 100, height: 100, rx: 7.5 }],
        ["path", "ink", { d: "M14 80 Q16 54 50 52 Q84 54 86 80 Z" }],
        ["ellipse", "ink", { cx: 50, cy: 31, rx: 16, ry: 19 }],
        [
          "rect",
          "light",
          { x: 37, y: 24, width: 26, height: 9, rx: 4.5, "stroke-width": 0 },
        ],
        ["circle", "ink", { cx: 44, cy: 28.5, r: 2.4 }],
        ["circle", "ink", { cx: 56, cy: 28.5, r: 2.4 }],
        [
          "ellipse",
          "light",
          { cx: 50, cy: 41, rx: 4, ry: 2.4, "stroke-width": 0 },
        ],
        [
          "path",
          "light",
          { d: "M18 96 L26 76 H74 L82 96 Z", "stroke-width": 2.5 },
        ],
        ["path", "line", { d: "M28 84 H72 M24 90 H76", "stroke-width": 1.5 }],
        ["ellipse", "ink", { cx: 36, cy: 79, rx: 6, ry: 3.5 }],
        ["ellipse", "ink", { cx: 64, cy: 79, rx: 6, ry: 3.5 }],
      ];
    case "agent": {
      // The classic pose (after a reference picture from the author): black tuxedo, white
      // shirt, bow tie, the pistol raised beside the face, the arms crossed in front of the
      // chest. The arms are black on black, so only cuffs, hands and the pistol show.
      const gun = "translate(57 41) rotate(-45)";
      return [
        [
          "path",
          "ink",
          { d: "M14 100 L18 56 Q22 41 42 40 Q62 41 66 56 L70 100 Z" },
        ],
        ["path", "light", { d: "M34 41 L42 64 L50 41 Z", "stroke-width": 0 }],
        ["path", "lapel", { d: "M30 46 L40 67 M54 46 L44 67" }],
        ["path", "ink", { d: "M36 41 L42 44.5 L48 41 V48 L42 44.5 L36 48 Z" }],
        ["circle", "light", { cx: 42, cy: 26, r: 11, "stroke-width": 2.5 }],
        [
          "path",
          "ink",
          {
            d: "M31 25 Q30 10 43 10 Q55 10 54 21 Q51 15 41 16.5 Q35 17.5 31 25 Z",
          },
        ],
        // level eyebrows, eyes, a straight mouth: cool, not angry
        [
          "path",
          "line",
          {
            d: "M35.5 22.2 L40.5 22.9 M43.5 22.9 L48.5 22.2",
            "stroke-width": 2.2,
          },
        ],
        ["circle", "ink", { cx: 38.5, cy: 25.8, r: 1.2 }],
        ["circle", "ink", { cx: 45.5, cy: 25.8, r: 1.2 }],
        ["path", "line", { d: "M39.5 31.5 L45 31", "stroke-width": 1.6 }],
        // the lower hand holds the elbow of the gun arm
        [
          "rect",
          "light",
          { x: 56, y: 73, width: 10, height: 9, rx: 3.5, "stroke-width": 1.6 },
        ],
        // cuff, pistol and fist, drawn in the pistol's frame: x along the barrel
        [
          "rect",
          "light",
          {
            x: -13,
            y: -2,
            width: 8,
            height: 13,
            rx: 1,
            "stroke-width": 1.6,
            transform: gun,
          },
        ],
        [
          "path",
          "inkEdge",
          { d: "M-3 -5 H24 V2 H7 L9.5 13 H2 L-1 2 H-3 Z", transform: gun },
        ],
        [
          "rect",
          "light",
          {
            x: -5,
            y: -1,
            width: 11,
            height: 12,
            rx: 3.5,
            "stroke-width": 1.6,
            transform: gun,
          },
        ],
      ];
    }
    case "hq":
      return [
        [
          "path",
          "ink",
          { d: "M26 78 L29 52 Q32 42 50 41 Q68 42 71 52 L74 78 Z" },
        ],
        ["path", "light", { d: "M44 42 L50 56 L56 42 Z", "stroke-width": 0 }],
        ["path", "ink", { d: "M48.5 43 H51.5 L52.5 55 L50 58 L47.5 55 Z" }],
        ["circle", "light", { cx: 50, cy: 26, r: 12, "stroke-width": 2.5 }],
        [
          "path",
          "mid",
          {
            d: "M38 24 Q38 16 42 14 Q40 20 41 28 Z M62 24 Q62 16 58 14 Q60 20 59 28 Z",
          },
        ],
        [
          "rect",
          "surface",
          { x: 6, y: 72, width: 88, height: 24, rx: 2, "stroke-width": 3 },
        ],
        ["rect", "ink", { x: 36, y: 76, width: 28, height: 14, rx: 2 }],
        ["text", "label", { x: 50, y: 87.5, "font-size": 12 }, "M"],
      ];
    case "villain":
      return [
        [
          "path",
          "mid",
          {
            d: "M20 96 L24 54 Q28 42 50 41 Q72 42 76 54 L80 96 Z",
            "stroke-width": 2.5,
          },
        ],
        [
          "rect",
          "mid",
          { x: 41, y: 37, width: 18, height: 8, rx: 2, "stroke-width": 2.5 },
        ],
        ["circle", "ink", { cx: 50, cy: 52, r: 1.6 }],
        ["circle", "light", { cx: 50, cy: 24, r: 13, "stroke-width": 2.5 }],
        ["path", "line", { d: "M30 82 Q16 80 18 70", "stroke-width": 3 }],
        [
          "ellipse",
          "light",
          { cx: 50, cy: 82, rx: 22, ry: 11, "stroke-width": 2.5 },
        ],
        [
          "path",
          "light",
          {
            d: "M62 66 L63 56 L69 62 Z M71 62 L76 56 L76 67 Z",
            "stroke-width": 2.5,
          },
        ],
        ["circle", "light", { cx: 69, cy: 70, r: 8.5, "stroke-width": 2.5 }],
        ["circle", "ink", { cx: 66.5, cy: 69, r: 1.2 }],
        ["circle", "ink", { cx: 72, cy: 69, r: 1.2 }],
      ];
    case "codebook": {
      const rows: Shape[] = [];
      const widths = [24, 20, 26, 18, 24, 22];
      widths.forEach((w, i) => {
        rows.push([
          "rect",
          "ink",
          { x: 18, y: 26 + i * 8, width: w, height: 3, rx: 1.5 },
        ]);
        rows.push([
          "rect",
          "ink",
          {
            x: 56,
            y: 26 + i * 8,
            width: widths[(i + 3) % widths.length] ?? 20,
            height: 3,
            rx: 1.5,
          },
        ]);
      });
      return [
        [
          "rect",
          "light",
          { x: 10, y: 16, width: 80, height: 68, rx: 3, "stroke-width": 3 },
        ],
        ["line", "line", { x1: 50, y1: 16, x2: 50, y2: 84, "stroke-width": 2 }],
        ...rows,
        ["path", "b", { d: "M60 90 L86 64 L92 70 L66 96 Z" }],
        ["path", "ink", { d: "M60 90 L66 96 L56 99 Z" }],
      ];
    }
  }
}

/** Builds a pictogram. `label` is its accessible name. `sign` is the text on the shop sign. */
export function picture(
  id: PictureId,
  label: string,
  sign = "",
): SVGSVGElement {
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("class", `intro-pic intro-pic--${id}`);
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", label);
  for (const [tag, paint, attrs, content] of shapes(id, sign)) {
    const node = document.createElementNS(NS, tag);
    node.setAttribute("class", `intro-pic-${paint}`);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
    if (content !== undefined) node.textContent = content;
    svg.append(node);
  }
  return svg;
}
