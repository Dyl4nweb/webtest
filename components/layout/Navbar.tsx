"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import Container from "@/components/ui/Container";
import ThemeToggle from "@/components/ui/ThemeToggle";
import MobileMenu from "@/components/layout/MobileMenu";

import { NAV_LINKS, SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll detection with throttle
  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;

      ticking = true;

      requestAnimationFrame(() => {
        const nextScrolled = window.scrollY > 8;

        setScrolled((previous) =>
          previous === nextScrolled ? previous : nextScrolled
        );

        ticking = false;
      });
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50",
        "transition-[background-color,border-color,backdrop-filter] duration-300 ease-out",
        scrolled
          ? [
              "border-b border-line/50",
              "bg-surface/75 backdrop-blur-lg",
              "dark:border-line-dark/50 dark:bg-surface-dark/70",
            ]
          : [
              "border-b border-transparent",
              "bg-transparent",
            ]
      )}
    >
      <Container className="flex h-[68px] items-center justify-between md:h-[72px]">
        {/* Brand */}
        <Link
          href="/"
          className="
            text-[19px]
            font-bold
            tracking-[-0.025em]
            text-ink
            transition-opacity
            duration-200
            hover:opacity-70
            dark:text-ink-dark
          "
        >
          {SITE.name}
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-2 md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full",
                  "px-5 py-2.5",
                  "text-[14px] font-semibold",
                  "tracking-[-0.01em]",
                  "transition-[background-color,color] duration-200",
                  active
                    ? [
                        "bg-ink/[0.06]",
                        "text-ink",
                        "dark:bg-ink-dark/[0.08]",
                        "dark:text-ink-dark",
                      ]
                    : [
                        "text-ink-secondary",
                        "hover:bg-ink/[0.05]",
                        "hover:text-ink",
                        "dark:text-ink-dark-secondary",
                        "dark:hover:bg-ink-dark/[0.08]",
                        "dark:hover:text-ink-dark",
                      ]
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <ThemeToggle />

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-full",
              "transition-[background-color,color] duration-200",
              "md:hidden",
              open
                ? [
                    "bg-ink/[0.08]",
                    "text-ink",
                    "dark:bg-ink-dark/[0.12]",
                    "dark:text-ink-dark",
                  ]
                : [
                    "text-ink",
                    "hover:bg-ink/[0.06]",
                    "dark:text-ink-dark",
                    "dark:hover:bg-ink-dark/[0.08]",
                  ]
            )}
          >
            {open ? (
              <svg
                width="25"
                height="25"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg
                width="25"
                height="25"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 6h18M3 12h18M3 18h18"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </Container>

      <MobileMenu
        open={open}
        onClose={() => setOpen(false)}
        pathname={pathname}
      />
    </header>
  );
}