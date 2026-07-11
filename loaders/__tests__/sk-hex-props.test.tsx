import { render, screen } from "@testing-library/react";
import type { ComponentType } from "react";

import { SkHex1 } from "../loaders/sk-hex-1";
import { SkHex10 } from "../loaders/sk-hex-10";
import { SkHex2 } from "../loaders/sk-hex-2";
import { SkHex3 } from "../loaders/sk-hex-3";
import { SkHex4 } from "../loaders/sk-hex-4";
import { SkHex5 } from "../loaders/sk-hex-5";
import { SkHex6 } from "../loaders/sk-hex-6";
import { SkHex7 } from "../loaders/sk-hex-7";
import { SkHex8 } from "../loaders/sk-hex-8";
import { SkHex9 } from "../loaders/sk-hex-9";
import type { SpinnerkitCommonProps } from "../types";

const hexLoaders: Array<[string, ComponentType<SpinnerkitCommonProps>]> = [
  ["SkHex1", SkHex1],
  ["SkHex2", SkHex2],
  ["SkHex3", SkHex3],
  ["SkHex4", SkHex4],
  ["SkHex5", SkHex5],
  ["SkHex6", SkHex6],
  ["SkHex7", SkHex7],
  ["SkHex8", SkHex8],
  ["SkHex9", SkHex9],
  ["SkHex10", SkHex10]
];

describe("dotm hex loaders", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "matchMedia",
      (query: string): MediaQueryList => ({
        media: query,
        matches: false,
        onchange: null,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        addListener: vi.fn(),
        removeListener: vi.fn(),
        dispatchEvent: vi.fn()
      })
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it.each(hexLoaders)("%s wires shared visual and layout props", (_name, Loader) => {
    const { container } = render(
      <Loader
        ariaLabel="Hex loading"
        animated={false}
        boxSize={80}
        cellPadding={4}
        className="outer-slot"
        color="rgb(12, 34, 56)"
        dotClassName="custom-dot"
        dotShape="hearts"
        dotSize={6}
        minSize={64}
        muted
        opacityBase={0.11}
        opacityMid={0.44}
        opacityPeak={0.88}
        pattern="cross"
        size={48}
        speed={2}
      />
    );

    const status = screen.getByRole("status", { name: "Hex loading" });
    expect(status.classList.contains("outer-slot")).toBe(true);
    expect(status.style.width).toBe("80px");
    expect(status.style.height).toBe("80px");
    expect(status.style.minWidth).toBe("64px");
    expect(status.style.minHeight).toBe("64px");

    const grid = container.querySelector<HTMLElement>(".sk-root");
    expect(grid).toBeTruthy();
    expect(grid?.classList.contains("sk-muted")).toBe(true);
    expect(grid?.classList.contains("sk-dot-shape-hearts")).toBe(true);
    expect(grid?.style.color).toBe("rgb(12, 34, 56)");
    expect(grid?.style.getPropertyValue("--sk-opacity-base")).toBe("0.11");
    expect(grid?.style.getPropertyValue("--sk-opacity-mid")).toBe("0.44");
    expect(grid?.style.getPropertyValue("--sk-opacity-peak")).toBe("0.88");
    expect(grid?.style.transform).toContain("scale");

    const dots = Array.from(container.querySelectorAll<HTMLElement>(".sk-dot"));
    expect(dots).toHaveLength(19);
    expect(dots.every((dot) => dot.classList.contains("custom-dot"))).toBe(true);
    expect(dots.some((dot) => dot.classList.contains("sk-inactive"))).toBe(true);
  });
});
