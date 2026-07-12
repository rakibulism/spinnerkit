export interface LoaderRegistryEntry {
  slug: string;
  title: string;
  description: string;
  componentName: string;
  fileName: string;
  dependencies: string[];
  motionOptional: boolean;
}

export const loaderRegistry: LoaderRegistryEntry[] = [
  {
    slug: "sk-orbit-1",
    title: "Satellite Pair",
    description:
      "Two comet-tailed satellites physically orbit a static center point at different radii and opposite directions — the only loader whose dots translate instead of flickering in place.",
    componentName: "SkOrbit1",
    fileName: "sk-orbit-1.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-orbit-2",
    title: "Binary Star",
    description:
      "Two large dots orbit a dim center exactly 180° apart on a shared radius, like a binary star system.",
    componentName: "SkOrbit2",
    fileName: "sk-orbit-2.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-necklace-1",
    title: "Halo Chase",
    description:
      "Fourteen dots evenly spaced on a true circle (not a masked square grid) with a single bright head chasing around the perimeter and a fading tail.",
    componentName: "SkNecklace1",
    fileName: "sk-necklace-1.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-bar-1",
    title: "Pulse Line",
    description: "A single row of dots with a bright band that ping-pongs from end to end.",
    componentName: "SkBar1",
    fileName: "sk-bar-1.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-square-1",
    title: "Neon Drift",
    description: "Same ripple family as the icon, with a wave that sweeps from the top-right toward the bottom-left.",
    componentName: "SkSquare1",
    fileName: "sk-square-1.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-square-2",
    title: "Pulse Ladder",
    description:
      "Clockwise snake route: starts bottom-left up column 1, jumps to column 3 down, then column 2 up, and continues the same cycle to the right.",
    componentName: "SkSquare2",
    fileName: "sk-square-2.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-square-3",
    title: "Core Spiral",
    description: "A 4-dot tail spirals clockwise from the outer border toward the center of the 5x5 grid.",
    componentName: "SkSquare3",
    fileName: "sk-square-3.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-square-4",
    title: "Twin Orbit",
    description:
      "Outer ring snake moves clockwise, middle ring snake moves anticlockwise, and the center dot stays inactive.",
    componentName: "SkSquare4",
    fileName: "sk-square-4.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-square-5",
    title: "Prism Sweep",
    description: "Snake-style trail that traverses the 5x5 grid on alternating diagonals.",
    componentName: "SkSquare5",
    fileName: "sk-square-5.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-square-6",
    title: "Flux Columns",
    description: "Five simultaneous snakes: columns 1/3/5 move up while columns 2/4 move down.",
    componentName: "SkSquare6",
    fileName: "sk-square-6.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-square-7",
    title: "Block Drop",
    description: "Tetromino-like frames drop and stack in a 5x5 grid, then flash a row-clear beat.",
    componentName: "SkSquare7",
    fileName: "sk-square-7.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-square-8",
    title: "Strobe Stack",
    description:
      "Each column stacks upward on a stagger (Tetris-style), the full grid blinks twice, then columns drain downward with the same stagger.",
    componentName: "SkSquare8",
    fileName: "sk-square-8.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-square-9",
    title: "Glyph Pulse",
    description:
      "Two synced 2×3 cells (Unicode dot order) step through clear motifs: rails, full grid, three rows, checker, horseshoes, and alternating columns.",
    componentName: "SkSquare9",
    fileName: "sk-square-9.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-square-10",
    title: "CRT Glide",
    description:
      "A CRT-style horizontal scanline moves down the grid; swept rows leave a soft phosphor trail with a slight column-wise warp.",
    componentName: "SkSquare10",
    fileName: "sk-square-10.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-square-11",
    title: "Echo Ring",
    description: "Concentric diamond ripple with a soft secondary echo pulse per ring.",
    componentName: "SkSquare11",
    fileName: "sk-square-11.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-square-12",
    title: "Origin Wave",
    description: "Ripple starts at cell (2,2) and expands outward in concentric rings.",
    componentName: "SkSquare12",
    fileName: "sk-square-12.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-square-13",
    title: "Core Rotor",
    description: "Single fan blade rotating around a center hub for a clean, readable loop.",
    componentName: "SkSquare13",
    fileName: "sk-square-13.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-square-14",
    title: "Prism Bloom",
    description: "A symmetric kaleidoscope bloom cycling through clean radial motifs.",
    componentName: "SkSquare14",
    fileName: "sk-square-14.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-square-15",
    title: "Helix Glow",
    description: "Two mirrored strands with periodic bridges pulse like a compact DNA helix.",
    componentName: "SkSquare15",
    fileName: "sk-square-15.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-square-16",
    title: "Helix Core",
    description: "A narrower helix variant that stays in the center band while preserving strand/rung rhythm.",
    componentName: "SkSquare16",
    fileName: "sk-square-16.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-square-17",
    title: "Half Helix",
    description: "Single-strand helix variant that shows one side of the DNA wave.",
    componentName: "SkSquare17",
    fileName: "sk-square-17.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-square-18",
    title: "Sound Bars",
    description: "Equalizer-style vertical bars that pulse like live music levels.",
    componentName: "SkSquare18",
    fileName: "sk-square-18.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-square-19",
    title: "Infinity Run",
    description: "Dual counter-rotating heads trace a figure-eight with a soft crossover pulse at center.",
    componentName: "SkSquare19",
    fileName: "sk-square-19.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-square-20",
    title: "Mobius Run",
    description:
      "A bright head and tail run around the outer ring; a dimmer second train stays half a lap behind, with inner corner flashes for the twist.",
    componentName: "SkSquare20",
    fileName: "sk-square-20.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-circular-1",
    title: "Halo Drift",
    description:
      "A circular-masked half-helix that travels diagonally from top-left to bottom-right with a bright strand and soft adjacent trail.",
    componentName: "SkCircular1",
    fileName: "sk-circular-1.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-circular-2",
    title: "Tri Orbit",
    description:
      "Three luminous heads orbit the circular ring at equal offsets, creating a triad chase that never overlaps into the old snake rhythm.",
    componentName: "SkCircular2",
    fileName: "sk-circular-2.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-circular-3",
    title: "Plasma Veil",
    description:
      "A plasma-like diagonal sweep and pulsing core weave through the circular mask for a distinctly different motion signature.",
    componentName: "SkCircular3",
    fileName: "sk-circular-3.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-circular-4",
    title: "Radar Arc",
    description:
      "A rotating radar arm scans the circular grid with a bright beam front, soft wake, and faint perimeter ring echo.",
    componentName: "SkCircular4",
    fileName: "sk-circular-4.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-circular-5",
    title: "Nova Wheel",
    description:
      "Four rotating pinwheel blades spin through the circular grid with a glowing center and soft trailing halo.",
    componentName: "SkCircular5",
    fileName: "sk-circular-5.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-circular-6",
    title: "Phase Orb",
    description:
      "An off-center orbiting energy point traces a phase-shifted loop, creating a drifting orbital glow inside the circular grid.",
    componentName: "SkCircular6",
    fileName: "sk-circular-6.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-circular-7",
    title: "Gate Shift",
    description:
      "A scanning gate flips between vertical and horizontal sweeps, producing a crisp alternating shutter rhythm in the circular grid.",
    componentName: "SkCircular7",
    fileName: "sk-circular-7.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-circular-8",
    title: "Heart Pulse",
    description:
      "Pulse bursts from the center with a dual-beat cadence, sending soft concentric pressure waves across the circular grid.",
    componentName: "SkCircular8",
    fileName: "sk-circular-8.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-circular-9",
    title: "Star Compass",
    description:
      "A cardinal beacon pattern: N/E/S/W sectors pulse in sequence with a dim opposite echo, creating a clear directional rhythm in the circular mask.",
    componentName: "SkCircular9",
    fileName: "sk-circular-9.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-circular-10",
    title: "Binary Bloom",
    description:
      "Binary-style opacity tiers pulse in modular steps so only a few cells peak at once while others stay low, producing a crisp coded bloom.",
    componentName: "SkCircular10",
    fileName: "sk-circular-10.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-circular-11",
    title: "Lunar Breathe",
    description:
      "A rotating crescent moon silhouette: bright lunar body, soft rim, and faint directional halo moving around the circular mask.",
    componentName: "SkCircular11",
    fileName: "sk-circular-11.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-circular-12",
    title: "Arc Beacon",
    description:
      "A stepped 8-direction beacon beam sweeps around the circle with a dim opposite echo and diagonal spoke accents.",
    componentName: "SkCircular12",
    fileName: "sk-circular-12.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-circular-13",
    title: "Twin Helix",
    description:
      "A circular-masked twin-helix: mirrored side strands weave inward and outward with intermittent interior bridge pulses.",
    componentName: "SkCircular13",
    fileName: "sk-circular-13.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-circular-14",
    title: "Rung Shift",
    description:
      "A shifting DNA ladder where a bright horizontal rung steps row-by-row while side anchors sway and leave soft ghost echoes.",
    componentName: "SkCircular14",
    fileName: "sk-circular-14.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-circular-15",
    title: "Glyph Cluster",
    description:
      "Braille-inspired grouped dot motifs cycle through rails, bridges, and cross forms inside the circular mask with crisp tiered opacity.",
    componentName: "SkCircular15",
    fileName: "sk-circular-15.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-circular-16",
    title: "Rail Scan",
    description:
      "A braille rail scanline sweeps row-by-row between left and right cells, with near-column accents and soft trail falloff.",
    componentName: "SkCircular16",
    fileName: "sk-circular-16.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-circular-17",
    title: "Checker Shift",
    description:
      "Braille-biased checker phases alternate in stepped shifts, keeping rails pronounced while the center cross supports readability.",
    componentName: "SkCircular17",
    fileName: "sk-circular-17.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-circular-18",
    title: "Pulse Pair",
    description:
      "Mirrored braille dot pairs pulse from top and bottom toward the center, with a connective center-column accent.",
    componentName: "SkCircular18",
    fileName: "sk-circular-18.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-circular-19",
    title: "Orbit Cell",
    description:
      "A bright braille cell head orbits the inner ring with a dim tail while rail columns remain softly active.",
    componentName: "SkCircular19",
    fileName: "sk-circular-19.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-circular-20",
    title: "Glyph Cycle",
    description:
      "Distinct braille-like glyphs cycle in sequence with previous-frame ghosting for a crisp readable symbol transition.",
    componentName: "SkCircular20",
    fileName: "sk-circular-20.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-triangle-1",
    title: "Core Spokes",
    description:
      "A triangle-masked grid where three spoke lines originate at the center and travel outward to each triangle edge.",
    componentName: "SkTriangle1",
    fileName: "sk-triangle-1.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-triangle-2",
    title: "Altitude Wave",
    description:
      "A soft altitude wave travels between apex and base while the center column remains gently present for shape readability.",
    componentName: "SkTriangle2",
    fileName: "sk-triangle-2.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-triangle-3",
    title: "Corner Bounce",
    description:
      "A single head bounces between triangle corners along the perimeter path with a short fading tail.",
    componentName: "SkTriangle3",
    fileName: "sk-triangle-3.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-triangle-4",
    title: "Vertex Chase",
    description:
      "Three staggered heads chase around the triangle perimeter, leaving short fading tails while all dots stay fixed in place.",
    componentName: "SkTriangle4",
    fileName: "sk-triangle-4.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-triangle-5",
    title: "Row Sweep",
    description:
      "A reflected scanline sweeps from apex to base and back, animating only opacity bands across triangle rows.",
    componentName: "SkTriangle5",
    fileName: "sk-triangle-5.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-triangle-6",
    title: "Braille Beat",
    description:
      "Triangle-masked braille dots fill down the left rail, then the right, then blink full and empty.",
    componentName: "SkTriangle6",
    fileName: "sk-triangle-6.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-triangle-7",
    title: "Oblique Weave",
    description:
      "Diagonal harmonics keyed on row + col: bright bands glide along oblique lines through the triangle with a subtle second harmonic for texture.",
    componentName: "SkTriangle7",
    fileName: "sk-triangle-7.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-triangle-8",
    title: "Wing Metronome",
    description:
      "The lower triangle splits into left and right wings that trade emphasis on a pendulum beat; apex and center pulse brightest when both sides meet in the middle.",
    componentName: "SkTriangle8",
    fileName: "sk-triangle-8.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-triangle-9",
    title: "Corona Tier",
    description:
      "Eight-connected distance rings from the heart cell: a bright corona sweeps outward through discrete tiers then back, so depth reads as concentric energy shells.",
    componentName: "SkTriangle9",
    fileName: "sk-triangle-9.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-triangle-10",
    title: "Column Rake",
    description:
      "A stepped head and tail snake the mask in strict column order (bottom to top per column, columns left to right), unlike perimeter chases or diagonal waves.",
    componentName: "SkTriangle10",
    fileName: "sk-triangle-10.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-triangle-11",
    title: "Shelf Descent",
    description:
      "Cosine bands keyed on Manhattan distance from the apex (not the center): energy reads as horizontal tiers dropping through the triangle.",
    componentName: "SkTriangle11",
    fileName: "sk-triangle-11.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-triangle-12",
    title: "Skew Drift",
    description:
      "Traveling harmonics on `row - col` so bright ridges move along NE–SW obliques, orthogonal in feel to diagonal loaders that use `row + col`.",
    componentName: "SkTriangle12",
    fileName: "sk-triangle-12.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-triangle-13",
    title: "Serpent Zip",
    description:
      "A stepped snake follows row-wise serpentine order (base left→right, then alternating row directions) with a long tail — zigzag motion, not a column path.",
    componentName: "SkTriangle13",
    fileName: "sk-triangle-13.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-triangle-14",
    title: "Pillar Sweep",
    description:
      "A smooth vertical beam sweeps grid columns 0→6; only triangle-masked dots respond so the silhouette lights one vertical slice at a time.",
    componentName: "SkTriangle14",
    fileName: "sk-triangle-14.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-triangle-15",
    title: "Tripod Handoff",
    description:
      "Brightness hands off smoothly among the three silhouette vertices (apex, left base, right base) with Manhattan falloff — a corner-to-corner orbit, not a mod-3 lattice.",
    componentName: "SkTriangle15",
    fileName: "sk-triangle-15.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-triangle-16",
    title: "Updraft",
    description:
      "A V-shaped thermal ridge moves through row-and-column space: brightness peaks along an inverted V so the front climbs the two lower flanks toward the apex, not a flat horizontal row scan like Row Sweep.",
    componentName: "SkTriangle16",
    fileName: "sk-triangle-16.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-triangle-17",
    title: "Infinity Trace",
    description:
      "A stepped head and tail follow a single 10-cell path: left base up to the apex, down the right rim, then through (4,4) → center → (4,2) for a crossing loop.",
    componentName: "SkTriangle17",
    fileName: "sk-triangle-17.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-triangle-18",
    title: "Hollow Shell",
    description:
      "The heart cell stays locked dim while every other triangle dot breathes together in phase — a hollow, ring-like pulse.",
    componentName: "SkTriangle18",
    fileName: "sk-triangle-18.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-triangle-19",
    title: "Pivot Ray",
    description:
      "A Gaussian wedge of brightness rotates around the heart cell using each dot’s polar angle — a clear pivoting searchlight, not a cosine-product moiré field.",
    componentName: "SkTriangle19",
    fileName: "sk-triangle-19.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-triangle-20",
    title: "Twin Perimeter",
    description:
      "Two stepped heads chase the outer perimeter path half a lap apart, each with its own tail; the heart cell stays quietly dim off the loop.",
    componentName: "SkTriangle20",
    fileName: "sk-triangle-20.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-hex-1",
    title: "Hex Orbit",
    description:
      "A 3-4-5-4-3 hexagonal dot field with two soft perimeter heads chasing around the shell while the center stays quietly lit.",
    componentName: "SkHex1",
    fileName: "sk-hex-1.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-hex-2",
    title: "Prism Bloom",
    description:
      "Three rotating spokes sweep through the hex field with a soft outer shell pulse and a breathing center point.",
    componentName: "SkHex2",
    fileName: "sk-hex-2.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-hex-3",
    title: "Honey Gate",
    description:
      "Two diagonal bands slide through the honeycomb from opposite sides, meeting in a bright center flash before opening again.",
    componentName: "SkHex3",
    fileName: "sk-hex-3.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-hex-4",
    title: "Vertex Relay",
    description:
      "A bright signal hands off around the hex vertices while inner echo dots answer each corner and the center keeps a quick pulse.",
    componentName: "SkHex4",
    fileName: "sk-hex-4.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-hex-5",
    title: "Spiral Lattice",
    description:
      "Counter-rotating spiral waves cross through the hex lattice, creating a fast core pulse and softer outer wake.",
    componentName: "SkHex5",
    fileName: "sk-hex-5.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-hex-6",
    title: "Chevron March",
    description:
      "Smooth chevron bands flow through the hex field in a wrapped loop, keeping an obvious arrow pattern without a reset snap.",
    componentName: "SkHex6",
    fileName: "sk-hex-6.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-hex-7",
    title: "Hourglass Flip",
    description:
      "Top and bottom bars squeeze into a bright center hourglass, then flip into side rails and a diamond.",
    componentName: "SkHex7",
    fileName: "sk-hex-7.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-hex-8",
    title: "Glyph Flip",
    description:
      "Crisp symbolic masks flip between stars, chevrons, and rails for a snappy pixel-glyph loader.",
    componentName: "SkHex8",
    fileName: "sk-hex-8.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-hex-9",
    title: "Petal Shimmer",
    description:
      "A four-petal highlight rotates through the hex with a soft shell sheen and steady center glow.",
    componentName: "SkHex9",
    fileName: "sk-hex-9.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-hex-10",
    title: "Liquid Vortex",
    description:
      "Refined swirl bands and a slower lens highlight create a smoother liquid shimmer through the hex lattice.",
    componentName: "SkHex10",
    fileName: "sk-hex-10.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-3x3-1",
    title: "Square Spiral",
    description:
      "A compact 3×3 grid with a four-dot tail spiraling clockwise from the outer border toward the center.",
    componentName: "Sk3x3_1",
    fileName: "sk-3x3-1.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-3x3-2",
    title: "Drift TR",
    description:
      "Diagonal bands pulse in sequence across the 3×3 grid from the top-right corner toward the bottom-left.",
    componentName: "Sk3x3_2",
    fileName: "sk-3x3-2.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-3x3-3",
    title: "Drift TL",
    description:
      "Diagonal bands pulse in sequence across the 3×3 grid from the top-left corner toward the bottom-right.",
    componentName: "Sk3x3_3",
    fileName: "sk-3x3-3.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-3x3-4",
    title: "Drift BR",
    description:
      "Diagonal bands pulse in sequence across the 3×3 grid from the bottom-right corner toward the top-left.",
    componentName: "Sk3x3_4",
    fileName: "sk-3x3-4.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-3x3-5",
    title: "Drift BL",
    description:
      "Diagonal bands pulse in sequence across the 3×3 grid from the bottom-left corner toward the top-right.",
    componentName: "Sk3x3_5",
    fileName: "sk-3x3-5.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-3x3-6",
    title: "Core Echo",
    description:
      "Manhattan rings ripple outward from the center cell, expanding through the 3×3 grid in even steps.",
    componentName: "Sk3x3_6",
    fileName: "sk-3x3-6.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-3x3-7",
    title: "Column Flux",
    description:
      "Vertical bands pulse in sequence from the left column through the right, lighting all three rows in each column together.",
    componentName: "Sk3x3_7",
    fileName: "sk-3x3-7.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-3x3-8",
    title: "Row Sweep",
    description:
      "Horizontal bands pulse in sequence from the top row down through the bottom of the 3×3 grid.",
    componentName: "Sk3x3_8",
    fileName: "sk-3x3-8.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-3x3-9",
    title: "Serpent",
    description:
      "A narrow pulse travels the full serpentine path across all nine cells, row by row.",
    componentName: "Sk3x3_9",
    fileName: "sk-3x3-9.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-3x3-10",
    title: "Frame Chase",
    description:
      "A highlight runs clockwise around the outer frame while the center cell holds a steady pulse.",
    componentName: "Sk3x3_10",
    fileName: "sk-3x3-10.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-3x3-11",
    title: "Glyph Pulse",
    description:
      "Bold symbol motifs flash in sequence — corners, cross, full grid, center, ring, X, and side rails — like a tiny pixel display.",
    componentName: "Sk3x3_11",
    fileName: "sk-3x3-11.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-3x3-12",
    title: "Drop Ripple",
    description:
      "Concentric ripples expand from the center of the 3×3 grid, like a stone dropped in still water.",
    componentName: "Sk3x3_12",
    fileName: "sk-3x3-12.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-3x3-13",
    title: "Right Surge",
    description:
      "A vertical wave pulse sweeps from the right column toward the left, illuminating every row in each band together.",
    componentName: "Sk3x3_13",
    fileName: "sk-3x3-13.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-3x3-14",
    title: "Comet Trail",
    description:
      "A bright comet with a two-dot tail races clockwise around the outer frame while the center cell softly breathes.",
    componentName: "Sk3x3_14",
    fileName: "sk-3x3-14.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-3x3-15",
    title: "Echo Rings",
    description:
      "Soft square ripples echo outward from the center through Manhattan rings, with a gentle alternating shimmer.",
    componentName: "Sk3x3_15",
    fileName: "sk-3x3-15.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-3x3-16",
    title: "Smiley Spin",
    description: "A pixel smiley face rotates continuously in the 3×3 grid.",
    componentName: "Sk3x3_16",
    fileName: "sk-3x3-16.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-3x3-18",
    title: "Check Spin",
    description: "A pixel checkmark rotates continuously in the 3×3 grid.",
    componentName: "Sk3x3_18",
    fileName: "sk-3x3-18.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-3x3-19",
    title: "Arrow Spin",
    description: "A pixel right arrow rotates continuously in the 3×3 grid.",
    componentName: "Sk3x3_19",
    fileName: "sk-3x3-19.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-3x3-20",
    title: "Corner Spin",
    description: "An L-shaped pixel corner rotates continuously in the 3×3 grid.",
    componentName: "Sk3x3_20",
    fileName: "sk-3x3-20.tsx",
    dependencies: [],
    motionOptional: false
  },
  {
    slug: "sk-3x3-21",
    title: "Play Spin",
    description: "A pixel play triangle rotates continuously in the 3×3 grid.",
    componentName: "Sk3x3_21",
    fileName: "sk-3x3-21.tsx",
    dependencies: [],
    motionOptional: false
  }
];

export function getLoaderBySlug(slug: string): LoaderRegistryEntry | undefined {
  return loaderRegistry.find((entry) => entry.slug === slug);
}
