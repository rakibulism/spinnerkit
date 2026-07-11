"use client";

import { createPathWaveComponent } from "../core/path-wave-factory";
import { concentricRingNormFromIndex } from "../core/grid-paths";
import type { SpinnerkitCommonProps } from "../types";

export type SkSquare23Props = SpinnerkitCommonProps;

export const SkSquare23 = createPathWaveComponent("SkSquare23", ({ index }) =>
  concentricRingNormFromIndex(index)
);
