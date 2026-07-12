"use client";

import type { CSSProperties } from "react";

import { cx } from "@/components/ui/spinnerkit-core";
import { resolveSkColorTokens } from "@/components/ui/spinnerkit-core";
import { styleOpacity, stylePx } from "@/components/ui/spinnerkit-core";
import { remapOpacityToTriplet } from "@/components/ui/spinnerkit-core";
import { skBloomRootActive, skDotBloomParts } from "@/components/ui/spinnerkit-core";
import { getPatternIndexes } from "@/components/ui/spinnerkit-core";
import { useSpinnerkitPhases } from "@/components/ui/spinnerkit-hooks";
import { hexSpinOpacity } from "@/components/ui/spinnerkit-core";
import { useCyclePhase } from "@/components/ui/spinnerkit-hooks";
import { usePrefersReducedMotion } from "@/components/ui/spinnerkit-hooks";
import type { SpinnerkitCommonProps } from "@/components/ui/spinnerkit-core";

export type SkHex3Props = SpinnerkitCommonProps;

const ROW_COUNTS = [3, 4, 5, 4, 3] as const;
const BASE_OPACITY = 0.08;
const HIGH_OPACITY = 0.96;
const HEX_ROW_PITCH_RATIO = Math.sqrt(3) / 2;

function hexPatternIndex(row: number, rowCount: number, col: number): number {
  return row * ROW_COUNTS[2] + Math.floor((ROW_COUNTS[2] - rowCount) / 2) + col;
}
const BAND_WIDTH = 0.55;

function clamp01(n: number | undefined) {
  if (n == null || !Number.isFinite(n)) {
    return;
  }
  return Math.min(1, Math.max(0, n));
}

function pointForCell(row: number, col: number): { x: number; y: number } {
  const count = ROW_COUNTS[row] ?? 1;
  return {
    x: col - (count - 1) / 2,
    y: (row - 2) * HEX_ROW_PITCH_RATIO
  };
}

function triangularWave(n: number): number {
  const wrapped = ((n % 1) + 1) % 1;
  return 1 - Math.abs(wrapped * 2 - 1);
}

function bandGlow(distance: number): number {
  return Math.max(0, 1 - Math.abs(distance) / BAND_WIDTH);
}

function opacityForCell(row: number, col: number, phase: number): number {
  const { x, y } = pointForCell(row, col);
  const sweep = triangularWave(phase) * 3.9 - 1.95;
  const diagA = x * 0.86 + y * 0.5;
  const diagB = x * -0.86 + y * 0.5;
  const gateA = bandGlow(diagA - sweep);
  const gateB = bandGlow(diagB + sweep);
  const centerDistance = Math.sqrt(x * x + y * y);
  const centerFlash = Math.max(0, 1 - Math.abs(sweep) / 0.68) * Math.max(0, 1 - centerDistance / 1.9);
  const wake = 0.16 * Math.max(0, 1 - Math.abs(y - sweep * 0.22) / 1.2);

  return Math.min(HIGH_OPACITY, BASE_OPACITY + gateA * 0.7 + gateB * 0.7 + centerFlash * 0.42 + wake);
}

export function SkHex3({
  size = 34,
  dotSize = 5,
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
  pattern = "full",
  cellPadding,
  boxSize,
  minSize,
  opacityBase,
  opacityMid,
  opacityPeak,
  spinVariant = false
}: SkHex3Props) {
  const reducedMotion = usePrefersReducedMotion();
  const { phase: skPhase, onMouseEnter, onMouseLeave } = useSpinnerkitPhases({
    animated: Boolean(animated && !reducedMotion),
    hoverAnimated: Boolean(hoverAnimated && !reducedMotion),
    speed
  });
  const cyclePhase = useCyclePhase({
    active: !reducedMotion && skPhase !== "idle",
    cycleMsBase: 1850,
    speed
  });

  const gap =
    cellPadding ?? Math.max(1, Math.floor((size - dotSize * ROW_COUNTS[2]) / (ROW_COUNTS[2] - 1)));
  const colPitch = dotSize + gap;
  const rowGap = Math.max(1, colPitch * HEX_ROW_PITCH_RATIO - dotSize);
  const gridWidth = dotSize * ROW_COUNTS[2] + gap * (ROW_COUNTS[2] - 1);
  const gridHeight = dotSize * ROW_COUNTS.length + rowGap * (ROW_COUNTS.length - 1);
  const gridSpan = Math.max(gridWidth, gridHeight);
  const outerDim = Math.max(boxSize ?? gridSpan, minSize ?? 0);
  const useWrapper = boxSize != null || minSize != null;
  const scale = useWrapper && gridSpan > 0 ? outerDim / gridSpan : 1;
  const ob = clamp01(opacityBase);
  const om = clamp01(opacityMid);
  const op = clamp01(opacityPeak);
  const phase = reducedMotion || skPhase === "idle" ? 0.12 : cyclePhase;
  const spinSweepAngle = (reducedMotion || skPhase === "idle" ? 0 : cyclePhase) * Math.PI * 2;
  const activePatternIndexes = getPatternIndexes(pattern);
  const { resolvedColor, dotFill } = resolveSkColorTokens(color, colorPreset);
  const gridStyle = {
    width: stylePx(gridWidth),
    height: stylePx(gridHeight),
    ["--sk-dot-fill" as const]: dotFill,
    color: resolvedColor,
    ["--sk-dot-size" as const]: `${dotSize}px`,
      ["--sk-halo-level" as const]: halo,
    ...(ob !== undefined && { ["--sk-opacity-base" as const]: ob }),
    ...(om !== undefined && { ["--sk-opacity-mid" as const]: om }),
    ...(op !== undefined && { ["--sk-opacity-peak" as const]: op }),
    ...(useWrapper
      ? {
          transform: `scale(${scale})`,
          transformOrigin: "center center" as const
        }
      : { minWidth: minSize, minHeight: minSize })
  } as unknown as CSSProperties;

  const grid = (
    <div
      role={useWrapper ? undefined : "status"}
      aria-live={useWrapper ? undefined : "polite"}
      aria-label={useWrapper ? undefined : ariaLabel}
      className={cx("sk-root", `sk-dot-shape-${dotShape}`, muted && "sk-muted", skBloomRootActive(bloom, halo) && "sk-bloom", !useWrapper && className)}
      style={gridStyle}
      onMouseEnter={useWrapper ? undefined : onMouseEnter}
      onMouseLeave={useWrapper ? undefined : onMouseLeave}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: stylePx(rowGap),
          width: "100%",
          height: "100%"
        }}
      >
        {ROW_COUNTS.map((count, row) => (
          <div
            key={row}
            style={{
              display: "flex",
              justifyContent: "center",
              gap: stylePx(gap)
            }}
          >
            {Array.from({ length: count }).map((_, col) => {
              const isActive = activePatternIndexes.includes(hexPatternIndex(row, count, col));
              const opacity = isActive
                ? spinVariant
                  ? hexSpinOpacity(row, col, spinSweepAngle)
                  : opacityForCell(row, col, phase)
                : 0;

                        const skBloom = skDotBloomParts(isActive, opacity, bloom, halo, ob, om, op);

          return (
                <span
                  key={`${row},${col}`}
                  aria-hidden="true"
                  className={cx("sk-dot", !isActive && "sk-inactive", skBloom.bloomDot && "sk-bloom-dot", dotClassName)}
                  style={{
                    width: stylePx(dotSize),
                    height: stylePx(dotSize),
                    opacity: styleOpacity(remapOpacityToTriplet(opacity, ob, om, op)),
                    ["--sk-bloom-level" as const]: skBloom.level
                  } as CSSProperties}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );

  if (useWrapper) {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-label={ariaLabel}
        className={className}
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: stylePx(outerDim),
          height: stylePx(outerDim),
          minWidth: minSize == null ? undefined : stylePx(minSize),
          minHeight: minSize == null ? undefined : stylePx(minSize),
          overflow: "hidden"
        }}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        {grid}
      </div>
    );
  }

  return grid;
}
