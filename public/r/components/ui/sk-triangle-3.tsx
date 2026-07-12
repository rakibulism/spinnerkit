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

export type SkTriangle3Props = SpinnerkitCommonProps;

const GRID_SIZE = 7;
const STEP_COUNT = 36;
const BASE_OPACITY = 0.03;
const MID_OPACITY = 0.07;
const HIGH_OPACITY = 0.94;
const FAR_OPACITY = 0.15;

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

export function SkTriangle3({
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
  speed = 1.45,
  animated = true,
  hoverAnimated = false,
  cellPadding,
  opacityBase,
  opacityMid,
  opacityPeak,
  spinVariant = false
}: SkTriangle3Props) {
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
    cycleMsBase: 1650,
    steps: STEP_COUNT,
    speed,
  });

  const frame = reducedMotion || skPhase === "idle" ? 0 : step;
  const theta = (frame / STEP_COUNT) * Math.PI * 2;
  const sweepX = Math.cos(theta);
  const sweepY = Math.sin(theta);
  const ambientPulse = 0.5 - 0.5 * Math.cos(theta);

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
            const centerRow = row - 3;
            const centerCol = col - 3;
            const radius = Math.hypot(centerRow, centerCol);
            const projection = centerCol * sweepX + centerRow * sweepY;
            const perpendicular = Math.abs(centerCol * sweepY - centerRow * sweepX);
            const ahead = Math.max(0, projection);
            const beamCore = Math.max(0, 1 - perpendicular / 0.45);
            const beamHalo = Math.max(0, 1 - perpendicular / 1.15);
            const rangeFade = Math.max(0.25, 1 - radius / 3.6);
            const trail = beamHalo * Math.max(0, 1 - ahead / 3.6);

            opacity = BASE_OPACITY + ambientPulse * (MID_OPACITY - BASE_OPACITY) * rangeFade;

            // Crisp radar beam with a soft trailing glow behind it.
            opacity = Math.max(opacity, MID_OPACITY + beamCore * (HIGH_OPACITY - MID_OPACITY));
            opacity = Math.max(opacity, FAR_OPACITY + trail * (MID_OPACITY - FAR_OPACITY));

            if (row === 3 && col === 3) {
              opacity = Math.max(opacity, 0.56);
            }

            opacity = Math.min(HIGH_OPACITY, opacity);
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
