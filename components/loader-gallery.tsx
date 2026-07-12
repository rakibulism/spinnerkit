"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import {
  LoaderDetailsDrawer,
  type ExamplePreviewId
} from "@/components/loader-details-drawer";
import {
  LOADER_GALLERY_DEFAULT_DETAIL_DOT_BOOST,
  LOADER_GALLERY_DEFAULT_DETAIL_PREVIEW_SCALE,
  LOADER_GALLERY_DEFAULT_HERO_CONTENT
} from "@/components/loader-gallery-defaults";
import {
  LOADER_GALLERY_EXAMPLE_SNIPPET_PROPS,
  LOADER_GALLERY_EX_OPACITY_FOR_TRIANGLE
} from "@/components/loader-gallery-example-props";
import { LoaderGalleryGridCard } from "@/components/loader-gallery-grid-card";
import type {
  LoaderGalleryProps,
  LoaderPreviewOverrideMap
} from "@/components/loader-gallery.types";
import { LoaderGalleryHeroInstallCommand } from "@/components/loader-gallery-hero-install-command";
import { loaderComponentMap } from "@/lib/loader-component-map";
import { ReducedMotionOverrideProvider } from "@/loaders/hooks/use-prefers-reduced-motion";
import { SpinnerkitIcon, type SpinnerkitColorPreset, type SpinnerkitCommonProps } from "@/loaders";
import { LOADER_GALLERY_PREVIEW_PROPS } from "@/lib/loader-gallery-preview-props";

const HOMEPAGE_COLOR_PRESETS = [
  { id: "solid-theme", label: "Theme", fill: "var(--color-dot-on)", glow: "var(--color-dot-on)", swatch: "var(--color-dot-on)" },
  { id: "solid-mint", label: "Mint", fill: "#34d399", glow: "#34d399", swatch: "#34d399" },
  {
    id: "grad-sunset",
    label: "Sunset",
    fill: "linear-gradient(135deg, #ff5f6d 0%, #ffc371 52%, #ffe29a 100%)",
    glow: "#ff8b73",
    swatch: "linear-gradient(135deg, #ff5f6d 0%, #ffc371 52%, #ffe29a 100%)"
  },
  {
    id: "grad-ocean",
    label: "Ocean",
    fill: "linear-gradient(140deg, #00c6ff 0%, #0072ff 48%, #4facfe 100%)",
    glow: "#2f8fff",
    swatch: "linear-gradient(140deg, #00c6ff 0%, #0072ff 48%, #4facfe 100%)"
  },
  {
    id: "grad-neon",
    label: "Neon",
    fill: "linear-gradient(145deg, #b4ff39 0%, #39ffb6 46%, #00d4ff 100%)",
    glow: "#59ffc8",
    swatch: "linear-gradient(145deg, #b4ff39 0%, #39ffb6 46%, #00d4ff 100%)"
  },
  {
    id: "grad-aurora",
    label: "Aurora",
    fill: "linear-gradient(145deg, #ff3cac 0%, #784ba0 45%, #2b86c5 100%)",
    glow: "#9c64bf",
    swatch: "linear-gradient(145deg, #ff3cac 0%, #784ba0 45%, #2b86c5 100%)"
  },
  {
    id: "grad-fire",
    label: "Fire",
    fill: "linear-gradient(145deg, #ff512f 0%, #dd2476 45%, #ffb347 100%)",
    glow: "#f96a5f",
    swatch: "linear-gradient(145deg, #ff512f 0%, #dd2476 45%, #ffb347 100%)"
  },
  {
    id: "grad-prism",
    label: "Prism",
    fill: "linear-gradient(145deg, #12c2e9 0%, #c471ed 45%, #f64f59 100%)",
    glow: "#9e7de8",
    swatch: "linear-gradient(145deg, #12c2e9 0%, #c471ed 45%, #f64f59 100%)"
  }
] as const;

function resolvePreviewProps(slug: string, overrides?: LoaderPreviewOverrideMap): SpinnerkitCommonProps {
  const base =
    LOADER_GALLERY_PREVIEW_PROPS[slug] ?? LOADER_GALLERY_PREVIEW_PROPS["sk-square-1"];
  const override = overrides?.[slug];
  return override ? { ...base, ...override } : base;
}

type MotionVariant = "dots" | "spin";

const MOTION_VARIANTS: ReadonlyArray<{ id: MotionVariant; label: string }> = [
  { id: "dots", label: "Dots" },
  { id: "spin", label: "Spin" }
];

/** Spin variant only applies to the original dot-grid families (Neon Drift onward) — not the
 * orbit/necklace/bar loaders, whose dots already move on their own. */
function supportsSpinVariant(slug: string): boolean {
  return !(
    slug.startsWith("sk-orbit-") ||
    slug.startsWith("sk-necklace-") ||
    slug.startsWith("sk-bar-")
  );
}

export function LoaderGallery({
  items,
  heroContent,
  cardAnimationEnabled = true, detailPreviewScale = LOADER_GALLERY_DEFAULT_DETAIL_PREVIEW_SCALE,
  detailPreviewDotBoost = LOADER_GALLERY_DEFAULT_DETAIL_DOT_BOOST,
  previewPropsOverrides,
  className
}: LoaderGalleryProps) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [activeExampleId, setActiveExampleId] = useState<ExamplePreviewId | null>(null);
  const [activeColorPresetId, setActiveColorPresetId] = useState<string>(HOMEPAGE_COLOR_PRESETS[0].id);
  const [hoveredColorPresetId, setHoveredColorPresetId] = useState<string | null>(null);
  const [motionVariant, setMotionVariant] = useState<MotionVariant>("dots");
  const reduceMotion = useReducedMotion();
  const handleSelectSlug = useCallback((slug: string) => {
    setSelectedSlug(slug);
  }, []);
  const resolvedHero = {
    eyebrow: heroContent?.eyebrow ?? LOADER_GALLERY_DEFAULT_HERO_CONTENT.eyebrow,
    title: heroContent?.title ?? LOADER_GALLERY_DEFAULT_HERO_CONTENT.title,
    description: heroContent?.description ?? LOADER_GALLERY_DEFAULT_HERO_CONTENT.description,
    installCommand: heroContent?.installCommand ?? LOADER_GALLERY_DEFAULT_HERO_CONTENT.installCommand
  };

  const selected = useMemo(
    () => items.find((item) => item.slug === selectedSlug) ?? null,
    [items, selectedSlug]
  );
  const activeColorPreset =
    HOMEPAGE_COLOR_PRESETS.find((preset) => preset.id === activeColorPresetId) ?? HOMEPAGE_COLOR_PRESETS[0];

  const toggleExamplePreview = useCallback((id: ExamplePreviewId) => {
    setActiveExampleId((p) => (p === id ? null : id));
  }, []);

  useEffect(() => {
    setActiveExampleId(null);
  }, [selected?.slug]);

  const selectedPreview = useMemo(() => {
    if (!selected) {
      return (
        <ReducedMotionOverrideProvider reducedMotion={false}>
          <SpinnerkitIcon />
        </ReducedMotionOverrideProvider>
      );
    }

    const SelectedComponent = loaderComponentMap[selected.slug] ?? SpinnerkitIcon;
    const base: SpinnerkitCommonProps = {
      ...resolvePreviewProps(selected.slug, previewPropsOverrides),
      colorPreset: activeColorPreset.id as SpinnerkitColorPreset,
      ...(motionVariant === "spin" && supportsSpinVariant(selected.slug)
        ? { className: "sk-spin-variant" }
        : {})
    };
    const detailSize = base.size ?? 30;
    const detailDotSize = base.dotSize ?? 4;
    const largeSize = Math.round(detailSize * detailPreviewScale);
    const largeDotSize = detailDotSize + detailPreviewDotBoost;
    const previewKey = `${selected.slug}-${activeExampleId ?? "default"}`;
    const isSquareGrid = selected.slug.startsWith("sk-square-");
    const is3x3Grid = selected.slug.startsWith("sk-3x3-");
    const isTriangleGrid = selected.slug.startsWith("sk-triangle-");

    if (activeExampleId) {
      // SpinnerkitBase `cellPadding` / `boxSize` only apply to square & circular; triangle
      // uses a 7×7 hand-built grid, so the layout example is not shown in the UI.
      if (activeExampleId === "ex-layout" && isTriangleGrid) {
        return (
          <ReducedMotionOverrideProvider reducedMotion={false}>
            <SelectedComponent
              key={previewKey}
              {...base}
              size={largeSize}
              dotSize={largeDotSize}
            />
          </ReducedMotionOverrideProvider>
        );
      }
      const snippet: Partial<SpinnerkitCommonProps> =
        isTriangleGrid && activeExampleId === "ex-opacity"
          ? LOADER_GALLERY_EX_OPACITY_FOR_TRIANGLE
          : LOADER_GALLERY_EXAMPLE_SNIPPET_PROPS[activeExampleId];
      const merged: SpinnerkitCommonProps = { ...base, ...snippet };
      // Same on-screen scale as the default (large) detail preview, not the snippet’s size/dotSize
      merged.size = largeSize;
      merged.dotSize = largeDotSize;
      // Snippet is about fixed box/slot; left preview should match the default (no `boxSize` frame)
      delete merged.boxSize;
      delete merged.minSize;
      merged.speed = base.speed;
      merged.animated = base.animated;
      // `pattern` only applies to 5×5 square loaders; circular & triangle use fixed silhouttes.
      if (activeExampleId === "ex-look" && (isSquareGrid || is3x3Grid)) {
        merged.pattern = "cross";
      } else {
        merged.pattern = base.pattern;
      }
      return (
        <ReducedMotionOverrideProvider reducedMotion={false}>
          <SelectedComponent
            key={previewKey}
            {...merged}
          />
        </ReducedMotionOverrideProvider>
      );
    }

    return (
      <ReducedMotionOverrideProvider reducedMotion={false}>
        <SelectedComponent
          key={previewKey}
          {...base}
          size={largeSize}
          dotSize={largeDotSize}
        />
      </ReducedMotionOverrideProvider>
    );
  }, [selected, activeExampleId, previewPropsOverrides, detailPreviewScale, detailPreviewDotBoost, activeColorPreset.id, motionVariant]);

  return (
    <main
      className={`relative mx-auto min-h-dvh w-full max-w-[1400px] px-4 py-8 sm:px-6 sm:py-10 flex flex-col gap-6 lg:gap-10 lg:px-8${className ? ` ${className}` : ""}`}
    >
      <section className="mt-14 sm:mt-16">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center lg:gap-7">
          <span className="theme-text-muted inline-flex w-max items-center gap-2 rounded-full border border-border-soft bg-surface-soft px-3 py-1 text-xs font-medium tracking-wide sm:text-sm">
            <span className="size-1.5 shrink-0 rounded-full bg-spinnerkit" aria-hidden="true" />
            {resolvedHero.eyebrow}
          </span>

          <h1 className="theme-text-strong text-balance text-4xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            {resolvedHero.title}
          </h1>
          <p className="theme-text-muted max-w-[60ch] text-pretty text-base leading-relaxed sm:text-xl">
            {resolvedHero.description}
          </p>

          <LoaderGalleryHeroInstallCommand installCommand={resolvedHero.installCommand} />
        </div>
      </section>

      <section className="flex flex-wrap items-start justify-between gap-x-10 gap-y-6">
        <div>
          <p className="theme-text-dim mb-3 text-xs font-medium tracking-wide uppercase">Preview color</p>
          <LayoutGroup id="homepage-color-presets">
            <div className="flex items-center gap-0">
              {HOMEPAGE_COLOR_PRESETS.map((preset) => {
                const active = preset.id === activeColorPreset.id;
                const highlight =
                  hoveredColorPresetId !== null ? hoveredColorPresetId === preset.id : active;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setActiveColorPresetId(preset.id)}
                    onMouseEnter={() => setHoveredColorPresetId(preset.id)}
                    onMouseLeave={() => setHoveredColorPresetId(null)}
                    aria-label={`Use ${preset.label} preset`}
                    aria-pressed={active}
                    className="relative inline-flex items-center justify-center rounded-lg p-2"
                  >
                    {highlight ? (
                      <motion.span
                        layoutId="homepage-color-preset-highlight"
                        className="absolute inset-0 rounded-lg bg-preset"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 520, damping: 38 }
                        }
                      />
                    ) : null}
                    <span
                      className="relative z-10 size-5 lg:size-7 rounded-full border border-white/20"
                      style={{ background: preset.swatch }}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        <div>
          <p className="theme-text-dim mb-3 text-xs font-medium tracking-wide uppercase">Motion style</p>
          <LayoutGroup id="homepage-motion-variant">
            <div className="inline-flex items-center gap-1 rounded-full border border-border-soft bg-surface-soft p-1">
              {MOTION_VARIANTS.map((variant) => {
                const active = variant.id === motionVariant;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setMotionVariant(variant.id)}
                    aria-pressed={active}
                    className={`relative rounded-full px-3 py-1 text-xs font-medium sm:text-sm ${active ? "theme-text-strong" : "theme-text-dim"}`}
                  >
                    {active ? (
                      <motion.span
                        layoutId="homepage-motion-variant-highlight"
                        className="absolute inset-0 rounded-full bg-bg"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 520, damping: 38 }
                        }
                      />
                    ) : null}
                    <span className="relative z-10">{variant.label}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>
      </section>

      <section
        id="loader-grid"
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6 md:grid-cols-4 xl:grid-cols-5"
      >
        {items.map((item) => (
          <LoaderGalleryGridCard
            key={item.slug}
            item={item}
            onSelect={handleSelectSlug}
            isAnimationEnabled={cardAnimationEnabled}
            PreviewComponent={loaderComponentMap[item.slug] ?? SpinnerkitIcon}
            previewProps={{
              ...resolvePreviewProps(item.slug, previewPropsOverrides),
              colorPreset: activeColorPreset.id as SpinnerkitColorPreset,
              ...(motionVariant === "spin" && supportsSpinVariant(item.slug)
                ? { className: "sk-spin-variant" }
                : {})
            }}
            ignoreReducedMotion
          />
        ))}
      </section>

      <LoaderDetailsDrawer
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedSlug(null);
            setActiveExampleId(null);
          }
        }}
        selected={selected}
        preview={selectedPreview}
        activeExamplePreviewId={activeExampleId}
        onExamplePreview={toggleExamplePreview}
      />
    </main>
  );
}
