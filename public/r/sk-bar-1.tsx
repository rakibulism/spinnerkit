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

export type SkBar1Props = SpinnerkitCommonProps;

/** Single row of dots with a bright band that ping-pongs end to end. */
const DOT_COUNT = 7;
const BASE_OPACITY = 0.1;
const HIGH_OPACITY = 0.96;
const FALLOFF = 2.1;

function clamp01(n: number): number {
  return Math.min(1, Math.max(0, n));
}

/** Triangle wave in [0, DOT_COUNT - 1]: sweeps forward then back over one cycle. */
function pingPong(phase: number, span: number): number {
  const t = (phase * 2) % 2;
  return t <= 1 ? t * span : (2 - t) * span;
}

export function SkBar1({
  size = 36,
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
  speed = 1.4,
  animated = true,
  hoverAnimated = false,
  boxSize,
  minSize,
  opacityBase,
  opacityMid,
  opacityPeak
}: SkBar1Props) {
  const reducedMotion = usePrefersReducedMotion();
  const { phase: skPhase, onMouseEnter, onMouseLeave } = useSpinnerkitPhases({
    animated: Boolean(animated && !reducedMotion),
    hoverAnimated: Boolean(hoverAnimated && !reducedMotion),
    speed
  });
  const cyclePhase = useCyclePhase({
    active: !reducedMotion && skPhase !== "idle",
    cycleMsBase: 1500,
    speed
  });

  const isFrozen = reducedMotion || skPhase === "idle";
  const bandPos = pingPong(isFrozen ? 0.25 : cyclePhase, DOT_COUNT - 1);

  const outerDim = Math.max(boxSize ?? size, minSize ?? 0);
  const useWrapper = boxSize != null || minSize != null;
  const scale = useWrapper && size > 0 ? outerDim / size : 1;
  const gap = Math.max(1, Math.min(dotSize * 1.4, (size - dotSize * DOT_COUNT) / (DOT_COUNT - 1)));
  const rowWidth = dotSize * DOT_COUNT + gap * (DOT_COUNT - 1);
  const startX = size / 2 - rowWidth / 2 + dotSize / 2;
  const y = size / 2;
  const ob = opacityBase !== undefined ? clamp01(opacityBase) : undefined;
  const om = opacityMid !== undefined ? clamp01(opacityMid) : undefined;
  const op = opacityPeak !== undefined ? clamp01(opacityPeak) : undefined;
  const { resolvedColor, dotFill } = resolveSkColorTokens(color, colorPreset);

  const dots = Array.from({ length: DOT_COUNT }, (_, i) => {
    const distance = Math.abs(i - bandPos);
    const glow = Math.max(0, 1 - distance / FALLOFF);
    const curveOpacity = BASE_OPACITY + glow * (HIGH_OPACITY - BASE_OPACITY);
    return {
      key: i,
      x: startX + i * (dotSize + gap),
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
                top: stylePx(y),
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
