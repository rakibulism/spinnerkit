/**
 * Inline `style` helpers so SSR and the client produce the same serialized CSS
 * (React/Next can emit "Npx" and rounded opacity in HTML while the tree uses numbers).
 */

export function stylePx(n: number): string {
  // Round before stringifying so long irrational values (e.g. trig-computed positions) can't
  // serialize to a different number of significant digits on the server vs. the client.
  return `${Math.round(n * 1e3) / 1e3}px`;
}

export function styleOpacity(opacity: number): number {
  return Math.round(opacity * 1e6) / 1e6;
}

/** Same rounding as `styleOpacity`, for any other numeric CSS custom property (angle, radius, distance…). */
export function styleNumber(n: number): number {
  return Math.round(n * 1e6) / 1e6;
}
