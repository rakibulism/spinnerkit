"use client";

import type { CSSProperties } from "react";

import { cx } from "../core/cx";
import { triangleSpinOpacity } from "../core/triangle-spin";
import { resolveSkColorTokens } from "../core/color-presets";
import { useSpinnerkitPhases } from "../core/phases";
import { styleOpacity, stylePx } from "../core/hydration-inline-style";
import { remapOpacityToTriplet } from "../core/opacity-triplet";
import { skBloomHaloSpreadClass, skBloomRootActive, skDotBloomParts } from "../core/sk-dot-bloom";
import { useCyclePhase } from "../hooks/use-cycle-phase";
import { usePrefersReducedMotion } from "../hooks/use-prefers-reduced-motion";
import { useSteppedCycle } from "../hooks/use-stepped-cycle";
import type { SpinnerkitCommonProps } from "../types";

export type SkTriangle5Props = SpinnerkitCommonProps;

const GRID_SIZE = 7;
const STEP_COUNT = 42;
const BASE_OPACITY = 0.06;
const MID_OPACITY = 0.3;
const HIGH_OPACITY = 0.92;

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

function isWithinTriangleMask(row: number, col: number): boolean {
  if (row < 0 || row >= GRID_SIZE || col < 0 || col >= GRID_SIZE) {
    return false;
  }

  return TRIANGLE_CELLS.has(`${row},${col}`);
}

export function SkTriangle5({
  size = 30,
  dotSize = 4,
  color = "currentColor",
  colorPreset,
  ariaLabel = "Loading",
  className,
  muted = false,
  bloom = false,
  halo = 0,
  dotClassName,
  dotShape = "circle",
  speed = 1,
  animated = true,
  hoverAnimated = false,
  cellPadding,
  opacityBase,
  opacityMid,
  opacityPeak,
  spinVariant = false
}: SkTriangle5Props) {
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
    cycleMsBase: 1700,
    steps: STEP_COUNT,
    speed,
  });

  const frame = reducedMotion || skPhase === "idle" ? 0 : step;
  const progress = frame / STEP_COUNT;
  const pingPong = 0.5 - 0.5 * Math.cos(progress * Math.PI * 2);
  const scanRow = 1 + pingPong * 3;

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
            const distance = Math.abs(row - scanRow);
            const beam = Math.max(0, 1 - distance / 2.2);
            const easedBeam = beam * beam;
            opacity = BASE_OPACITY + easedBeam * (HIGH_OPACITY - BASE_OPACITY);

            if (distance > 1.3) {
              opacity = Math.max(opacity, MID_OPACITY - Math.min(0.18, (distance - 1.3) * 0.12));
            }

            // Keep the center consistently readable while rows scan.
            if (row === 3 && col === 3) {
              opacity = Math.max(opacity, 0.42);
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
