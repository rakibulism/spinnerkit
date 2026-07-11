"use client";

import { Spinnerkit3Base } from "../base/spinnerkit-3-base";
import { useSpinnerkitPhases } from "./phases";
import { usePrefersReducedMotion } from "../hooks/use-prefers-reduced-motion";
import type { DotAnimationResolver, SpinnerkitCommonProps } from "../types";

type Sk3x3ComponentProps = SpinnerkitCommonProps;

export function createSk3x3Component(
  displayName: string,
  animationResolver: DotAnimationResolver,
  defaultSpeed = 1.15
) {
  function Sk3x3Component({
    pattern = "full",
    dotShape = "circle",
    animated = true,
    hoverAnimated = false,
    speed = defaultSpeed,
    ...rest
  }: Sk3x3ComponentProps) {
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

  Sk3x3Component.displayName = displayName;
  return Sk3x3Component;
}
