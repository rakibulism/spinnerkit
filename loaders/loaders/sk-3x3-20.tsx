"use client";

import { createGlyphSpin3Component } from "../core/glyph-spin-3-factory";
import type { SpinnerkitCommonProps } from "../types";

export type Sk3x3_20Props = SpinnerkitCommonProps;

/** L-shaped corner — row-major 0/1 form. */
const CORNER_GLYPH = [1, 1, 0, 1, 0, 0, 1, 0, 0] as const;

export const Sk3x3_20 = createGlyphSpin3Component("Sk3x3_20", CORNER_GLYPH);
