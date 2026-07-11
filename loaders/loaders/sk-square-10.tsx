"use client";

import { useMemo } from "react";

import { SpinnerkitBase } from "../base/spinnerkit-base";
import { useSpinnerkitPhases } from "../core/phases";
import { GRID_SIZE } from "../core/patterns";
import { usePrefersReducedMotion } from "../hooks/use-prefers-reduced-motion";
import { useSteppedCycle } from "../hooks/use-stepped-cycle";
import type { DotAnimationResolver, SpinnerkitCommonProps } from "../types";

export type SkSquare10Props = SpinnerkitCommonProps;

const ROWS = GRID_SIZE;

const BASE_OPACITY = 0.08;
const PEAK_OPACITY = 1;
const DECAY = 0.72;
const COL_WARP = 0.07;

export function SkSquare10({
  speed = 1,
  pattern = "full",
  animated = true,
  hoverAnimated = false,
  ...rest
}: SkSquare10Props) {
  const reducedMotion = usePrefersReducedMotion();
  const { phase: skPhase, onMouseEnter, onMouseLeave } = useSpinnerkitPhases({
    animated: Boolean(animated && !reducedMotion),
    hoverAnimated: Boolean(hoverAnimated && !reducedMotion),
    speed
  });
  const scanRow = useSteppedCycle({
    active: !reducedMotion && skPhase !== "idle",
    cycleMsBase: 1500,
    steps: ROWS,
    speed,
  });

  const resolver = useMemo<DotAnimationResolver>(() => {
    return ({ isActive, row, col, phase }) => {
      if (!isActive) {
        return { className: "sk-inactive" };
      }

      if (reducedMotion || phase === "idle") {
        const falloff = (ROWS - 1 - row) / Math.max(1, ROWS - 1);
        return { style: { opacity: BASE_OPACITY + falloff * 0.38 } };
      }

      const colGain = 1 + COL_WARP * Math.sin(col * 1.72 + scanRow * 0.61);

      if (row > scanRow) {
        return { style: { opacity: BASE_OPACITY } };
      }

      const age = scanRow - row;
      const trail = Math.exp(-age * DECAY);
      const opacity = BASE_OPACITY + (PEAK_OPACITY - BASE_OPACITY) * trail * colGain;

      return { style: { opacity: Math.min(PEAK_OPACITY, opacity) } };
    };
  }, [reducedMotion, scanRow]);

  return (
    <SpinnerkitBase
      {...rest}
      speed={speed}
      pattern={pattern}
      animated={animated}
      phase={skPhase}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      reducedMotion={reducedMotion}
      animationResolver={resolver}
    />
  );
}
