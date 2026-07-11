import { copyFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const distDir = path.join(root, "dist");

const pkg = {
  name: "spinnerkit",
  version: "2.0.0",
  description: "55+ dependency-free dot-grid loaders for React, built with TypeScript.",
  license: "MIT",
  author: "rakibulism",
  type: "module",
  sideEffects: ["*.css"],
  main: "./index.cjs",
  module: "./index.js",
  types: "./index.d.ts",
  exports: {
    ".": {
      types: "./index.d.ts",
      import: "./index.js",
      require: "./index.cjs"
    },
    "./styles.css": "./styles.css"
  },
  files: ["index.js", "index.cjs", "index.d.ts", "index.js.map", "index.cjs.map", "styles.css", "README.md", "LICENSE"],
  peerDependencies: {
    react: ">=18.0.0",
    "react-dom": ">=18.0.0"
  },
  repository: {
    type: "git",
    url: "https://github.com/rakibulism/spinnerkit.git"
  },
  homepage: "https://spinnerkit.vercel.app",
  bugs: {
    url: "https://github.com/rakibulism/spinnerkit/issues"
  },
  keywords: [
    "react",
    "loader",
    "spinner",
    "loading",
    "spinnerkit",
    "animation",
    "typescript",
    "component",
    "ui"
  ],
  publishConfig: {
    access: "public",
    registry: "https://registry.npmjs.org/"
  }
};

writeFileSync(path.join(distDir, "package.json"), JSON.stringify(pkg, null, 2) + "\n");

const readme = `# spinnerkit

55+ dependency-free spinnerkit loaders for React. Zero required runtime
dependencies beyond \`react\` and \`react-dom\` — no framer-motion, no CSS-in-JS.

Full catalog, playground, and manual setup docs: **[spinnerkit.vercel.app](https://spinnerkit.vercel.app/)**

## Install

\`\`\`bash
npm install spinnerkit
\`\`\`

## Usage

Import the stylesheet once at your app root:

\`\`\`ts
import "spinnerkit/styles.css";
\`\`\`

Then use any loader:

\`\`\`tsx
import { SkSquare3 } from "spinnerkit";

export function Example() {
  return <SkSquare3 size={36} dotSize={5} pattern="full" speed={1.8} />;
}
\`\`\`

Prefer to own the code instead of installing a dependency? Every loader is
also available via the [shadcn-protocol registry](https://spinnerkit.vercel.app/getting-started/usage):

\`\`\`bash
npx rakibulism-ui@latest add @spinnerkit/sk-square-3
\`\`\`

## License

MIT © rakibulism
`;

writeFileSync(path.join(distDir, "README.md"), readme);
copyFileSync(path.join(root, "LICENSE"), path.join(distDir, "LICENSE"));
copyFileSync(path.join(root, "loaders", "styles.css"), path.join(distDir, "styles.css"));

console.log("Prepared dist/ for npm publish (spinnerkit@" + pkg.version + ")");
