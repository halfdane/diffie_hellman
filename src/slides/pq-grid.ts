/**
 * Drawing helpers for the 97 x 97 field of residues (slides pq-eq-mod and pq-candidates).
 * A cell (x, y) is drawn with x to the right and y up. Pure functions of their input.
 */
import { Q } from "../math/lwe";
import type { CanvasPaint } from "./pq-canvas";

export const FIELD_SIZE = 800;
const MARGIN = 20;
const CELL = (FIELD_SIZE - 2 * MARGIN) / (Q - 1);

/** Centre of a cell in logical canvas units. */
export const cellCentre = (x: number, y: number): [number, number] => [
  MARGIN + x * CELL,
  MARGIN + (Q - 1 - y) * CELL,
];

/** The empty field: a faint dot on every cell and the two axes. */
export function drawBackdrop(p: CanvasPaint): void {
  const { ctx } = p;
  ctx.globalAlpha = 0.35;
  ctx.fillStyle = p.color("axis");
  for (let x = 0; x < Q; x++) {
    for (let y = 0; y < Q; y++) {
      const [cx, cy] = cellCentre(x, y);
      ctx.fillRect(cx - 0.9, cy - 0.9, 1.8, 1.8);
    }
  }
  ctx.globalAlpha = 1;
  ctx.strokeStyle = p.color("axis");
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(MARGIN / 2, FIELD_SIZE - MARGIN / 2);
  ctx.lineTo(FIELD_SIZE - MARGIN / 2, FIELD_SIZE - MARGIN / 2);
  ctx.moveTo(MARGIN / 2, FIELD_SIZE - MARGIN / 2);
  ctx.lineTo(MARGIN / 2, MARGIN / 2);
  ctx.stroke();
}

export type Shape = "circle" | "square";

/** Dots of one kind. Circles and squares differ in shape, so colour is not the only cue. */
export function drawCells(
  p: CanvasPaint,
  cells: readonly (readonly [number, number])[],
  colorKey: string,
  shape: Shape,
  size: number,
): void {
  const { ctx } = p;
  ctx.fillStyle = p.color(colorKey);
  if (shape === "square") {
    for (const [x, y] of cells) {
      const [cx, cy] = cellCentre(x, y);
      ctx.fillRect(cx - size, cy - size, size * 2, size * 2);
    }
    return;
  }
  // One path for all circles: thousands of separate fills would be slow in an animation.
  ctx.beginPath();
  for (const [x, y] of cells) {
    const [cx, cy] = cellCentre(x, y);
    ctx.moveTo(cx + size, cy);
    ctx.arc(cx, cy, size, 0, 2 * Math.PI);
  }
  ctx.fill();
}

/** A ring around one cell, with a halo in the background colour so it stays visible on dots. */
export function drawRing(p: CanvasPaint, x: number, y: number): void {
  const { ctx } = p;
  const [cx, cy] = cellCentre(x, y);
  for (const [colorKey, width] of [
    ["bg", 9],
    ["text", 4],
  ] as const) {
    ctx.strokeStyle = p.color(colorKey);
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.arc(cx, cy, 15, 0, 2 * Math.PI);
    ctx.stroke();
  }
}
