"use client";

import type { CSSProperties } from "react";

import { SpinnerkitBase } from "@/components/ui/spinnerkit-core";
import { useSpinnerkitPhases } from "@/components/ui/spinnerkit-hooks";
import { isWithinCircularMask } from "@/components/ui/spinnerkit-core";
import { rowMajorIndex } from "@/components/ui/spinnerkit-core";
import { usePrefersReducedMotion } from "@/components/ui/spinnerkit-hooks";
import type { DotAnimationResolver, SpinnerkitCommonProps } from "@/components/ui/spinnerkit-core";

export type SkCircular2Props = SpinnerkitCommonProps;

const RING_PATH: readonly number[] = [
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

const LOOP_LEN = RING_PATH.length;
const BASE_OPACITY = 0.08;

export function SkCircular2({
  speed = 1.8,
  animated = true,
  hoverAnimated = false,
  ...rest
}: SkCircular2Props) {
  const reducedMotion = usePrefersReducedMotion();
  const { phase: skPhase, onMouseEnter, onMouseLeave } = useSpinnerkitPhases({
    animated: Boolean(animated && !reducedMotion),
    hoverAnimated: Boolean(hoverAnimated && !reducedMotion),
    speed
  });
  const resolver: DotAnimationResolver = ({ index, row, col, phase }) => {
    if (!isWithinCircularMask(row, col)) {
      return { className: "sk-inactive" };
    }

    const onRing = RING_PATH.indexOf(index);
    if (onRing === -1) {
      return { style: { opacity: row === 2 && col === 2 ? 0.18 : BASE_OPACITY } };
    }

    if (reducedMotion || phase === "idle") {
      return { style: { opacity: 0.28 + (onRing / (LOOP_LEN - 1)) * 0.58 } };
    }

    return {
      className: "sk-circular2-ring",
      style: { "--sk-ring-order": onRing } as CSSProperties
    };
  };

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
