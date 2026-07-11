"use client";

import { createPathWaveComponent } from "../core/path-wave-factory";
import { colWaveNormFromIndex } from "../core/grid-paths";
import type { SpinnerkitCommonProps } from "../types";

export type SkSquare22Props = SpinnerkitCommonProps;

export const SkSquare22 = createPathWaveComponent("SkSquare22", ({ index }) =>
  colWaveNormFromIndex(index)
);
