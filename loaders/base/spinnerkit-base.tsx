"use client";

import { useMemo, type CSSProperties } from "react";

import { cx } from "../core/cx";
import { skBloomHaloSpreadClass, skBloomRootActive, skDotBloomParts } from "../core/sk-dot-bloom";
import { getGrid5Layout, resolveSkBoxOuterDim } from "../core/grid-layout";
import { styleNumber, styleOpacity, stylePx } from "../core/hydration-inline-style";
import { remapOpacityToTriplet } from "../core/opacity-triplet";
import { resolveSkColorTokens } from "../core/color-presets";
import { spinSweepOpacity } from "../core/spin-variant";
import { useCyclePhase } from "../hooks/use-cycle-phase";
import {
  distanceFromCenter,
  getPatternIndexes,
  indexToCoord,
  GRID_SIZE
} from "../core/patterns";
import { manhattanDistance, normalizedRadius, polarAngle } from "../core/math";
import type { DotAnimationResolver, SpinnerkitCommonProps, SpinnerkitPhase } from "../types";

interface SpinnerkitBaseProps extends SpinnerkitCommonProps {
  phase: SpinnerkitPhase;
  reducedMotion?: boolean;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  animationResolver?: DotAnimationResolver;
}

function clamp01(n: number | undefined) {
  if (n == null) {
    return;
  }
  if (!Number.isFinite(n)) {
    return;
  }
  return Math.min(1, Math.max(0, n));
}

export function SpinnerkitBase({
  size = 24,
  dotSize = 3,
  color = "currentColor",
  colorPreset,
  speed = 1,
  ariaLabel = "Loading",
  className,
  pattern = "diamond",
  dotShape = "circle",
  muted = false,
  bloom = false,
  halo = 0,
  dotClassName,
  phase,
  reducedMotion = false,
  onMouseEnter,
  onMouseLeave,
  animationResolver,
  opacityBase,
  opacityMid,
  opacityPeak,
  cellPadding,
  boxSize,
  minSize,
  spinVariant = false
}: SpinnerkitBaseProps) {
  const safeSpeed = speed > 0 ? speed : 1;
  const spinPhase = useCyclePhase({
    active: spinVariant && !reducedMotion && phase !== "idle",
    cycleMsBase: 1800,
    speed
  });
  const sweepAngle = spinPhase * Math.PI * 2;
  const speedScale = 1 / safeSpeed;
  const { gap, gridSpan } = getGrid5Layout(size, dotSize, cellPadding);
  const { outerDim, useWrapper } = resolveSkBoxOuterDim({ boxSize, minSize });
  const scale = useWrapper && gridSpan > 0 ? outerDim / gridSpan : 1;
  const center = Math.floor(GRID_SIZE / 2);
  const ob = clamp01(opacityBase);
  const om = clamp01(opacityMid);
  const op = clamp01(opacityPeak);
  const unit = dotSize + gap;
  const { resolvedColor, dotFill } = resolveSkColorTokens(color, colorPreset);

  const skVarStyle = useMemo(() => {
    return {
      width: gridSpan,
      height: gridSpan,
      "--sk-speed": speedScale,
      ["--sk-dot-size" as const]: `${dotSize}px`,
      ["--sk-halo-level" as const]: halo,
      ["--sk-dot-fill" as const]: dotFill,
      color: resolvedColor,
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
  }, [gridSpan, speedScale, dotSize, halo, dotFill, resolvedColor, ob, om, op, useWrapper, scale, minSize]);

  const gridStyle = useMemo(() => ({ gap }), [gap]);

  const activeMask = useMemo(() => {
    const mask = new Array(GRID_SIZE * GRID_SIZE).fill(false);
    for (const index of getPatternIndexes(pattern)) {
      mask[index] = true;
    }
    return mask;
  }, [pattern]);

  const dotGeometry = useMemo(
    () =>
      Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, index) => {
        const { row, col } = indexToCoord(index);
        const distance = distanceFromCenter(index);
        const angle = polarAngle(index);
        const radiusNormalizedValue = normalizedRadius(index);
        const manhattan = manhattanDistance(index);
        const deltaX = (col - center) * unit;
        const deltaY = (row - center) * unit;
        const baseStyle = {
          width: dotSize,
          height: dotSize,
          "--sk-distance": styleNumber(distance),
          "--sk-row": row,
          "--sk-col": col,
          "--sk-x": stylePx(deltaX),
          "--sk-y": stylePx(deltaY),
          "--sk-angle": styleNumber(angle),
          "--sk-radius": styleNumber(radiusNormalizedValue),
          "--sk-manhattan": manhattan
        } as CSSProperties;

        return {
          index,
          row,
          col,
          distance,
          angle,
          radiusNormalizedValue,
          manhattan,
          baseStyle,
          inactiveStyle: {
            ...baseStyle,
            opacity: 0,
            visibility: "hidden" as const,
            pointerEvents: "none" as const,
            animation: "none"
          } as CSSProperties
        };
      }),
    [dotSize, center, unit]
  );

  const dots = dotGeometry.map((dot) => {
    const isActive = activeMask[dot.index];
    const animationState = spinVariant
      ? {
        style: {
          opacity: reducedMotion || phase === "idle"
            ? spinSweepOpacity(dot.angle, dot.radiusNormalizedValue, 0)
            : spinSweepOpacity(dot.angle, dot.radiusNormalizedValue, sweepAngle)
        }
      }
      : animationResolver
        ? animationResolver({
          index: dot.index,
          row: dot.row,
          col: dot.col,
          distanceFromCenter: dot.distance,
          angleFromCenter: dot.angle,
          radiusNormalized: dot.radiusNormalizedValue,
          manhattanDistance: dot.manhattan,
          phase,
          isActive,
          reducedMotion
        })
        : undefined;

    let isBloomDot = false;

    const dotStyle = (() => {
      if (!isActive) {
        return dot.inactiveStyle;
      }
      if (animationState?.style) {
        const resolvedStyle = { ...animationState.style } as CSSProperties;
        const rawOpacity = resolvedStyle.opacity;
        if (typeof rawOpacity === "number") {
          const remappedOpacity = remapOpacityToTriplet(rawOpacity, ob, om, op);
          resolvedStyle.opacity = styleOpacity(remappedOpacity);
          const parts = skDotBloomParts(true, rawOpacity, bloom, halo, ob, om, op);
          (resolvedStyle as CSSProperties & { "--sk-bloom-level"?: number })["--sk-bloom-level"] = parts.level;
          isBloomDot = parts.bloomDot;
        } else {
          const parts = skDotBloomParts(true, 0, bloom, halo, ob, om, op);
          if (parts.level > 0) {
            (resolvedStyle as CSSProperties & { "--sk-bloom-level"?: number })["--sk-bloom-level"] = parts.level;
          }
          isBloomDot = parts.bloomDot;
        }
        return { ...dot.baseStyle, ...resolvedStyle } as CSSProperties;
      }
      const parts = skDotBloomParts(true, 0, bloom, halo, ob, om, op);
      if (parts.level > 0) {
        isBloomDot = parts.bloomDot;
        return { ...dot.baseStyle, ["--sk-bloom-level" as const]: parts.level } as CSSProperties;
      }
      return dot.baseStyle;
    })();

    return (
      <span
        key={dot.index}
        aria-hidden="true"
        className={cx(
          "sk-dot",
          !isActive && "sk-inactive",
          isBloomDot && "sk-bloom-dot",
          dotClassName,
          animationState?.className
        )}
        style={dotStyle}
      />
    );
  });

  const grid = (
    <div
      className={cx(
        "sk-root",
        `sk-dot-shape-${dotShape}`,
        muted && "sk-muted",
        skBloomRootActive(bloom, halo) && "sk-bloom",
        skBloomHaloSpreadClass(halo),
        !useWrapper && className
      )}
      style={skVarStyle}
    >
      <div className="sk-grid" style={gridStyle}>{dots}</div>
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
          width: outerDim,
          height: outerDim,
          minWidth: minSize,
          minHeight: minSize,
          overflow: "hidden"
        }}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        {grid}
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={ariaLabel}
      className={cx(
        "sk-root",
        `sk-dot-shape-${dotShape}`,
        muted && "sk-muted",
        skBloomRootActive(bloom, halo) && "sk-bloom",
        skBloomHaloSpreadClass(halo),
        className
      )}
      style={skVarStyle}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="sk-grid" style={gridStyle}>{dots}</div>
    </div>
  );
}
