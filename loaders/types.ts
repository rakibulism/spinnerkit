import type { CSSProperties } from "react";
import type { SpinnerkitColorPreset } from "./core/color-presets";

export type DotGridPattern = "diamond" | "full" | "outline" | "rose" | "cross" | "rings" | "circle";
export type DotShape = "circle" | "square" | "diamond" | "hearts";

export type SpinnerkitPhase = "idle" | "collapse" | "hoverRipple" | "loadingRipple";

export interface SpinnerkitCommonProps {
  size?: number;
  dotSize?: number;
  color?: string;
  colorPreset?: SpinnerkitColorPreset;
  speed?: number;
  ariaLabel?: string;
  className?: string;
  pattern?: DotGridPattern;
  muted?: boolean;
  /**
   * Adds a glow on dots from remapped opacity 0.6 (weakest) through 1 (strongest).
   */
  bloom?: boolean;
  /**
   * Uniform glow on every active dot, 0 (off) through 1 (strongest). Independent of the selective
   * `bloom` curve; when both are set, the stronger per-dot level wins. Slightly wider drop-shadow falloff than `bloom` alone.
   */
  halo?: number;
  animated?: boolean;
  hoverAnimated?: boolean;
  dotClassName?: string;
  dotShape?: DotShape;
  /**
   * Drives `--sk-opacity-base` in CSS. Used in keyframe low/rest stops and idle dot tone (0–1).
   */
  opacityBase?: number;
  /**
   * Drives `--sk-opacity-mid`. Middle brightness in echo/snake and idle blend (0–1).
   */
  opacityMid?: number;
  /**
   * Drives `--sk-opacity-peak`. Brightest stops in sk keyframes (0–1).
   */
  opacityPeak?: number;
  /**
   * Fixed pixel **gap** between the 5×5 grid tracks (independent of `size` / auto gap). When set,
   * the outer width and height become `dotSize * 5 + cellPadding * 4` and `size` is ignored for layout.
   */
  cellPadding?: number;
  /**
   * Exact outer **slot** size (px) for the loader; the grid is **uniformly scaled** to fit inside
   * (like a viewBox), combined with `minSize` as `max(boxSize, minSize)`.
   */
  boxSize?: number;
  /**
   * Minimum width and height (px) of the root slot, before any `boxSize` scaling.
   */
  minSize?: number;
  /**
   * When true, overrides the loader's own dot choreography with a radar-style sweep computed
   * from each dot's real angle/radius around the shape's center — a genuine per-dot spin, not a
   * whole-frame CSS rotation. The active dot pattern/shape is unchanged.
   */
  spinVariant?: boolean;
}

export interface DotAnimationContext {
  index: number;
  row: number;
  col: number;
  distanceFromCenter: number;
  angleFromCenter: number;
  radiusNormalized: number;
  manhattanDistance: number;
  phase: SpinnerkitPhase;
  isActive: boolean;
  reducedMotion: boolean;
}

export interface DotAnimationState {
  className?: string;
  style?: CSSProperties;
}

export type DotAnimationResolver = (ctx: DotAnimationContext) => DotAnimationState;
