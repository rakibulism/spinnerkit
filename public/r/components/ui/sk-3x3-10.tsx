"use client";

import type { CSSProperties } from "react";

import { createSk3x3Component } from "@/components/ui/spinnerkit-core";
import {
  isCenterCell3,
  outerRingClockwise3NormFromIndex,
  outerRingClockwise3OrderValue,
  wave3PathOpacityFromNorm
} from "@/components/ui/spinnerkit-core";
import type { DotAnimationResolver, SpinnerkitCommonProps } from "@/components/ui/spinnerkit-core";

export type Sk3x3_10Props = SpinnerkitCommonProps;

const animationResolver: DotAnimationResolver = ({
  isActive,
  index,
  row,
  col,
  reducedMotion,
  phase
}) => {
  if (!isActive) {
    return { className: "sk-inactive" };
  }

  if (isCenterCell3(row, col)) {
    if (reducedMotion || phase === "idle") {
      return { style: { opacity: 0.2 } };
    }
    return { className: "sk-core-pulse-3" };
  }

  const order = outerRingClockwise3OrderValue(index);
  const path = outerRingClockwise3NormFromIndex(index);
  const style = {
    "--sk-frame-order": order,
    "--sk-path": path
  } as CSSProperties;

  if (reducedMotion || phase === "idle") {
    return {
      style: {
        ...style,
        opacity: wave3PathOpacityFromNorm(path)
      }
    };
  }

  return { className: "sk-frame-chase-3", style };
};

export const Sk3x3_10 = createSk3x3Component("Sk3x3_10", animationResolver, 1.75);
