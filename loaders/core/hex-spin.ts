import { spinSweepOpacity } from "./spin-variant";

/** Shared by every sk-hex-* file — all ten use this exact row/col hexagon layout. */
const ROW_COUNTS = [3, 4, 5, 4, 3] as const;
const CENTER_ROW = 2;
const MAX_RADIUS = Math.hypot(CENTER_ROW, (ROW_COUNTS[2] - 1) / 2);

function centerColForRow(row: number): number {
  return (ROW_COUNTS[row] - 1) / 2;
}

export function hexSpinOpacity(row: number, col: number, sweepAngle: number): number {
  const dy = row - CENTER_ROW;
  const dx = col - centerColForRow(row);
  const angle = Math.atan2(dy, dx);
  const radiusNormalized = Math.min(1, Math.hypot(dy, dx) / MAX_RADIUS);
  return spinSweepOpacity(angle, radiusNormalized, sweepAngle);
}
