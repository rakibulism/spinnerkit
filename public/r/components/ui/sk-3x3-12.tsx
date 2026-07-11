"use client";

import type { CSSProperties } from "react";

import { createSk3x3Component } from "@/components/ui/spinnerkit-core";
import type { DotAnimationResolver, SpinnerkitCommonProps } from "@/components/ui/spinnerkit-core";

export type Sk3x3_12Props = SpinnerkitCommonProps;

const animationResolver: DotAnimationResolver = ({
  isActive,
  distanceFromCenter,
  reducedMotion,
  phase
}) => {
  if (!isActive) {
    return { className: "sk-inactive" };
  }

  const ring = Math.max(0, Math.min(2, Math.round(distanceFromCenter)));
  const style = { "--sk-distance": distanceFromCenter } as CSSProperties;

  if (reducedMotion || phase === "idle") {
    return {
      style: {
        ...style,
        opacity: 0.06 + (1 - ring / 2) * 0.82
      }
    };
  }

  return { className: "sk-distance-ripple-3", style };
};

export const Sk3x3_12 = createSk3x3Component("Sk3x3_12", animationResolver, 1.75);
