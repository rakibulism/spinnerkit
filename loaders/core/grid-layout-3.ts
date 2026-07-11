import { GRID_SIZE_3 } from "./patterns-3";

export function getGrid3Layout(
  size: number,
  dotSize: number,
  cellPadding?: number
): { gap: number; gridSpan: number } {
  const n = GRID_SIZE_3;
  if (cellPadding != null) {
    const gap = Math.max(0, cellPadding);
    const gridSpan = dotSize * n + gap * (n - 1);
    return { gap, gridSpan };
  }
  const gap = Math.max(0, Math.floor((size - dotSize * n) / (n - 1)));
  return { gap, gridSpan: size };
}
