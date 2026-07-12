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

export type SkNecklace1Props = SpinnerkitCommonProps;

/**
 * A true evenly-spaced ring of dots (polar layout, not a masked square grid)
 * with a single bright head chasing around the perimeter and a fading tail.
 */
const DOT_COUNT = 14;
const TAIL_SPAN = 4.4;
const BASE_OPACITY = 0.08;
const HIGH_OPACITY = 0.96;

function modF(n: number, m: number): number {
  return ((n % m) + m) % m;
}

function smoothstep01(edge0: number, edge1: number, x: number): number {
  if (edge1 <= edge0) {
    return x >= edge1 ? 1 : 0;
  }
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function clamp01(n: number): number {
  return Math.min(1, Math.max(0, n));
}

export function SkNecklace1({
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
  speed = 1.5,
  animated = true,
  hoverAnimated = false,
  boxSize,
  minSize,
  opacityBase,
  opacityMid,
  opacityPeak
}: SkNecklace1Props) {
  const reducedMotion = usePrefersReducedMotion();
  const { phase: skPhase, onMouseEnter, onMouseLeave } = useSpinnerkitPhases({
    animated: Boolean(animated && !reducedMotion),
    hoverAnimated: Boolean(hoverAnimated && !reducedMotion),
    speed
  });
  const cyclePhase = useCyclePhase({
    active: !reducedMotion && skPhase !== "idle",
    cycleMsBase: 1900,
    speed
  });

  const isFrozen = reducedMotion || skPhase === "idle";
  const head = (isFrozen ? 0.08 : cyclePhase) * DOT_COUNT;

  const outerDim = Math.max(boxSize ?? size, minSize ?? 0);
  const useWrapper = boxSize != null || minSize != null;
  const scale = useWrapper && size > 0 ? outerDim / size : 1;
  const cx_ = size / 2;
  const cy_ = size / 2;
  const radius = Math.max(0, size / 2 - dotSize / 2 - 1);
  const ob = opacityBase !== undefined ? clamp01(opacityBase) : undefined;
  const om = opacityMid !== undefined ? clamp01(opacityMid) : undefined;
  const op = opacityPeak !== undefined ? clamp01(opacityPeak) : undefined;
  const { resolvedColor, dotFill } = resolveSkColorTokens(color, colorPreset);

  const dots = Array.from({ length: DOT_COUNT }, (_, i) => {
    const angle = (i / DOT_COUNT) * Math.PI * 2 - Math.PI / 2;
    const distance = modF(head - i, DOT_COUNT);
    const glow = 1 - smoothstep01(0, TAIL_SPAN, distance);
    const curveOpacity = BASE_OPACITY + glow * (HIGH_OPACITY - BASE_OPACITY);
    return {
      key: i,
      x: cx_ + radius * Math.cos(angle),
      y: cy_ + radius * Math.sin(angle),
      curveOpacity
    };
  });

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
