# Dot Matrix

55+ free, open-source dot-matrix loaders for React — built with TypeScript, Tailwind CSS, and shadcn. Install one, copy the code, and make it yours.

**[spinnerkit.vercel.app](https://spinnerkit.vercel.app/)**

## Features

- **55+ loaders** across square, circular, hex, triangle, and 3×3 grid variants
- **Install via the shadcn CLI** — code lands in your repo, not a node_modules black box
- **Typed props** for size, dot size, pattern, speed, and color presets
- **Reduced-motion aware** — respects `prefers-reduced-motion` out of the box
- **Zero required runtime dependency** — Framer Motion is optional per-loader

## Usage

Install a loader with the shadcn CLI:

```bash
npx shadcn@latest add @dotmatrix/dotm-square-3
```

Then use it like any other component:

```tsx
import { DotmSquare3 } from "@/components/ui/dotm-square-3";

export function Example() {
  return <DotmSquare3 size={36} dotSize={5} pattern="full" speed={1.8} />;
}
```

Browse the full catalog and copy-paste manual setup instructions at [spinnerkit.vercel.app](https://spinnerkit.vercel.app/).

## Development

Requires Node.js >= 20.9 and [pnpm](https://pnpm.io/).

```bash
pnpm install    # install dependencies
pnpm dev        # start the dev server at localhost:3000
pnpm build      # production build
pnpm test       # run the test suite
pnpm typecheck  # type-check the project
pnpm lint       # lint the project
```

Registry JSON files consumed by the shadcn CLI are generated from `loaders/` via:

```bash
pnpm registry:build
```

## Project structure

- `app/` — Next.js routes for the docs site (introduction, usage, manual setup, playground, showcase)
- `loaders/` — the loader components themselves, organized by shape family
- `components/` — site UI (gallery, drawers, code panels, etc.)
- `public/r/` — generated shadcn registry JSON served to the CLI
- `scripts/` — registry build and smoke-test scripts

## Contributing

Contributions are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md) for how to propose changes, add a new loader, and run the test suite locally. Please also review our [Code of Conduct](CODE_OF_CONDUCT.md).

## Security

Found a vulnerability? Please see [SECURITY.md](SECURITY.md) for how to report it responsibly.

## License

[MIT](LICENSE) © rakibulism
