"use client";

import { createGlyphSpin3Component } from "../core/glyph-spin-3-factory";
import type { SpinnerkitCommonProps } from "../types";

export type Sk3x3_16Props = SpinnerkitCommonProps;

/** Smiley — eyes and mouth in row-major 0/1 form. */
const SMILEY_GLYPH = [1, 0, 1, 0, 0, 0, 0, 1, 0] as const;

export const Sk3x3_16 = createGlyphSpin3Component("Sk3x3_16", SMILEY_GLYPH);
