import { defineConfig } from "tsup";

export default defineConfig({
  entry: { index: "loaders/index.ts" },
  format: ["esm", "cjs"],
  tsconfig: "tsconfig.pkg.json",
  dts: true,
  sourcemap: true,
  clean: true,
  outDir: "dist",
  external: ["react", "react-dom"],
  banner: { js: '"use client";' },
  esbuildOptions(options) {
    options.jsx = "automatic";
  }
});
