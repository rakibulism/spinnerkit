"use client";

import type { CSSProperties } from "react";

import { createSk3x3Component } from "@/components/ui/spinnerkit-core";
import { snakePath3NormFromIndex, snakePath3OrderValue, wave3PathOpacityFromNorm } from "@/components/ui/spinnerkit-core";
import type { DotAnimationResolver, SpinnerkitCommonProps } from "@/components/ui/spinnerkit-core";

export type Sk3x3_9Props = SpinnerkitCommonProps;

const animationResolver: DotAnimationResolver = ({ isActive, index, reducedMotion, phase }) => {
  if (!isActive) {
    return { className: "sk-inactive" };
  }

  const order = snakePath3OrderValue(index);
  const path = snakePath3NormFromIndex(index);
  const style = {
    "--sk-snake-order": order,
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

  return { className: "sk-snake-path-3", style };
};

export const Sk3x3_9 = createSk3x3Component("Sk3x3_9", animationResolver, 1.75);
