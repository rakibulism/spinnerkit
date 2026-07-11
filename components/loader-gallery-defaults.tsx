import type { LoaderGalleryHeroContent } from "@/components/loader-gallery.types";

const HERO_INSTALL_COMMAND = "npx rakibulism-ui@latest add @spinnerkit/sk-square-3";

const DEFAULT_HERO_EYEBROW = "55+ free spinner loaders";

const DEFAULT_HERO_TITLE = "Spinner loaders, ready to ship.";

const DEFAULT_HERO_DESCRIPTION =
  "Open-source React loaders built with TypeScript and Tailwind CSS. Install one from the shadcn-protocol registry, copy the code, and make it yours.";

export const LOADER_GALLERY_DEFAULT_DETAIL_PREVIEW_SCALE = 3;
export const LOADER_GALLERY_DEFAULT_DETAIL_DOT_BOOST = 11;

export const LOADER_GALLERY_DEFAULT_HERO_CONTENT: LoaderGalleryHeroContent = {
  eyebrow: DEFAULT_HERO_EYEBROW,
  title: DEFAULT_HERO_TITLE,
  description: DEFAULT_HERO_DESCRIPTION,
  installCommand: HERO_INSTALL_COMMAND
};
