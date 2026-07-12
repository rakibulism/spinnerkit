import { readFile } from "node:fs/promises";
import path from "node:path";

const loadersRoot = path.join(process.cwd(), "loaders");
const manualRoot = path.join(loadersRoot, "manual");

export interface ManualSetupSources {
  coreFilePath: string;
  coreSource: string;
  hooksFilePath: string;
  hooksSource: string;
  cssFilePath: string;
  cssSource: string;
}

const importRewrites: ReadonlyArray<{ from: string; to: string }> = [
  { from: "../base/spinnerkit-base", to: "./spinnerkit-core" },
  { from: "../base/spinnerkit-3-base", to: "./spinnerkit-core" },
  { from: "../core/circle-mask", to: "./spinnerkit-core" },
  { from: "../core/cx", to: "./spinnerkit-core" },
  { from: "../core/glyph-spin-3-factory", to: "./spinnerkit-core" },
  { from: "../core/sk-3x3-component-factory", to: "./spinnerkit-core" },
  { from: "../core/diagonal-wave-3-factory", to: "./spinnerkit-core" },
  { from: "../core/grid-paths", to: "./spinnerkit-core" },
  { from: "../core/grid-paths-3", to: "./spinnerkit-core" },
  { from: "../core/hydration-inline-style", to: "./spinnerkit-core" },
  { from: "../core/opacity-triplet", to: "./spinnerkit-core" },
  { from: "../core/sk-dot-bloom", to: "./spinnerkit-core" },
  { from: "../core/color-presets", to: "./spinnerkit-core" },
  { from: "../core/spin-variant", to: "./spinnerkit-core" },
  { from: "../core/hex-spin", to: "./spinnerkit-core" },
  { from: "../core/triangle-spin", to: "./spinnerkit-core" },
  { from: "../core/path-wave-factory", to: "./spinnerkit-core" },
  { from: "../core/patterns", to: "./spinnerkit-core" },
  { from: "../core/patterns-3", to: "./spinnerkit-core" },
  { from: "../types", to: "./spinnerkit-core" },
  { from: "../hooks/use-cycle-phase", to: "./spinnerkit-hooks" },
  { from: "../hooks/use-stepped-cycle", to: "./spinnerkit-hooks" },
  { from: "../hooks/use-prefers-reduced-motion", to: "./spinnerkit-hooks" },
  { from: "../core/phases", to: "./spinnerkit-hooks" }
];

export async function getLoaderSource(fileName: string): Promise<string> {
  const source = await readFile(path.join(loadersRoot, "loaders", fileName), "utf-8");
  return importRewrites.reduce((current, { from, to }) => {
    return current.replaceAll(`"${from}"`, `"${to}"`);
  }, source);
}

export async function getManualSetupSources(): Promise<ManualSetupSources> {
  const [coreSource, hooksSource, cssSource] = await Promise.all([
    readFile(path.join(manualRoot, "spinnerkit-core.tsx"), "utf-8"),
    readFile(path.join(manualRoot, "spinnerkit-hooks.ts"), "utf-8"),
    readFile(path.join(loadersRoot, "styles.css"), "utf-8")
  ]);

  return {
    coreFilePath: "components/ui/spinnerkit-core.tsx",
    coreSource,
    hooksFilePath: "components/ui/spinnerkit-hooks.ts",
    hooksSource,
    cssFilePath: "components/spinnerkit-loader.css",
    cssSource
  };
}

export async function getSharedCssSource(): Promise<string> {
  return readFile(path.join(loadersRoot, "styles.css"), "utf-8");
}
