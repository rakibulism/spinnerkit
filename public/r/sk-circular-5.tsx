"use client";

import { useMemo } from "react";

import { SpinnerkitBase } from "@/components/ui/spinnerkit-core";
import { useSpinnerkitPhases } from "@/components/ui/spinnerkit-hooks";
import { isWithinCircularMask } from "@/components/ui/spinnerkit-core";
import { useCyclePhase } from "@/components/ui/spinnerkit-hooks";
import { usePrefersReducedMotion } from "@/components/ui/spinnerkit-hooks";
import type { DotAnimationResolver, SpinnerkitCommonProps } from "@/components/ui/spinnerkit-core";

export type SkCircular5Props = SpinnerkitCommonProps;

const BASE_OPACITY = 0.08;
const BLADE_OPACITY = 0.94;
const HALO_OPACITY = 0.34;

export function SkCircular5({
  speed = 1.7,
  animated = true,
  hoverAnimated = false,
  ...rest
}: SkCircular5Props) {
  const reducedMotion = usePrefersReducedMotion();
  const { phase: skPhase, onMouseEnter, onMouseLeave } = useSpinnerkitPhases({
    animated: Boolean(animated && !reducedMotion),
    hoverAnimated: Boolean(hoverAnimated && !reducedMotion),
    speed
  });
  const phase = useCyclePhase({
    active: !reducedMotion && skPhase !== "idle",
    cycleMsBase: 1650,
    speed
  });

  const resolver = useMemo<DotAnimationResolver>(() => {
    return ({ row, col, phase: p }) => {
      if (!isWithinCircularMask(row, col)) {
        return { className: "sk-inactive" };
      }

      const x = col - 2;
      const y = row - 2;
      const radius = Math.hypot(x, y);
      const angle = Math.atan2(y, x);
      const theta = (reducedMotion || p === "idle" ? 0 : phase) * Math.PI * 2;
      const pinwheel = Math.cos(angle * 4 - theta * 2.2);
      const radialGate = Math.sin(radius * 2.1 - theta * 1.25);

      if (radius < 0.6) {
        return { style: { opacity: 0.66 } };
      }

      if (pinwheel > 0.48 && radialGate > -0.25) {
        return { style: { opacity: BLADE_OPACITY } };
      }

      if (pinwheel > 0.1) {
        return { style: { opacity: HALO_OPACITY } };
      }

      return { style: { opacity: BASE_OPACITY } };
    };
  }, [reducedMotion, phase]);

  return (
    <SpinnerkitBase
      {...rest}
      size={rest.size ?? 36}
      dotSize={rest.dotSize ?? 5}
      speed={speed}
      pattern="circle"
      animated={animated}
      phase={skPhase}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      reducedMotion={reducedMotion}
      animationResolver={resolver}
    />
  );
}
