import { render, screen } from "@testing-library/react";

import { SpinnerkitIcon } from "../loaders/spinnerkit-icon";

describe("SpinnerkitIcon", () => {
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

  it("renders with role=status and aria label", () => {
    render(<SpinnerkitIcon ariaLabel="Spinnerkit loading" />);
    expect(screen.getByRole("status", { name: "Spinnerkit loading" })).toBeTruthy();
  });
});
