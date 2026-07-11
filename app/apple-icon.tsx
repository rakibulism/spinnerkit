import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const SPOKES: ReadonlyArray<readonly [angle: number, opacity: number]> = [
  [0, 1],
  [45, 0.86],
  [90, 0.72],
  [135, 0.58],
  [180, 0.42],
  [225, 0.28],
  [270, 0.18],
  [315, 0.1]
];

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(315deg, #f2f2f0 0%, #ffffff 100%)"
        }}
      >
        <svg viewBox="0 0 190 190" width="180" height="180">
          {SPOKES.map(([angle, opacity]) => (
            <rect
              key={angle}
              x="90"
              y="39"
              width="10"
              height="26"
              rx="5"
              fill="#111319"
              opacity={opacity}
              transform={`rotate(${angle} 95 95)`}
            />
          ))}
        </svg>
      </div>
    ),
    { ...size }
  );
}
