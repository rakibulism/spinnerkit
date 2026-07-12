import { spinSweepOpacity } from "./spin-variant";

/** Shared by every sk-triangle-* file — all twenty use this 7×7 grid centered at (3,3). */
const CENTER_ROW = 3;
const CENTER_COL = 3;
const MAX_RADIUS = Math.hypot(CENTER_ROW, CENTER_COL);

export function triangleSpinOpacity(row: number, col: number, sweepAngle: number): number {
  const dy = row - CENTER_ROW;
  const dx = col - CENTER_COL;
  const angle = Math.atan2(dy, dx);
  const radiusNormalized = Math.min(1, Math.hypot(dy, dx) / MAX_RADIUS);
  return spinSweepOpacity(angle, radiusNormalized, sweepAngle);
}
