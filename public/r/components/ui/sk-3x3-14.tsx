"use client";

import { useMemo } from "react";

import { Spinnerkit3Base } from "@/components/ui/spinnerkit-core";
import { useSpinnerkitPhases } from "@/components/ui/spinnerkit-hooks";
import { isCenterCell3, outerRingClockwise3OrderValue } from "@/components/ui/spinnerkit-core";
import { usePrefersReducedMotion } from "@/components/ui/spinnerkit-hooks";
import { useSteppedCycle } from "@/components/ui/spinnerkit-hooks";
import type { DotAnimationResolver, SpinnerkitCommonProps } from "@/components/ui/spinnerkit-core";

export type Sk3x3_14Props = SpinnerkitCommonProps;

const BASE_OPACITY = 0.06;
const TAIL_LEVELS = [0.92, 0.52, 0.24] as const;
const PERIMETER = 8;

export function Sk3x3_14({
  speed = 1.6,
  pattern = "full",
  dotShape = "circle",
  animated = true,
  hoverAnimated = false,
  ...rest
}: Sk3x3_14Props) {
  const reducedMotion = usePrefersReducedMotion();
  const { phase: skPhase, onMouseEnter, onMouseLeave } = useSpinnerkitPhases({
    animated: Boolean(animated && !reducedMotion),
    hoverAnimated: Boolean(hoverAnimated && !reducedMotion),
    speed
  });
  const step = useSteppedCycle({
    active: !reducedMotion && skPhase !== "idle",
    cycleMsBase: 1150,
    steps: PERIMETER,
    speed
  });

  const animationResolver = useMemo<DotAnimationResolver>(() => {
    const head = step % PERIMETER;

    return ({ isActive, index, row, col, reducedMotion: rm, phase }) => {
      if (!isActive) {
        return { className: "sk-inactive" };
      }

      if (isCenterCell3(row, col)) {
        const opacity = rm || phase === "idle" ? 0.18 : 0.1 + (head % 2) * 0.08;
        return { style: { opacity } };
      }

      const order = outerRingClockwise3OrderValue(index);
      if (order < 0) {
        return { style: { opacity: BASE_OPACITY } };
      }

      const trail = (head - order + PERIMETER) % PERIMETER;
      let opacity = BASE_OPACITY;
      for (let i = 0; i < TAIL_LEVELS.length; i += 1) {
        if (trail === i) {
          opacity = BASE_OPACITY + TAIL_LEVELS[i]! * 0.82;
          break;
        }
      }

      if (rm || phase === "idle") {
        return { style: { opacity } };
      }

      return { style: { opacity } };
    };
  }, [step]);

  return (
    <Spinnerkit3Base
      {...rest}
      size={rest.size ?? 24}
      dotSize={rest.dotSize ?? 6}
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
