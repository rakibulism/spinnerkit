"use client";

import { createGlyphSpin3Component } from "@/components/ui/spinnerkit-core";
import type { SpinnerkitCommonProps } from "@/components/ui/spinnerkit-core";

export type Sk3x3_18Props = SpinnerkitCommonProps;

/** Checkmark — row-major 0/1 form. */
const CHECK_GLYPH = [0, 0, 1, 0, 1, 0, 1, 0, 0] as const;

export const Sk3x3_18 = createGlyphSpin3Component("Sk3x3_18", CHECK_GLYPH);
