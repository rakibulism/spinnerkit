"use client";

import { useMemo, type CSSProperties } from "react";

import { SpinnerkitBase } from "../base/spinnerkit-base";
import { useSpinnerkitPhases } from "../core/phases";
import { usePrefersReducedMotion } from "../hooks/use-prefers-reduced-motion";
import type { DotAnimationResolver, SpinnerkitCommonProps } from "../types";

export type SkSquare6Props = SpinnerkitCommonProps;

const COLUMN_HEIGHT = 5;

export function SkSquare6({
  speed = 1,
  pattern = "full",
  animated = true,
  hoverAnimated = false,
  ...rest
}: SkSquare6Props) {
  const reducedMotion = usePrefersReducedMotion();
  const { phase: skPhase, onMouseEnter, onMouseLeave } = useSpinnerkitPhases({
    animated: Boolean(animated && !reducedMotion),
    hoverAnimated: Boolean(hoverAnimated && !reducedMotion),
    speed
  });

  const animationResolver = useMemo<DotAnimationResolver>(() => {
    return ({ isActive, row, col, phase }) => {
      if (!isActive) {
        return { className: "sk-inactive" };
      }

      const goesUp = col % 2 === 0;
      const position = goesUp ? COLUMN_HEIGHT - 1 - row : row;

      if (reducedMotion || phase === "idle") {
        return { style: { opacity: 0.22 + (position / (COLUMN_HEIGHT - 1)) * 0.66 } };
      }

      return {
        className: "sk-square6-col-snake",
        style: { "--sk-col-pos": position } as CSSProperties
      };
    };
  }, [reducedMotion]);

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
      animationResolver={animationResolver}
    />
  );
}
