"use client";

import type { CSSProperties } from "react";

import { cx } from "@/components/ui/spinnerkit-core";
import { triangleSpinOpacity } from "@/components/ui/spinnerkit-core";
import { resolveSkColorTokens } from "@/components/ui/spinnerkit-core";
import { useSpinnerkitPhases } from "@/components/ui/spinnerkit-hooks";
import { styleOpacity, stylePx } from "@/components/ui/spinnerkit-core";
import { remapOpacityToTriplet } from "@/components/ui/spinnerkit-core";
import { skBloomRootActive, skDotBloomParts } from "@/components/ui/spinnerkit-core";
import { useCyclePhase } from "@/components/ui/spinnerkit-hooks";
import { usePrefersReducedMotion } from "@/components/ui/spinnerkit-hooks";
import type { SpinnerkitCommonProps } from "@/components/ui/spinnerkit-core";

export type SkTriangle9Props = SpinnerkitCommonProps;

const GRID_SIZE = 7;

const BASE_OPACITY = 0.14;
const HIGH_OPACITY = 0.96;

const TRIANGLE_CELLS = new Set([
  "1,3",
  "2,2",
  "2,4",
  "3,1",
  "3,3",
  "3,5",
  "4,0",
  "4,2",
  "4,4",
  "4,6"
]);

const DELTAS_8: ReadonlyArray<readonly [number, number]> = [
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [0, -1],
  [0, 1],
  [1, -1],
  [1, 0],
  [1, 1]
];

function buildBfsRingFromCenter(): Map<string, number> {
  const dist = new Map<string, number>();
  const start = "3,3";
  if (!TRIANGLE_CELLS.has(start)) {
    return dist;
  }

  const queue: [number, number][] = [[3, 3]];
  dist.set(start, 0);
  let head = 0;

  while (head < queue.length) {
    const [r, c] = queue[head]!;
    head += 1;
    const d = dist.get(`${r},${c}`)!;

    for (const [dr, dc] of DELTAS_8) {
      const nr = r + dr;
      const nc = c + dc;
      const key = `${nr},${nc}`;
      if (TRIANGLE_CELLS.has(key) && !dist.has(key)) {
        dist.set(key, d + 1);
        queue.push([nr, nc]);
      }
    }
  }

  return dist;
}

const BFS_RING = buildBfsRingFromCenter();
const MAX_RING = Math.max(0, ...BFS_RING.values());

function isWithinTriangleMask(row: number, col: number): boolean {
  if (row < 0 || row >= GRID_SIZE || col < 0 || col >= GRID_SIZE) {
    return false;
  }

  return TRIANGLE_CELLS.has(`${row},${col}`);
}

function smoothstep01(edge0: number, edge1: number, x: number): number {
  if (edge1 <= edge0) {
    return x >= edge1 ? 1 : 0;
  }
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Concentric tiers from the heart (8-connected). One soft bright band travels outward/inward;
 * smoothstep softens the cosine so ring-to-ring steps do not read as harsh pops between discrete phase steps.
 */
function opacityForCell(row: number, col: number, phase: number): number {
  const ring = BFS_RING.get(`${row},${col}`) ?? 0;
  const span = Math.max(1, MAX_RING);
  const t = phase * Math.PI * 2;
  const u = (ring / span) * Math.PI * 2 - t;
  const wave = 0.5 + 0.5 * Math.cos(u);
  const crest = smoothstep01(0.35, 1, wave);
  const opacity = BASE_OPACITY + crest * (HIGH_OPACITY - BASE_OPACITY);
  return Math.min(HIGH_OPACITY, opacity);
}

export function SkTriangle9({
  size = 30,
  dotSize = 6.5,
  color = "currentColor",
  colorPreset,
  ariaLabel = "Loading",
  className,
  muted = false,
  bloom = false,
  halo = 0,
  dotClassName,
  dotShape = "circle",
  speed = 1.5,
  animated = true,
  hoverAnimated = false,
  cellPadding,
  opacityBase,
  opacityMid,
  opacityPeak,
  spinVariant = false
}: SkTriangle9Props) {
  const reducedMotion = usePrefersReducedMotion();
  const { phase: skPhase, onMouseEnter, onMouseLeave } = useSpinnerkitPhases({
    animated: Boolean(animated && !reducedMotion),
    hoverAnimated: Boolean(hoverAnimated && !reducedMotion),
    speed
  });
  const spinCyclePhase = useCyclePhase({
    active: spinVariant && !reducedMotion && skPhase !== "idle",
    cycleMsBase: 1800,
    speed
  });
  const spinSweepAngle = (reducedMotion || skPhase === "idle" ? 0 : spinCyclePhase) * Math.PI * 2;
  const cycleActive = !reducedMotion && skPhase !== "idle";
  const cyclePhase = useCyclePhase({
    active: cycleActive,
    cycleMsBase: 1800,
    speed
  });

  const gap =
    cellPadding ?? Math.max(1, Math.floor((size - dotSize * GRID_SIZE) / (GRID_SIZE - 1)));
  const gridDim = dotSize * GRID_SIZE + gap * (GRID_SIZE - 1);
  const { resolvedColor, dotFill } = resolveSkColorTokens(color, colorPreset);
  const rootStyle = {
    width: stylePx(cellPadding == null ? size : gridDim),
    height: stylePx(cellPadding == null ? size : gridDim),
    ["--sk-dot-size" as const]: `${dotSize}px`,
      ["--sk-halo-level" as const]: halo,
    ["--sk-dot-fill" as const]: dotFill,
    color: resolvedColor
  } as CSSProperties;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={ariaLabel}
      className={cx("sk-root", `sk-dot-shape-${dotShape}`, muted && "sk-muted", skBloomRootActive(bloom, halo) && "sk-bloom", className)}
      style={rootStyle}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div
        className="sk-grid"
        style={{
          gap,
          gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${GRID_SIZE}, minmax(0, 1fr))`
        }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, index) => {
          const row = Math.floor(index / GRID_SIZE);
          const col = index % GRID_SIZE;
          const isActive = isWithinTriangleMask(row, col);

          const phase = reducedMotion || skPhase === "idle" ? 0.18 : cyclePhase;
          let opacity = isActive ? opacityForCell(row, col, phase) : 0;

                    if (spinVariant && isActive) {
                      opacity = triangleSpinOpacity(row, col, spinSweepAngle);
                    }
                    const skBloom = skDotBloomParts(isActive, opacity, bloom, halo, opacityBase, opacityMid, opacityPeak);

          return (
            <span
              key={index}
              aria-hidden="true"
              className={cx("sk-dot", !isActive && "sk-inactive", skBloom.bloomDot && "sk-bloom-dot", dotClassName)}
              style={{
                width: stylePx(dotSize),
                height: stylePx(dotSize),
                opacity: styleOpacity(remapOpacityToTriplet(opacity, opacityBase, opacityMid, opacityPeak)),
                ["--sk-bloom-level" as const]: skBloom.level
              } as CSSProperties}
            />
          );
        })}
      </div>
    </div>
  );
}
