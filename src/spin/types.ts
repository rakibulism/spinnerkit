export type SpinVariant = "grid" | "orbit" | "ring" | "spiral" | "pulse" | "scatter" | "matrix";

export type SpinDirection = "clockwise" | "counter";

export type SpinEasing = "linear" | "ease-in-out";

export interface SpinProps {
  /** Which spinning motion pattern to render. */
  variant?: SpinVariant;
  /** Overall footprint of the spinner in pixels. */
  size?: number;
  /** Seconds per revolution. Lower is faster. */
  speed?: number;
  /** Rotation direction. */
  direction?: SpinDirection;
  /** Timing function applied to the motion. */
  easing?: SpinEasing;
  /** Delay in seconds before the animation starts. */
  delay?: number;
  /** Spacing between elements, in pixels, where the variant supports it. */
  gap?: number;
  /** "auto" cycles through the palette, or pass any CSS color. */
  color?: "auto" | (string & {});
  /** Enables onHover reverse, onClick speed-up, and a slow-start onLoad ramp. */
  interactive?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
