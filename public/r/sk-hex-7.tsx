"use client";

import type { CSSProperties } from "react";

import { cx } from "@/components/ui/spinnerkit-core";
import { resolveSkColorTokens } from "@/components/ui/spinnerkit-core";
import { styleOpacity, stylePx } from "@/components/ui/spinnerkit-core";
import { remapOpacityToTriplet } from "@/components/ui/spinnerkit-core";
import { skBloomRootActive, skDotBloomParts } from "@/components/ui/spinnerkit-core";
import { hexSpinOpacity } from "@/components/ui/spinnerkit-core";
import { getPatternIndexes } from "@/components/ui/spinnerkit-core";
import { useSpinnerkitPhases } from "@/components/ui/spinnerkit-hooks";
import { useCyclePhase } from "@/components/ui/spinnerkit-hooks";
import { usePrefersReducedMotion } from "@/components/ui/spinnerkit-hooks";
import { useSteppedCycle } from "@/components/ui/spinnerkit-hooks";
import type { SpinnerkitCommonProps } from "@/components/ui/spinnerkit-core";

export type SkHex7Props = SpinnerkitCommonProps;

const ROW_COUNTS = [3, 4, 5, 4, 3] as const;
const BASE_OPACITY = 0.2;
const MID_OPACITY = 0.32;
const HIGH_OPACITY = 0.98;
const HEX_ROW_PITCH_RATIO = Math.sqrt(3) / 2;

function hexPatternIndex(row: number, rowCount: number, col: number): number {
  return row * ROW_COUNTS[2] + Math.floor((ROW_COUNTS[2] - rowCount) / 2) + col;
}

const FRAMES: readonly Readonly<Record<string, "x" | "o">>[] = [
  {
    "0,0": "x",
    "0,1": "x",
    "0,2": "x",
    "1,1": "o",
    "1,2": "o",
    "2,2": "x",
    "3,1": "o",
    "3,2": "o",
    "4,0": "x",
    "4,1": "x",
    "4,2": "x"
  },
  {
    "0,1": "o",
    "1,0": "x",
    "1,1": "x",
    "1,2": "x",
    "1,3": "x",
    "2,2": "o",
    "3,0": "x",
    "3,1": "x",
    "3,2": "x",
    "3,3": "x",
    "4,1": "o"
  },
  {
    "0,1": "x",
    "1,1": "x",
    "1,2": "x",
    "2,0": "o",
    "2,1": "x",
    "2,2": "x",
    "2,3": "x",
    "2,4": "o",
    "3,1": "x",
    "3,2": "x",
    "4,1": "x"
  },
  {
    "0,0": "o",
    "0,2": "o",
    "1,0": "x",
    "1,3": "x",
    "2,1": "x",
    "2,2": "o",
    "2,3": "x",
    "3,0": "x",
    "3,3": "x",
    "4,0": "o",
    "4,2": "o"
  }
];

function clamp01(n: number | undefined) {
  if (n == null || !Number.isFinite(n)) {
    return;
  }
  return Math.min(1, Math.max(0, n));
}

export function SkHex7({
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
  speed = 1.9,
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
}: SkHex7Props) {
  const reducedMotion = usePrefersReducedMotion();
  const { phase: skPhase, onMouseEnter, onMouseLeave } = useSpinnerkitPhases({
    animated: Boolean(animated && !reducedMotion),
    hoverAnimated: Boolean(hoverAnimated && !reducedMotion),
    speed
  });
  const step = useSteppedCycle({
    active: !reducedMotion && skPhase !== "idle",
    cycleMsBase: 1520,
    steps: FRAMES.length,
    speed
  });
  const frame = FRAMES[reducedMotion || skPhase === "idle" ? 0 : step] ?? FRAMES[0]!;
  const spinCyclePhase = useCyclePhase({
    active: spinVariant && !reducedMotion && skPhase !== "idle",
    cycleMsBase: 1800,
    speed
  });
  const spinSweepAngle = (reducedMotion || skPhase === "idle" ? 0 : spinCyclePhase) * Math.PI * 2;
  const gap =
    cellPadding ?? Math.max(1, Math.floor((size - dotSize * ROW_COUNTS[2]) / (ROW_COUNTS[2] - 1)));
  const rowGap = Math.max(1, (dotSize + gap) * HEX_ROW_PITCH_RATIO - dotSize);
  const gridWidth = dotSize * ROW_COUNTS[2] + gap * (ROW_COUNTS[2] - 1);
  const gridHeight = dotSize * ROW_COUNTS.length + rowGap * (ROW_COUNTS.length - 1);
  const gridSpan = Math.max(gridWidth, gridHeight);
  const outerDim = Math.max(boxSize ?? gridSpan, minSize ?? 0);
  const useWrapper = boxSize != null || minSize != null;
  const scale = useWrapper && gridSpan > 0 ? outerDim / gridSpan : 1;
  const ob = clamp01(opacityBase);
  const om = clamp01(opacityMid);
  const op = clamp01(opacityPeak);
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
      ? { transform: `scale(${scale})`, transformOrigin: "center center" as const }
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
          <div key={row} style={{ display: "flex", justifyContent: "center", gap: stylePx(gap) }}>
            {Array.from({ length: count }).map((_, col) => {
              const tone = frame[`${row},${col}`];
              const isActive = activePatternIndexes.includes(hexPatternIndex(row, count, col));
              const opacity = isActive
                ? spinVariant
                  ? hexSpinOpacity(row, col, spinSweepAngle)
                  : tone === "x" ? HIGH_OPACITY : tone === "o" ? MID_OPACITY : BASE_OPACITY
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
                    ["--sk-bloom-level" as const]: skBloom.level,
                    transition: "opacity 170ms ease-out"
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
