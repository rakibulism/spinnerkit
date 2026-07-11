"use client";

import { createGlyphSpin3Component } from "@/components/ui/spinnerkit-core";
import type { SpinnerkitCommonProps } from "@/components/ui/spinnerkit-core";

export type Sk3x3_21Props = SpinnerkitCommonProps;

/** Play triangle — row-major 0/1 form. */
const PLAY_GLYPH = [1, 0, 0, 1, 1, 0, 1, 0, 0] as const;

export const Sk3x3_21 = createGlyphSpin3Component("Sk3x3_21", PLAY_GLYPH);
