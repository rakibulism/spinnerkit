"use client";

import type { CSSProperties } from "react";

import { Spinnerkit3Base } from "../base/spinnerkit-3-base";
import { useSpinnerkitPhases } from "../core/phases";
import { spiralInward3NormFromIndex, spiralInward3OrderValue, wave3PathOpacityFromNorm } from "../core/grid-paths-3";
import { usePrefersReducedMotion } from "../hooks/use-prefers-reduced-motion";
import type { DotAnimationResolver, SpinnerkitCommonProps } from "../types";

export type Sk3x3_1Props = SpinnerkitCommonProps;

const animationResolver: DotAnimationResolver = ({ isActive, index, reducedMotion, phase }) => {
  if (!isActive) {
    return { className: "sk-inactive" };
  }

  const order = spiralInward3OrderValue(index);
  const pathNorm = spiralInward3NormFromIndex(index);
  const style = { "--sk-spiral-order": order } as CSSProperties;

  if (reducedMotion || phase === "idle") {
    return {
      style: {
        ...style,
        opacity: wave3PathOpacityFromNorm(pathNorm)
      }
    };
  }

  return { className: "sk-spiral-snake-3", style };
};

export function Sk3x3_1({
  speed = 1.15,
  pattern = "full",
  dotShape = "circle",
  animated = true,
  hoverAnimated = false,
  ...rest
}: Sk3x3_1Props) {
  const reducedMotion = usePrefersReducedMotion();
  const { phase: skPhase, onMouseEnter, onMouseLeave } = useSpinnerkitPhases({
    animated: Boolean(animated && !reducedMotion),
    hoverAnimated: Boolean(hoverAnimated && !reducedMotion),
    speed
  });

  return (
    <Spinnerkit3Base
      {...rest}
      speed={speed}
      pattern={pattern}
      dotShape={dotShape}
      animated={animated}
      phase={skPhase}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      reducedMotion={reducedMotion}
      animationResolver={animationResolver}
    />
  );
}
