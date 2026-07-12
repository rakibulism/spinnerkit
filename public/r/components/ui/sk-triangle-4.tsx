"use client";

import type { CSSProperties } from "react";

import { cx } from "@/components/ui/spinnerkit-core";
import { triangleSpinOpacity } from "@/components/ui/spinnerkit-core";
import { resolveSkColorTokens } from "@/components/ui/spinnerkit-core";
import { useSpinnerkitPhases } from "@/components/ui/spinnerkit-hooks";
import { styleOpacity, stylePx } from "@/components/ui/spinnerkit-core";
import { remapOpacityToTriplet } from "@/components/ui/spinnerkit-core";
import { skBloomHaloSpreadClass, skBloomRootActive, skDotBloomParts } from "@/components/ui/spinnerkit-core";
import { useCyclePhase } from "@/components/ui/spinnerkit-hooks";
import { usePrefersReducedMotion } from "@/components/ui/spinnerkit-hooks";
import { useSteppedCycle } from "@/components/ui/spinnerkit-hooks";
import type { SpinnerkitCommonProps } from "@/components/ui/spinnerkit-core";

export type SkTriangle4Props = SpinnerkitCommonProps;

const GRID_SIZE = 7;
const STEP_COUNT = 28;
const BASE_OPACITY = 0.0;
const MID_OPACITY = 0.0;
const HIGH_OPACITY = 0.96;
const TRAIL_LEVELS = [HIGH_OPACITY, 0.52, 0.3] as const;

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

const PERIMETER_PATH: ReadonlyArray<readonly [number, number]> = [
  [1, 3],
  [2, 2],
  [3, 1],
  [4, 0],
  [4, 2],
  [4, 4],
  [4, 6],
  [3, 5],
  [2, 4]
];

function isWithinTriangleMask(row: number, col: number): boolean {
  if (row < 0 || row >= GRID_SIZE || col < 0 || col >= GRID_SIZE) {
    return false;
  }

  return TRIANGLE_CELLS.has(`${row},${col}`);
}

export function SkTriangle4({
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
}: SkTriangle4Props) {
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
  const step = useSteppedCycle({
    active: !reducedMotion && skPhase !== "idle",
    cycleMsBase: 1450,
    steps: STEP_COUNT,
    speed,
  });

  const frame = reducedMotion || skPhase === "idle" ? 0 : step;
  const segmentLength = Math.max(1, Math.floor(STEP_COUNT / 3));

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
      className={cx("sk-root", `sk-dot-shape-${dotShape}`, muted && "sk-muted", skBloomRootActive(bloom, halo) && "sk-bloom", skBloomHaloSpreadClass(halo), className)}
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

          let opacity = 0;
          if (isActive) {
            opacity = row === 3 && col === 3 ? MID_OPACITY : BASE_OPACITY;

            for (let headOffset = 0; headOffset < 3; headOffset += 1) {
              const spokeFrame = (frame + headOffset * segmentLength) % STEP_COUNT;
              const head = Math.floor((spokeFrame / STEP_COUNT) * PERIMETER_PATH.length);

              for (let trail = 0; trail < TRAIL_LEVELS.length; trail += 1) {
                const idx = (head - trail + PERIMETER_PATH.length) % PERIMETER_PATH.length;
                const [pathRow, pathCol] = PERIMETER_PATH[idx]!;
                if (row === pathRow && col === pathCol) {
                  opacity = Math.max(opacity, TRAIL_LEVELS[trail]!);
                  break;
                }
              }
            }
          }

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
