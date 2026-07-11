import { useId } from "react";

export type SiteMarkIconProps = {
  className?: string;
};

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

/** Inline SVG of the Spinnerkit site mark (same artwork as `app/icon.svg`). */
export function SiteMarkIcon({ className }: SiteMarkIconProps) {
  const uid = useId().replace(/:/g, "");
  const bgId = `${uid}-bg`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 190 190"
      fill="none"
      className={className}
      aria-hidden
    >
      <rect width="190" height="190" rx="44" fill={`url(#${bgId})`} />
      <rect x="0.5" y="0.5" width="189" height="189" rx="43.5" stroke="#000000" strokeOpacity="0.06" />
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
      <defs>
        <linearGradient id={bgId} x1="0" y1="190" x2="190" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f2f2f0" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
      </defs>
    </svg>
  );
}
