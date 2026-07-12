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

export type SkOrbit2Props = SpinnerkitCommonProps;

/** Two large dots orbit a static center exactly 180° apart, same radius, single direction. */
const SATELLITE_SCALE = 1.3;
const CENTER_OPACITY = 0.12;

function clamp01(n: number): number {
  return Math.min(1, Math.max(0, n));
}

export function SkOrbit2({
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
  speed = 1,
  animated = true,
  hoverAnimated = false,
  boxSize,
  minSize,
  opacityBase,
  opacityMid,
  opacityPeak
}: SkOrbit2Props) {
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
  const angle = isFrozen ? 0 : cyclePhase * Math.PI * 2;
  const satelliteSize = dotSize * SATELLITE_SCALE;

  const outerDim = Math.max(boxSize ?? size, minSize ?? 0);
  const useWrapper = boxSize != null || minSize != null;
  const scale = useWrapper && size > 0 ? outerDim / size : 1;
  const cx_ = size / 2;
  const cy_ = size / 2;
  const radius = Math.max(0, size / 2 - satelliteSize / 2 - 1);
  const ob = opacityBase !== undefined ? clamp01(opacityBase) : undefined;
  const om = opacityMid !== undefined ? clamp01(opacityMid) : undefined;
  const op = opacityPeak !== undefined ? clamp01(opacityPeak) : undefined;
  const { resolvedColor, dotFill } = resolveSkColorTokens(color, colorPreset);

  const curveOpacity = 0.94;
  const skBloom = skDotBloomParts(true, curveOpacity, bloom, halo, ob, om, op);

  const satellites = [angle, angle + Math.PI].map((a, i) => ({
    key: i === 0 ? "star-a" : "star-b",
    x: cx_ + radius * Math.cos(a),
    y: cy_ + radius * Math.sin(a)
  }));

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
          ["--sk-dot-size" as const]: `${satelliteSize}px`,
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
            width: stylePx(dotSize * 0.7),
            height: stylePx(dotSize * 0.7),
            transform: "translate(-50%, -50%)",
            opacity: styleOpacity(remapOpacityToTriplet(CENTER_OPACITY, ob, om, op))
          } as CSSProperties
        }
      />
      {satellites.map((s) => (
        <span
          key={s.key}
          aria-hidden="true"
          className={cx("sk-dot", skBloom.bloomDot && "sk-bloom-dot", dotClassName)}
          style={
            {
              position: "absolute",
              left: stylePx(s.x),
              top: stylePx(s.y),
              width: stylePx(satelliteSize),
              height: stylePx(satelliteSize),
              transform: "translate(-50%, -50%)",
              opacity: styleOpacity(remapOpacityToTriplet(curveOpacity, ob, om, op)),
              ["--sk-bloom-level" as const]: skBloom.level
            } as CSSProperties
          }
        />
      ))}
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
