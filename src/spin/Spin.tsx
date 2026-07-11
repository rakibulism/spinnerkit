import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import type { SpinProps } from "./types";
import { paletteColor } from "./palette";
import "./spin.css";

const DEFAULT_SIZE = 48;
const DEFAULT_SPEED = 1.6;
const WARMUP_MULTIPLIER = 2.4;
const WARMUP_DURATION_MS = 900;
const MATRIX_SIZE = 5;
const MATRIX_CENTER = 2;

function isMatrixCellActive(row: number, col: number) {
  return Math.abs(row - MATRIX_CENTER) + Math.abs(col - MATRIX_CENTER) <= 2;
}

export function Spin({
  variant = "ring",
  size = DEFAULT_SIZE,
  speed = DEFAULT_SPEED,
  direction = "clockwise",
  easing = "ease-in-out",
  delay = 0,
  gap = 4,
  color = "auto",
  interactive = false,
  className,
  style,
}: SpinProps) {
  const [hoverReversed, setHoverReversed] = useState(false);
  const [speedBoost, setSpeedBoost] = useState(1);
  const [warming, setWarming] = useState(interactive);

  useEffect(() => {
    if (!interactive) return;
    const timer = setTimeout(() => setWarming(false), WARMUP_DURATION_MS);
    return () => clearTimeout(timer);
  }, [interactive]);

  const effectiveDirection =
    interactive && hoverReversed
      ? direction === "clockwise"
        ? "counter"
        : "clockwise"
      : direction;

  const effectiveSpeed = (warming ? speed * WARMUP_MULTIPLIER : speed) / speedBoost;

  const vars = useMemo(
    () =>
      ({
        "--spin-size": `${size}px`,
        "--spin-duration": `${effectiveSpeed}s`,
        "--spin-easing": easing,
        "--spin-delay": `${delay}s`,
        "--spin-gap": `${gap}px`,
        "--spin-direction": effectiveDirection === "clockwise" ? "normal" : "reverse",
        "--spin-sweep": effectiveDirection === "clockwise" ? 1 : -1,
        "--spin-color": color === "auto" ? paletteColor(0) : color,
      }) as CSSProperties,
    [size, effectiveSpeed, easing, delay, gap, effectiveDirection, color],
  );

  const handlers = interactive
    ? {
        onMouseEnter: () => setHoverReversed(true),
        onMouseLeave: () => setHoverReversed(false),
        onClick: () => setSpeedBoost((current) => (current >= 3 ? 1 : current + 0.75)),
      }
    : {};

  return (
    <div
      className={["spin", `spin--${variant}`, interactive && "spin--interactive", className]
        .filter(Boolean)
        .join(" ")}
      style={{ ...vars, ...style }}
      {...handlers}
    >
      <SpinVariantContent variant={variant} color={color} />
    </div>
  );
}

function SpinVariantContent({
  variant,
  color,
}: {
  variant: NonNullable<SpinProps["variant"]>;
  color: SpinProps["color"];
}) {
  const dotColor = (index: number) => (color === "auto" ? paletteColor(index) : color);

  switch (variant) {
    case "grid":
      return (
        <div className="spin__grid">
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} className="spin__dot" style={{ background: dotColor(i), "--i": i } as CSSProperties} />
          ))}
        </div>
      );
    case "orbit":
      return (
        <div className="spin__orbit">
          <div className="spin__orbit-ring spin__orbit-ring--outer">
            <span className="spin__dot" style={{ background: dotColor(0) }} />
          </div>
          <div className="spin__orbit-ring spin__orbit-ring--inner">
            <span className="spin__dot" style={{ background: dotColor(1) }} />
          </div>
        </div>
      );
    case "ring":
      return <div className="spin__ring" style={{ borderTopColor: dotColor(0) }} />;
    case "spiral":
      return (
        <div className="spin__spiral">
          {Array.from({ length: 4 }, (_, i) => (
            <span
              key={i}
              className="spin__spiral-arm"
              style={{ background: dotColor(i), "--i": i } as CSSProperties}
            />
          ))}
        </div>
      );
    case "pulse":
      return <div className="spin__pulse" style={{ background: dotColor(0) }} />;
    case "scatter":
      return (
        <div className="spin__scatter">
          {Array.from({ length: 6 }, (_, i) => (
            <span
              key={i}
              className="spin__dot"
              style={{ background: dotColor(i), "--i": i } as CSSProperties}
            />
          ))}
        </div>
      );
    case "matrix":
      return (
        <div className="spin__matrix" style={{ "--cols": MATRIX_SIZE } as CSSProperties}>
          {Array.from({ length: MATRIX_SIZE * MATRIX_SIZE }, (_, i) => {
            const row = Math.floor(i / MATRIX_SIZE);
            const col = i % MATRIX_SIZE;
            const active = isMatrixCellActive(row, col);
            return (
              <span
                key={i}
                className={["spin__matrix-dot", !active && "spin__matrix-dot--inactive"].filter(Boolean).join(" ")}
                style={
                  active
                    ? ({ background: dotColor(0), "--diagonal": row + col } as CSSProperties)
                    : undefined
                }
              />
            );
          })}
        </div>
      );
    default:
      return null;
  }
}
