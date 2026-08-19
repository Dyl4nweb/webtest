"use client";

import { useEffect, useState } from "react";

type ViewTransition = {
  ready: Promise<void>;
  finished: Promise<void>;
};

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => ViewTransition;
};

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const dark = storedTheme ? storedTheme === "dark" : prefersDark;

    document.documentElement.classList.toggle("dark", dark);
    setIsDark(dark);
    setMounted(true);
  }, []);

  function toggleTheme() {
    const nextTheme = !isDark;
    const doc = document as ViewTransitionDocument;

    const applyTheme = () => {
      document.documentElement.classList.toggle("dark", nextTheme);
      setIsDark(nextTheme);
      window.localStorage.setItem("theme", nextTheme ? "dark" : "light");
    };

    // Fallback para sa browsers na walang View Transition API
    if (!doc.startViewTransition) {
      applyTheme();
      return;
    }

    // Kunin ang button para makuha ang coordinates
    const button = document.querySelector("[data-theme-toggle]");
    if (!(button instanceof HTMLElement)) {
      applyTheme();
      return;
    }

    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    const maxX = Math.max(x, window.innerWidth - x);
    const maxY = Math.max(y, window.innerHeight - y);
    const radius = Math.hypot(maxX, maxY);

    const transition = doc.startViewTransition(applyTheme);

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 1200,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    });
  }

  if (!mounted) {
    return <div className="h-8 w-[52px]" aria-hidden="true" />;
  }

  return (
    <button
      type="button"
      data-theme-toggle
      role="switch"
      aria-checked={isDark}
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`
        relative flex h-8 w-[52px] shrink-0 items-center
        rounded-full
        px-[3px]
        transition-colors duration-300 ease-out
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-accent/50
        ${isDark ? "bg-ink-dark/25 dark:bg-white/20" : "bg-ink/15"}
      `}
    >
      {/* Track icons */}
      <span className="pointer-events-none absolute inset-0 flex items-center justify-between px-[7px]">
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={`transition-opacity duration-300 ${
            isDark ? "opacity-0" : "opacity-90 text-amber-500"
          }`}
        >
          <path
            d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a7 7 0 0 0 10.7 10.7Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>

        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={`transition-opacity duration-300 ${
            isDark ? "opacity-90 text-ink-dark" : "opacity-0"
          }`}
        >
          <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="2" />
          <path
            d="M12 2.5v2M12 19.5v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2.5 12h2M19.5 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>

      {/* Knob */}
      <span
        className={`
          relative z-10 flex h-[26px] w-[26px]
          items-center justify-center
          rounded-full
          bg-white
          shadow-[0_2px_6px_rgba(0,0,0,0.25)]
          transition-transform duration-300 ease-out
          ${isDark ? "translate-x-[22px]" : "translate-x-0"}
        `}
      >
        {isDark ? (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="4.5" stroke="#0a0a0a" strokeWidth="1.8" />
            <path
              d="M12 2.5v2M12 19.5v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2.5 12h2M19.5 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"
              stroke="#0a0a0a"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a7 7 0 0 0 10.7 10.7Z"
              stroke="#0a0a0a"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
    </button>
  );
}