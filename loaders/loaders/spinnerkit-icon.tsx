"use client";

import type { CSSProperties } from "react";

import { SpinnerkitBase } from "../base/spinnerkit-base";
import { useSpinnerkitPhases } from "../core/phases";
import { usePrefersReducedMotion } from "../hooks/use-prefers-reduced-motion";
import type { DotAnimationResolver, SpinnerkitCommonProps } from "../types";

export type SpinnerkitIconProps = SpinnerkitCommonProps;

const animationResolver: DotAnimationResolver = ({
  isActive,
  phase,
  reducedMotion,
  distanceFromCenter
}) => {
  if (!isActive) {
    return { className: "sk-inactive" };
  }

  if (reducedMotion) {
    return {};
  }

  if (phase === "loadingRipple") {
    const ring = Math.round(distanceFromCenter);
    return {
      className: "sk-ripple",
      style: { "--sk-ripple-ring": ring } as CSSProperties
    };
  }

  if (phase === "collapse") {
    return { className: "sk-collapse" };
  }

  if (phase === "hoverRipple") {
    return { className: "sk-hover-ripple" };
  }

  return {};
};

export function SpinnerkitIcon({
  size = 24,
  dotSize = 3,
  color = "currentColor",
  speed = 1,
  ariaLabel = "Loading",
  className,
  pattern = "diamond",
  muted = false,
  animated = false,
  hoverAnimated = true,
  dotClassName,
  ...rest
}: SpinnerkitIconProps) {
  const reducedMotion = usePrefersReducedMotion();

  const { phase, onMouseEnter, onMouseLeave } = useSpinnerkitPhases({
    animated: animated && !reducedMotion,
    hoverAnimated: Boolean(hoverAnimated && !reducedMotion),
    speed
  });

  return (
    <SpinnerkitBase
      size={size}
      dotSize={dotSize}
      color={color}
      speed={speed}
      ariaLabel={ariaLabel}
      className={className}
      pattern={pattern}
      muted={muted}
      dotClassName={dotClassName}
      phase={phase}
      reducedMotion={reducedMotion}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      animationResolver={animationResolver}
      {...rest}
    />
  );
}
