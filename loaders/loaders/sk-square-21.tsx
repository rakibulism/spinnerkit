"use client";

import { createPathWaveComponent } from "../core/path-wave-factory";
import { snakePathNormFromIndex } from "../core/grid-paths";
import type { SpinnerkitCommonProps } from "../types";

export type SkSquare21Props = SpinnerkitCommonProps;

export const SkSquare21 = createPathWaveComponent("SkSquare21", ({ index }) =>
  snakePathNormFromIndex(index)
);
