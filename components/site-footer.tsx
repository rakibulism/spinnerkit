import Image from "next/image";
import Link from "next/link";

import { GithubIcon, NpmIcon, XIcon } from "@/components/icons/brand-icons";
import packageJson from "@/package.json";

const GITHUB_URL = "https://github.com/rakibulism/spinnerkit";
const NPM_URL = "https://www.npmjs.com/package/spinnerkit";
const CREATOR_URL = "https://x.com/rakibulism";
const PACKAGE_VERSION = packageJson.version;

const footerActionClass =
  "text-fg-dim md:text-lg tracking-wide outline-offset-2 transition-[color,transform] duration-200 ease-out hover:text-link-hover focus-visible:text-link-hover motion-reduce:transition-colors";

const socialIconLinkClass =
  "inline-flex size-10 items-center justify-center rounded-full border border-border-soft bg-surface-soft text-fg transition-[color,transform,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:text-link-hover hover:bg-surface-raised focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-(--focus-ring)";

export function SiteFooter() {
  return (
    <footer
      role="contentinfo"
      className="max-w-[1350px] w-full h-[85dvh] md:h-[70dvh] mx-auto bg-surface mt-20 md:mt-40 mb-8 rounded-3xl relative"
    >
      <span
        className="absolute pointer-events-none inline-block -rotate-6 sm:p-3 size-[280px] md:size-[340px] max-md:bottom-28! md:top-1/2 md:-translate-y-1/2 right-1/2 translate-x-1/2 p-1.5 bg-white shadow-[0_3px_4px_0px_rgba(255,255,255,1)_inset] rounded-[76px] md:rounded-[86px]"
        aria-hidden="true"
      >
        <Image
          src="/icon.svg"
          alt=""
          width={200}
          height={200}
          className="size-full select-none shadow-[0_40px_80px_-21px_rgba(0,0,0,0.35)] rounded-[74px]"
          draggable={false}
          priority
        />
      </span>
      <span className="inline-flex items-center gap-3 absolute bottom-4 right-8 z-10">
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Spinnerkit on GitHub"
          className={socialIconLinkClass}
        >
          <GithubIcon size={18} />
        </a>
        <a
          href={NPM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Spinnerkit on npm"
          className={socialIconLinkClass}
        >
          <NpmIcon size={18} />
        </a>
        <a
          href={CREATOR_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="rakibulism on X"
          className={socialIconLinkClass}
        >
          <XIcon size={16} />
        </a>
      </span>
      <div className="flex flex-col gap-2.5 text-xl md:text-3xl italic absolute top-8 left-8 z-10 pointer-events-auto">
        <span>
          <span className="font-semibold text-3xl md:text-5xl">@spinnerkit</span> — v{PACKAGE_VERSION}
        </span>
        <nav
          aria-label="Documentation"
          className="flex flex-col gap-2 pt-10 text-lg md:text-xl not-italic font-normal tracking-normal"
        >
          <Link href="/getting-started/introduction" className={footerActionClass}>
            Introduction
          </Link>
          <Link href="/getting-started/usage" className={footerActionClass}>
            Usage
          </Link>
          <Link href="/getting-started/manual" className={footerActionClass}>
            Manual setup
          </Link>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={footerActionClass}>
            Star on GitHub
          </a>
        </nav>
      </div>
      <span className="inline-flex flex-col items-end gap-1 md:text-3xl italic absolute bottom-4 md:top-8 md:right-8 left-6 text-fg-dim">
        <a
          href={CREATOR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-base not-italic tracking-wide outline-offset-2 transition-colors duration-200 ease-out hover:text-link-hover focus-visible:text-link-hover"
        >
          Built by rakibulism
        </a>
      </span>
    </footer>
  );
}
