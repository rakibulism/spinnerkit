import type { Metadata } from "next";

const siteUrl =
  typeof process.env.NEXT_PUBLIC_SITE_URL === "string" &&
    process.env.NEXT_PUBLIC_SITE_URL.length > 0
    ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
    : undefined;

const siteDescription =
  "Spinnerkit is an open-source React component library of spinner loaders — copy-paste primitives you install via a shadcn-protocol registry and own as local code.";

const defaultTitle = "Spinnerkit — Spinner loaders for React";

const creatorName = "rakibulism";
const creatorUrl = "https://x.com/rakibulism";
const creatorHandle = "@rakibulism";

const GITHUB_URL = "https://github.com/rakibulism/spinnerkit";
const NPM_URL = "https://www.npmjs.com/package/spinnerkit";

const HEADER_NAV_LINKS = [
  { label: "Introduction", href: "/getting-started/introduction" },
  { label: "Usage", href: "/getting-started/usage" },
  { label: "Manual setup", href: "/getting-started/manual" },
  { label: "Playground", href: "/playground" },
  { label: "Showcase", href: "/showcase" }
] as const;

import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import type { ReactNode } from "react";
import Link from "next/link";

import { GithubIcon, NpmIcon } from "@/components/icons/brand-icons";
import { RouteAwareSiteFooter } from "@/components/route-aware-site-footer";
import { SiteMarkIcon } from "@/components/site-mark-icon";
import { ThemeToggle } from "@/components/theme-toggle";
import { DialKitRouteRoot } from "@/components/dialkit-route-root";
import "dialkit/styles.css";
import "./globals.css";

const islandIconButtonClass =
  "inline-flex size-8 shrink-0 items-center justify-center rounded-full text-fg-strong transition-[opacity,color,background-color] duration-150 ease-out hover:bg-surface-soft hover:opacity-90 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-(--focus-ring)";

const islandNavLinkClass =
  "inline-flex items-center rounded-full px-3 py-1.5 text-sm font-medium text-fg-dim transition-colors duration-150 ease-out hover:text-fg-strong hover:bg-surface-soft focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-(--focus-ring)";

const fontVariables = [GeistSans.variable, GeistMono.variable].join(" ");

const themeInitScript = `(() => {
  try {
    const key = "spinnerkit-theme";
    const stored = localStorage.getItem(key);
    if (stored === "light" || stored === "dark") {
      document.documentElement.dataset.theme = stored;
      document.documentElement.style.colorScheme = stored;
    } else {
      document.documentElement.dataset.theme = "light";
      document.documentElement.style.colorScheme = "light";
    }
  } catch {
    // Ignore storage errors in restricted contexts and keep light default.
    document.documentElement.dataset.theme = "light";
    document.documentElement.style.colorScheme = "light";
  }
})();`;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: siteUrl } : {}),
  applicationName: defaultTitle,
  title: {
    default: defaultTitle,
    template: "%s · Spinnerkit"
  },
  description: siteDescription,
  keywords: [
    "Spinnerkit",
    "React",
    "component library",
    "spinner",
    "loaders",
    "loading animation",
    "shadcn",
    "shadcn/ui",
    "registry",
    "Tailwind CSS",
    "UI",
    "npm",
    "open source"
  ],
  authors: [{ name: creatorName, url: creatorUrl }],
  creator: creatorName,
  publisher: creatorName,
  category: "technology",
  formatDetection: {
    email: false,
    address: false,
    telephone: false
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  alternates: siteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Spinnerkit",
    title: defaultTitle,
    description: siteDescription,
    ...(siteUrl ? { url: new URL("/", siteUrl).href } : {})
  },
  twitter: {
    card: "summary_large_image",
    site: creatorHandle,
    creator: creatorHandle,
    title: defaultTitle,
    description: siteDescription
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-theme="light"
      style={{ colorScheme: "light" }}
      data-diffkit-extension="1"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          src="https://cdn.databuddy.cc/databuddy.js"
          data-client-id="3bcee424-7f5b-4bef-b4df-f4d057106989"
          data-track-outgoing-links="true"
          crossOrigin="anonymous"
          async
        />
      </head>
      <body
        className={`${GeistSans.className} ${fontVariables} flex min-h-dvh flex-col font-normal antialiased`}
        cz-shortcut-listen="true"
      >
        <div className="fixed inset-x-0 top-4 z-20 flex justify-center px-4">
          <div className="flex items-center gap-1 rounded-full border border-border-soft bg-surface/90 p-1 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_10px_30px_-14px_rgba(0,0,0,0.25)] backdrop-blur-md">
            <Link
              href="/"
              aria-label="Spinnerkit home"
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-full transition-transform duration-200 ease-out [@media(hover:hover)_and_(pointer:fine)]:hover:scale-105 motion-reduce:transition-none motion-reduce:[@media(hover:hover)_and_(pointer:fine)]:hover:scale-100"
            >
              <SiteMarkIcon className="size-6 shrink-0 select-none" />
            </Link>
            <span className="mx-0.5 h-5 w-px shrink-0 bg-border-soft" aria-hidden="true" />
            <nav aria-label="Documentation" className="hidden items-center gap-0.5 md:flex">
              {HEADER_NAV_LINKS.map((link) => (
                <Link key={link.href} href={link.href} className={islandNavLinkClass}>
                  {link.label}
                </Link>
              ))}
            </nav>
            <span className="mx-0.5 hidden h-5 w-px shrink-0 bg-border-soft md:block" aria-hidden="true" />
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Spinnerkit on GitHub"
              className={islandIconButtonClass}
            >
              <GithubIcon className="size-4 sm:size-[18px]" />
            </a>
            <a
              href={NPM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Spinnerkit on npm"
              className={`${islandIconButtonClass} hidden sm:inline-flex`}
            >
              <NpmIcon className="size-4 sm:size-[18px]" />
            </a>
            <ThemeToggle className={islandIconButtonClass} />
          </div>
        </div>
        <div className="flex min-h-0 flex-1 flex-col">{children}</div>
        <DialKitRouteRoot />
        <RouteAwareSiteFooter />
      </body>
    </html>
  );
}
