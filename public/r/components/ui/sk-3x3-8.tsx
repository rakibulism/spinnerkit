"use client";

import type { CSSProperties } from "react";

import { createSk3x3Component } from "@/components/ui/spinnerkit-core";
import { rowWave3NormFromRow, wave3PathOpacityFromNorm } from "@/components/ui/spinnerkit-core";
import type { DotAnimationResolver, SpinnerkitCommonProps } from "@/components/ui/spinnerkit-core";

export type Sk3x3_8Props = SpinnerkitCommonProps;

const animationResolver: DotAnimationResolver = ({ isActive, row, reducedMotion, phase }) => {
  if (!isActive) {
    return { className: "sk-inactive" };
  }

  const path = rowWave3NormFromRow(row);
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

export const Sk3x3_8 = createSk3x3Component("Sk3x3_8", animationResolver, 1.75);
