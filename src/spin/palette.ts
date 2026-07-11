export const AUTO_PALETTE = ["#6366f1", "#22d3ee", "#f472b6", "#facc15", "#34d399", "#fb7185"];

export function paletteColor(index: number) {
  return AUTO_PALETTE[index % AUTO_PALETTE.length];
}
