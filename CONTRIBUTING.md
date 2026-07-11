# Contributing to Spinnerkit

Thanks for your interest in contributing! This guide covers how to set up the
project, add a new loader, and submit changes.

## Getting started

Requires Node.js >= 20.9 and [pnpm](https://pnpm.io/).

```bash
git clone https://github.com/rakibulism/spinnerkit.git
cd spinnerkit
pnpm install
pnpm dev
```

The docs site runs at `http://localhost:3000`.

Before opening a PR, make sure these all pass:

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

## Project structure

- `loaders/base/` — shared base components (`spinnerkit-base`, `spinnerkit-3-base`)
- `loaders/core/` — shared math, patterns, grid paths, and animation factories
- `loaders/hooks/` — shared hooks (cycle phase, reduced motion, stepped cycle)
- `loaders/loaders/` — individual loader components, one file per loader
- `loaders/manual/` — self-contained manual-setup source shown in the docs
- `lib/registry-config.ts` — the source of truth mapping each loader slug to its metadata
- `scripts/build-registry.ts` — generates `public/r/*.json` from `loaders/` + `registry-config.ts`
- `app/` — the Next.js docs site (introduction, usage, manual setup, playground, showcase)

## Adding a new loader

1. Create the component in `loaders/loaders/`, following the pattern of an
   existing loader in the same family (square, circular, hex, triangle, or
   3×3 grid). Reuse `loaders/base/` and `loaders/core/` helpers rather than
   duplicating animation math.
2. Export it from `loaders/index.ts`.
3. Add an entry to `loaderRegistry` in `lib/registry-config.ts` with a slug,
   title, description, component name, and file name.
4. Regenerate the registry JSON:
   ```bash
   pnpm registry:build
   ```
5. Add a test under `loaders/__tests__/` if the loader introduces new
   pattern/path logic (see existing tests for the pattern).
6. Run `pnpm test`, `pnpm typecheck`, and `pnpm lint` before opening a PR.

New loaders should:

- Respect `prefers-reduced-motion` via `usePrefersReducedMotion`
- Accept the shared `SpinnerkitCommonProps` where applicable
- Avoid adding new runtime dependencies unless discussed first in an issue

## Commit and PR guidelines

- Keep PRs focused — one loader, one fix, or one docs change per PR
- Write a clear PR description: what changed and why
- Link any related issue
- Ensure CI (typecheck, lint, test, build) passes before requesting review

## Reporting bugs

Open a [GitHub issue](https://github.com/rakibulism/spinnerkit/issues) with:

- A clear description of the problem
- Steps to reproduce (a minimal code sample helps)
- Expected vs. actual behavior
- Browser/Node version if relevant

## Code of Conduct

This project follows a [Code of Conduct](CODE_OF_CONDUCT.md). By
participating, you're expected to uphold it.

## License

By contributing, you agree that your contributions will be licensed under
the [MIT License](LICENSE).
