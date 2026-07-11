"use client";

import { Moon, Sun } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

type ThemeMode = "light" | "dark";

const THEME_STORAGE_KEY = "spinnerkit-theme";
const DEFAULT_THEME: ThemeMode = "light";
const THEME_TRANSITION_STYLE_ID = "spinnerkit-theme-transition-styles";

function updateTransitionStyles(css: string) {
  const existing = document.getElementById(THEME_TRANSITION_STYLE_ID);
  const styleElement =
    existing instanceof HTMLStyleElement ? existing : document.createElement("style");

  styleElement.id = THEME_TRANSITION_STYLE_ID;
  styleElement.textContent = css;

  if (!existing) {
    document.head.appendChild(styleElement);
  }
}

function createThemeTransitionCss() {
  return `
    ::view-transition-group(root) {
      animation-duration: 700ms;
      animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
    }

    ::view-transition-old(root) {
      animation: none;
      z-index: -1;
    }

    ::view-transition-new(root) {
      animation-name: spinnerkit-theme-reveal;
    }

    @keyframes spinnerkit-theme-reveal {
      from {
        clip-path: polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%);
      }
      to {
        clip-path: polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      ::view-transition-group(root),
      ::view-transition-new(root),
      ::view-transition-old(root) {
        animation-duration: 0ms !important;
      }
    }
  `;
}

function applyTheme(theme: ThemeMode) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
}

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const [theme, setTheme] = useState<ThemeMode | null>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark") {
      applyTheme(stored);
      setTheme(stored);
      return;
    }

    applyTheme(DEFAULT_THEME);
    setTheme(DEFAULT_THEME);
  }, []);

  const toggleTheme = useCallback(() => {
    const current = theme ?? DEFAULT_THEME;
    const next: ThemeMode = current === "dark" ? "light" : "dark";
    const switchTheme = () => {
      applyTheme(next);
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
      setTheme(next);
    };

    if (typeof document.startViewTransition !== "function") {
      switchTheme();
      return;
    }

    updateTransitionStyles(createThemeTransitionCss());
    document.startViewTransition(switchTheme);
  }, [theme]);

  return (
    <button
      type="button"
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      onClick={toggleTheme}
      className={className}
    >
      {theme === "dark" ? (
        <Sun className="size-4 sm:size-[18px]" strokeWidth={1.75} />
      ) : (
        <Moon className="size-4 sm:size-[18px]" strokeWidth={1.75} />
      )}
    </button>
  );
}
