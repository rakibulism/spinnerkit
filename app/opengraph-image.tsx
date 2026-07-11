import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt =
  "Spinnerkit — a React component library of spinner loaders you install via a shadcn-protocol registry and own as local code.";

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

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "96px",
          background: "#fafaf9",
          fontFamily: "sans-serif"
        }}
      >
        <div
          style={{
            display: "flex",
            width: 132,
            height: 132,
            borderRadius: 30,
            background: "linear-gradient(315deg, #f2f2f0 0%, #ffffff 100%)",
            border: "1px solid rgba(0,0,0,0.06)",
            marginBottom: 56
          }}
        >
          <svg viewBox="0 0 190 190" width="132" height="132">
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
        <div
          style={{
            display: "flex",
            fontSize: 88,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "#111319"
          }}
        >
          Spinnerkit
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: 32,
            color: "#5e5e55",
            maxWidth: 900
          }}
        >
          Spinner loaders for React — install via a shadcn-protocol registry, own the code.
        </div>
      </div>
    ),
    { ...size }
  );
}
