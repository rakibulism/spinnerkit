"use client";

import { useMemo } from "react";

import { SpinnerkitBase } from "@/components/ui/spinnerkit-core";
import { useSpinnerkitPhases } from "@/components/ui/spinnerkit-hooks";
import { isWithinCircularMask } from "@/components/ui/spinnerkit-core";
import { rowMajorIndex } from "@/components/ui/spinnerkit-core";
import { usePrefersReducedMotion } from "@/components/ui/spinnerkit-hooks";
import { useSteppedCycle } from "@/components/ui/spinnerkit-hooks";
import type { DotAnimationResolver, SpinnerkitCommonProps } from "@/components/ui/spinnerkit-core";

export type SkCircular3Props = SpinnerkitCommonProps;

const STEP_COUNT = 24;
const BASE_OPACITY = 0.08;
const RING_BASE_OPACITY = 0.2;
const CORE_OPACITY = 0.16;
const COMET_TAIL = [1, 0.78, 0.56, 0.36, 0.22] as const;
const SECONDARY_COMET_SCALE = 0.72;

const CIRCULAR_RING_PATH: readonly number[] = [
  rowMajorIndex(0, 1),
  rowMajorIndex(0, 2),
  rowMajorIndex(0, 3),
  rowMajorIndex(1, 4),
  rowMajorIndex(2, 4),
  rowMajorIndex(3, 4),
  rowMajorIndex(4, 3),
  rowMajorIndex(4, 2),
  rowMajorIndex(4, 1),
  rowMajorIndex(3, 0),
  rowMajorIndex(2, 0),
  rowMajorIndex(1, 0)
];
const LOOP_LEN = CIRCULAR_RING_PATH.length;

export function SkCircular3({
  speed = 1.6,
  animated = true,
  hoverAnimated = false,
  ...rest
}: SkCircular3Props) {
  const reducedMotion = usePrefersReducedMotion();
  const { phase: skPhase, onMouseEnter, onMouseLeave } = useSpinnerkitPhases({
    animated: Boolean(animated && !reducedMotion),
    hoverAnimated: Boolean(hoverAnimated && !reducedMotion),
    speed
  });
  const headStep = useSteppedCycle({
    active: !reducedMotion && skPhase !== "idle",
    cycleMsBase: 1650,
    steps: STEP_COUNT,
    speed,
    idleStep: 6
  });

  const resolver = useMemo<DotAnimationResolver>(() => {
    return ({ index, row, col, phase }) => {
      if (!isWithinCircularMask(row, col)) {
        return { className: "sk-inactive" };
      }

      const pathOrder = CIRCULAR_RING_PATH.indexOf(index);
      const isCore = row === 2 && col === 2;
      if (pathOrder === -1) {
        return { style: { opacity: isCore ? CORE_OPACITY : BASE_OPACITY } };
      }

      if (reducedMotion || phase === "idle") {
        return { style: { opacity: RING_BASE_OPACITY + (pathOrder / (LOOP_LEN - 1)) * 0.56 } };
      }

      const leadA = Math.floor((headStep / STEP_COUNT) * LOOP_LEN) % LOOP_LEN;
      const leadB = (leadA + Math.floor(LOOP_LEN / 2)) % LOOP_LEN;
      let opacity = BASE_OPACITY;

      for (let i = 0; i < COMET_TAIL.length; i += 1) {
        const weight = COMET_TAIL[i] ?? 0;
        const tailA = (leadA - i + LOOP_LEN) % LOOP_LEN;
        const tailB = (leadB - i + LOOP_LEN) % LOOP_LEN;
        if (pathOrder === tailA) {
          opacity = Math.max(opacity, weight);
        }
        if (pathOrder === tailB) {
          opacity = Math.max(opacity, weight * SECONDARY_COMET_SCALE);
        }
      }

      return { style: { opacity: Math.min(1, opacity) } };
    };
  }, [headStep, reducedMotion]);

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
