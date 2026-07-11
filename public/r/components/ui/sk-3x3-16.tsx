"use client";

import { createGlyphSpin3Component } from "@/components/ui/spinnerkit-core";
import type { SpinnerkitCommonProps } from "@/components/ui/spinnerkit-core";

export type Sk3x3_16Props = SpinnerkitCommonProps;

/** Smiley — eyes and mouth in row-major 0/1 form. */
const SMILEY_GLYPH = [1, 0, 1, 0, 0, 0, 0, 1, 0] as const;

export const Sk3x3_16 = createGlyphSpin3Component("Sk3x3_16", SMILEY_GLYPH);
