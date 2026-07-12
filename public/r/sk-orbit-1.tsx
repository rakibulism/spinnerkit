"use client";

import type { CSSProperties } from "react";

import { cx } from "@/components/ui/spinnerkit-core";
import { resolveSkColorTokens } from "@/components/ui/spinnerkit-core";
import { styleOpacity, stylePx } from "@/components/ui/spinnerkit-core";
import { remapOpacityToTriplet } from "@/components/ui/spinnerkit-core";
import { skBloomHaloSpreadClass, skBloomRootActive, skDotBloomParts } from "@/components/ui/spinnerkit-core";
import { useSpinnerkitPhases } from "@/components/ui/spinnerkit-hooks";
import { useCyclePhase } from "@/components/ui/spinnerkit-hooks";
import { usePrefersReducedMotion } from "@/components/ui/spinnerkit-hooks";
import type { SpinnerkitCommonProps } from "@/components/ui/spinnerkit-core";

export type SkOrbit1Props = SpinnerkitCommonProps;

/**
 * Only loader family whose dots physically translate each frame instead of
 * flickering in place — two comet-tailed satellites counter-orbit a static
 * center point at different radii and speeds.
 */
const TRAIL_COUNT = 4;
const TRAIL_ANGLE_STEP = 0.26;
const CENTER_OPACITY = 0.14;
const HEAD_OPACITY = 0.96;
const TAIL_OPACITY = 0.08;

function clamp01(n: number): number {
  return Math.min(1, Math.max(0, n));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * clamp01(t);
}

export function SkOrbit1({
  size = 36,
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
  speed = 1.3,
  animated = true,
  hoverAnimated = false,
  boxSize,
  minSize,
  opacityBase,
  opacityMid,
  opacityPeak
}: SkOrbit1Props) {
  const reducedMotion = usePrefersReducedMotion();
  const { phase: skPhase, onMouseEnter, onMouseLeave } = useSpinnerkitPhases({
    animated: Boolean(animated && !reducedMotion),
    hoverAnimated: Boolean(hoverAnimated && !reducedMotion),
    speed
  });
  const cyclePhase = useCyclePhase({
    active: !reducedMotion && skPhase !== "idle",
    cycleMsBase: 2200,
    speed
  });

  const isFrozen = reducedMotion || skPhase === "idle";
  const angleBase = isFrozen ? 0 : cyclePhase * Math.PI * 2;

  const outerDim = Math.max(boxSize ?? size, minSize ?? 0);
  const useWrapper = boxSize != null || minSize != null;
  const scale = useWrapper && size > 0 ? outerDim / size : 1;
  const cx_ = size / 2;
  const cy_ = size / 2;
  const radiusOuter = Math.max(0, size / 2 - dotSize / 2 - 1);
  const radiusInner = radiusOuter * 0.58;
  const ob = opacityBase !== undefined ? clamp01(opacityBase) : undefined;
  const om = opacityMid !== undefined ? clamp01(opacityMid) : undefined;
  const op = opacityPeak !== undefined ? clamp01(opacityPeak) : undefined;
  const { resolvedColor, dotFill } = resolveSkColorTokens(color, colorPreset);

  type Dot = { key: string; x: number; y: number; curveOpacity: number };
  const dots: Dot[] = [];

  for (let k = 0; k < TRAIL_COUNT; k++) {
    const angle = angleBase - k * TRAIL_ANGLE_STEP;
    const curveOpacity = lerp(HEAD_OPACITY, TAIL_OPACITY, k / (TRAIL_COUNT - 1));
    dots.push({
      key: `a-${k}`,
      x: cx_ + radiusOuter * Math.cos(angle),
      y: cy_ + radiusOuter * Math.sin(angle),
      curveOpacity
    });
  }

  for (let k = 0; k < TRAIL_COUNT; k++) {
    const angle = -angleBase * 1.35 + Math.PI - k * TRAIL_ANGLE_STEP;
    const curveOpacity = lerp(HEAD_OPACITY, TAIL_OPACITY, k / (TRAIL_COUNT - 1));
    dots.push({
      key: `b-${k}`,
      x: cx_ + radiusInner * Math.cos(angle),
      y: cy_ + radiusInner * Math.sin(angle),
      curveOpacity
    });
  }

  const content = (
    <div
      role={useWrapper ? undefined : "status"}
      aria-live={useWrapper ? undefined : "polite"}
      aria-label={useWrapper ? undefined : ariaLabel}
      className={cx(
        "sk-root",
        `sk-dot-shape-${dotShape}`,
        muted && "sk-muted",
        skBloomRootActive(bloom, halo) && "sk-bloom",
        skBloomHaloSpreadClass(halo),
        !useWrapper && className
      )}
      style={
        {
          position: "relative",
          width: stylePx(size),
          height: stylePx(size),
          color: resolvedColor,
          ["--sk-dot-fill" as const]: dotFill,
          ["--sk-dot-size" as const]: `${dotSize}px`,
          ["--sk-halo-level" as const]: halo,
          ...(ob !== undefined && { ["--sk-opacity-base" as const]: ob }),
          ...(om !== undefined && { ["--sk-opacity-mid" as const]: om }),
          ...(op !== undefined && { ["--sk-opacity-peak" as const]: op })
        } as CSSProperties
      }
      onMouseEnter={useWrapper ? undefined : onMouseEnter}
      onMouseLeave={useWrapper ? undefined : onMouseLeave}
    >
      <span
        aria-hidden="true"
        className={cx("sk-dot", dotClassName)}
        style={
          {
            position: "absolute",
            left: stylePx(cx_),
            top: stylePx(cy_),
            width: stylePx(dotSize),
            height: stylePx(dotSize),
            transform: "translate(-50%, -50%)",
            opacity: styleOpacity(remapOpacityToTriplet(CENTER_OPACITY, ob, om, op))
          } as CSSProperties
        }
      />
      {dots.map((dot) => {
        const skBloom = skDotBloomParts(true, dot.curveOpacity, bloom, halo, ob, om, op);
        return (
          <span
            key={dot.key}
            aria-hidden="true"
            className={cx("sk-dot", skBloom.bloomDot && "sk-bloom-dot", dotClassName)}
            style={
              {
                position: "absolute",
                left: stylePx(dot.x),
                top: stylePx(dot.y),
                width: stylePx(dotSize),
                height: stylePx(dotSize),
                transform: "translate(-50%, -50%)",
                opacity: styleOpacity(remapOpacityToTriplet(dot.curveOpacity, ob, om, op)),
                ["--sk-bloom-level" as const]: skBloom.level
              } as CSSProperties
            }
          />
        );
      })}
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
        <div style={{ transform: `scale(${scale})`, transformOrigin: "center center" }}>{content}</div>
      </div>
    );
  }

  return content;
}
