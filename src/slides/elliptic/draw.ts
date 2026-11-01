import { svgEl } from "../dom";
import { LIM, type Pt } from "./model";
import { type ModPt, P_MOD } from "./modular";

export const fmt = (v: number): string => String(Math.round(v * 1000) / 1000);

/** Maths point to SVG coordinates (the y axis points down in SVG). */
export const sx = (p: Pt) => p.x;
export const sy = (p: Pt) => -p.y;

export function tangentLine(p: Pt, slope: number): SVGLineElement {
  const X = LIM + 1;
  return svgEl("line", "elliptic-tangent", {
    x1: fmt(-X),
    y1: fmt(-(p.y + slope * (-X - p.x))),
    x2: fmt(X),
    y2: fmt(-(p.y + slope * (X - p.x))),
  });
}

export function jumpLine(from: Pt, to: Pt): SVGElement[] {
  const dir = Math.sign(sy(to) - sy(from)) || 1;
  const gap = 0.16;
  const end = sy(to) - dir * gap;
  const line = svgEl("line", "elliptic-jump", {
    x1: fmt(sx(from)),
    y1: fmt(sy(from)),
    x2: fmt(sx(to)),
    y2: fmt(end),
  });
  const head = svgEl("path", "elliptic-arrow", {
    d: `M${fmt(sx(to))},${fmt(end)}l-0.12,${fmt(-dir * 0.26)}h0.24z`,
  });
  return [line, head];
}

export function label(p: Pt, n: number): SVGTextElement {
  const t = svgEl("text", "elliptic-label", {
    "font-size": 0.45,
    x: fmt(sx(p) + 0.18),
    y: fmt(sy(p) - 0.18),
  });
  t.textContent = String(n + 1);
  return t;
}

/** Modulo view: residues 0..p-1, drawn with y up. Units are residues. */
export const MOD_PAD = 5;
export const mx = (p: ModPt) => p.x;
export const my = (p: ModPt) => P_MOD - 1 - p.y;

export function modArrow(from: ModPt, to: ModPt, old: boolean): SVGElement[] {
  const x1 = mx(from);
  const y1 = my(from);
  const dx = mx(to) - x1;
  const dy = my(to) - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const gap = 2.6;
  const ex = mx(to) - ux * gap;
  const ey = my(to) - uy * gap;
  const head = 2.4;
  const cls = old ? " elliptic-mod-jump--old" : "";
  return [
    svgEl("line", `elliptic-mod-jump${cls}`, {
      x1: fmt(x1 + ux * gap),
      y1: fmt(y1 + uy * gap),
      x2: fmt(ex),
      y2: fmt(ey),
    }),
    svgEl("path", `elliptic-mod-arrow${cls}`, {
      d: `M${fmt(ex + ux * head)},${fmt(ey + uy * head)}L${fmt(ex - uy * head * 0.5)},${fmt(ey + ux * head * 0.5)}L${fmt(ex + uy * head * 0.5)},${fmt(ey - ux * head * 0.5)}z`,
    }),
  ];
}

export function modLabel(p: ModPt, n: number): SVGTextElement {
  const t = svgEl("text", "elliptic-mod-label", {
    "font-size": 5,
    x: fmt(mx(p) + 2),
    y: fmt(my(p) - 2),
  });
  t.textContent = String(n);
  return t;
}
