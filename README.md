# spinnerkit

A motion system for spinning UI, not a single loader. One `<Spin />` component, seven configurable spinning variants, no unrelated motion.

## Usage

```tsx
import { Spin } from "./spin";

<Spin variant="orbit" size={48} speed={1.6} direction="clockwise" easing="ease-in-out" color="auto" interactive />;
```

## Props

| Prop          | Type                                                        | Default        |
| ------------- | ----------------------------------------------------------- | -------------- |
| `variant`     | `"grid" \| "orbit" \| "ring" \| "spiral" \| "pulse" \| "scatter" \| "matrix"` | `"ring"`  |
| `size`        | `number` (px)                                                | `48`            |
| `speed`       | `number` (seconds per revolution)                            | `1.6`           |
| `direction`   | `"clockwise" \| "counter"`                                   | `"clockwise"`   |
| `easing`      | `"linear" \| "ease-in-out"`                                   | `"ease-in-out"` |
| `delay`       | `number` (seconds)                                           | `0`             |
| `gap`         | `number` (px, grid variant)                                   | `4`             |
| `color`       | `"auto" \| string`                                            | `"auto"`        |
| `interactive` | `boolean`                                                    | `false`         |

When `interactive` is set: hover reverses direction, click ramps up speed, and the animation starts slow on load before normalizing.

## Variants

Grid, Orbit, Ring, Spiral, Pulse, Scatter, Matrix (a diamond masked out of a 5x5 dot grid, lit by a diagonal brightness sweep) — see the demo page (`npm run dev`) for a live grid preview with copy-paste snippets for each.

## Development

```bash
npm install
npm run dev     # demo page at localhost:5173
npm run build   # production build
```
