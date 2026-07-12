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

export type SkTriangle8Props = SpinnerkitCommonProps;

const GRID_SIZE = 7;

const BASE_OPACITY = 0.05;
const MID_OPACITY = 0.42;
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

const LEFT_WING = new Set(["2,2", "3,1", "4,0", "4,2"]);
const RIGHT_WING = new Set(["2,4", "3,5", "4,4", "4,6"]);

function isWithinTriangleMask(row: number, col: number): boolean {
  if (row < 0 || row >= GRID_SIZE || col < 0 || col >= GRID_SIZE) {
    return false;
  }

  return TRIANGLE_CELLS.has(`${row},${col}`);
}

type Sector = "left" | "right" | "spine" | "none";

function sectorForCell(row: number, col: number): Sector {
  const key = `${row},${col}`;
  if (row === 1 && col === 3) {
    return "spine";
  }
  if (row === 3 && col === 3) {
    return "spine";
  }
  if (LEFT_WING.has(key)) {
    return "left";
  }
  if (RIGHT_WING.has(key)) {
    return "right";
  }
  return "none";
}

/**
 * Alternating emphasis on the two lower wings (split by the apex column), with the apex and
 * heart dot brightest when energy crosses the middle (both sides briefly equal).
 */
function opacityForCell(row: number, col: number, phase: number): number {
  const p = 0.5 - 0.5 * Math.cos(phase * Math.PI * 2);
  const leftLift = p * p;
  const rightLift = (1 - p) * (1 - p);
  const crossover = Math.max(0, 1 - 4 * (p - 0.5) * (p - 0.5));

  const sector = sectorForCell(row, col);
  if (sector === "none") {
    return 0;
  }

  if (sector === "spine") {
    if (row === 1 && col === 3) {
      const apex = MID_OPACITY + crossover * (HIGH_OPACITY - MID_OPACITY) * 0.95;
      return Math.min(HIGH_OPACITY, apex);
    }
    const hub = BASE_OPACITY + crossover * 0.55 * (HIGH_OPACITY - BASE_OPACITY) + leftLift * 0.08 + rightLift * 0.08;
    return Math.min(HIGH_OPACITY, hub);
  }

  if (sector === "left") {
    const wing = BASE_OPACITY + leftLift * (HIGH_OPACITY - BASE_OPACITY);
    return Math.min(HIGH_OPACITY, wing);
  }

  const wing = BASE_OPACITY + rightLift * (HIGH_OPACITY - BASE_OPACITY);
  return Math.min(HIGH_OPACITY, wing);
}

export function SkTriangle8({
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
  speed = 1.55,
  animated = true,
  hoverAnimated = false,
  cellPadding,
  opacityBase,
  opacityMid,
  opacityPeak,
  spinVariant = false
}: SkTriangle8Props) {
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
    cycleMsBase: 1500,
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

          const phase = reducedMotion || skPhase === "idle" ? 0.25 : cyclePhase;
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
