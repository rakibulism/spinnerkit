"use client";

import type { CSSProperties } from "react";

import { createSk3x3Component } from "@/components/ui/spinnerkit-core";
import { colWave3NormFromColReverse, wave3PathOpacityFromNorm } from "@/components/ui/spinnerkit-core";
import type { DotAnimationResolver, SpinnerkitCommonProps } from "@/components/ui/spinnerkit-core";

export type Sk3x3_13Props = SpinnerkitCommonProps;

const animationResolver: DotAnimationResolver = ({ isActive, col, reducedMotion, phase }) => {
  if (!isActive) {
    return { className: "sk-inactive" };
  }

  const path = colWave3NormFromColReverse(col);
  const style = { "--sk-path": path } as CSSProperties;

  if (reducedMotion || phase === "idle") {
    return {
      style: {
        ...style,
        opacity: wave3PathOpacityFromNorm(path)
      }
    };
  }

  return { className: "sk-path-3", style };
};

export const Sk3x3_13 = createSk3x3Component("Sk3x3_13", animationResolver, 1.75);
