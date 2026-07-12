/**
 * Real per-dot "Spin" motion: a radar-style sweep computed from each dot's actual
 * polar angle/radius around the loader's own center — not a whole-frame rotation.
 * The sweep is given a slight radius-dependent twist so outer rings visibly lag
 * inner ones, reading as a spiral vortex rather than a rigid rotating disc.
 */

const SPIN_BASE_OPACITY = 0.08;
const SPIN_PEAK_OPACITY = 0.94;
const SPIN_BEAM_WIDTH = Math.PI / 2.4;
const SPIN_TWIST = Math.PI * 0.55;

function smoothstep01(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped * clamped * (3 - 2 * clamped);
}

/** Shortest signed distance between two angles, wrapped into [0, PI]. */
function angularDistance(a: number, b: number): number {
  const twoPi = Math.PI * 2;
  let diff = (a - b) % twoPi;
  diff = ((diff % twoPi) + twoPi) % twoPi;
  return diff > Math.PI ? twoPi - diff : diff;
}

export function spinSweepOpacity(angleFromCenter: number, radiusNormalized: number, sweepAngle: number): number {
  const effectiveAngle = angleFromCenter + radiusNormalized * SPIN_TWIST;
  const distance = angularDistance(effectiveAngle, sweepAngle);
  const glow = smoothstep01(1 - distance / SPIN_BEAM_WIDTH);
  return SPIN_BASE_OPACITY + glow * (SPIN_PEAK_OPACITY - SPIN_BASE_OPACITY);
}
