import type { ReactNode } from "react";
import type { LoaderCard } from "@/components/loader-details-drawer";
import type { SpinnerkitCommonProps } from "@/loaders";

export type LoaderPreviewOverrideMap = Partial<Record<string, Partial<SpinnerkitCommonProps>>>;

export type LoaderGalleryHeroContent = {
  eyebrow: ReactNode;
  title: ReactNode;
  description: ReactNode;
  installCommand: string;
};

export interface LoaderGalleryProps {
  items: LoaderCard[];
  heroContent?: Partial<LoaderGalleryHeroContent>;
  cardAnimationEnabled?: boolean;
  detailPreviewScale?: number;
  detailPreviewDotBoost?: number;
  previewPropsOverrides?: LoaderPreviewOverrideMap;
  className?: string;
}
