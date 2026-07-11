"use client";

import { createGlyphSpin3Component } from "@/components/ui/spinnerkit-core";
import type { SpinnerkitCommonProps } from "@/components/ui/spinnerkit-core";

export type Sk3x3_19Props = SpinnerkitCommonProps;

/** Right arrow — row-major 0/1 form. */
const ARROW_GLYPH = [0, 1, 0, 0, 1, 1, 0, 1, 0] as const;

export const Sk3x3_19 = createGlyphSpin3Component("Sk3x3_19", ARROW_GLYPH);
