"use client";

import { useMemo } from "react";

import { SpinnerkitBase } from "../base/spinnerkit-base";
import { useSpinnerkitPhases } from "../core/phases";
import { isWithinCircularMask } from "../core/circle-mask";
import { useCyclePhase } from "../hooks/use-cycle-phase";
import { usePrefersReducedMotion } from "../hooks/use-prefers-reduced-motion";
import type { DotAnimationResolver, SpinnerkitCommonProps } from "../types";

export type SkCircular19Props = SpinnerkitCommonProps;

const STEP_COUNT = 24;
const BASE_OPACITY = 0.07;
const MID_OPACITY = 0.34;
const HIGH_OPACITY = 0.95;

const ORBIT_POINTS: ReadonlyArray<readonly [number, number]> = [
  [1, 1],
  [1, 2],
  [1, 3],
  [2, 3],
  [3, 3],
  [3, 2],
  [3, 1],
  [2, 1]
];

export function SkCircular19({
  speed = 1,
  animated = true,
  hoverAnimated = false,
  ...rest
}: SkCircular19Props) {
  const reducedMotion = usePrefersReducedMotion();
  const { phase: skPhase, onMouseEnter, onMouseLeave } = useSpinnerkitPhases({
    animated: Boolean(animated && !reducedMotion),
    hoverAnimated: Boolean(hoverAnimated && !reducedMotion),
    speed
  });
  const phase = useCyclePhase({
    active: !reducedMotion && skPhase !== "idle",
    cycleMsBase: 1280,
    speed
  });

  const resolver = useMemo<DotAnimationResolver>(() => {
    return ({ row, col, phase: p }) => {
      if (!isWithinCircularMask(row, col)) {
        return { className: "sk-inactive" };
      }

      const t =
        reducedMotion || p === "idle"
          ? 0
          : Math.floor((phase) * ORBIT_POINTS.length) % ORBIT_POINTS.length;
      const [headRow, headCol] = ORBIT_POINTS[t]!;
      const [tailRow, tailCol] = ORBIT_POINTS[(t + ORBIT_POINTS.length - 1) % ORBIT_POINTS.length]!;

      let opacity = BASE_OPACITY;
      if (row === headRow && col === headCol) {
        opacity = HIGH_OPACITY;
      } else if (row === tailRow && col === tailCol) {
        opacity = 0.62;
      } else if ((col === 1 || col === 3) && (row === 1 || row === 2 || row === 3)) {
        opacity = MID_OPACITY;
      } else if (row === 2 && col === 2) {
        opacity = 0.2;
      }

      return { style: { opacity } };
    };
  }, [reducedMotion, phase]);

  return (
    <SpinnerkitBase
      {...rest}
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
