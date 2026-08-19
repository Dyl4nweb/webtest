"use client";

import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  pathname: string;
}

export default function MobileMenu({ open, onClose, pathname }: MobileMenuProps) {
  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] md:hidden",
        "transition-opacity duration-300 ease-out",
        open
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      )}
      aria-hidden={!open}
    >
      {/* Background overlay with blur */}
      <div
        className={cn(
          "absolute inset-0",
          "bg-ink/15 dark:bg-black/40",
          "backdrop-blur-md",
          "transition-opacity duration-300 ease-out",
          open ? "opacity-100" : "opacity-0"
        )}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Menu panel — slide down from top */}
      <div
        className={cn(
          "absolute inset-x-0 top-0",
          "origin-top",
          "border-b border-line/50",
          "bg-surface/[0.97]",
          "backdrop-blur-xl",
          "shadow-[0_18px_50px_-24px_rgba(0,0,0,0.28)]",
          "dark:border-line-dark/50",
          "dark:bg-surface-dark/[0.97]",
          "transition-[transform,opacity] duration-300 ease-out",
          open
            ? "translate-y-0 opacity-100"
            : "-translate-y-2 opacity-0"
        )}
      >
        {/* Content container */}
        <div className="relative flex flex-col px-6 pb-5">
          {/* Header */}
          <div className="flex h-[68px] items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-tertiary dark:text-ink-dark-secondary">
              Menu
            </span>

            <button
              type="button"
              aria-label="Close menu"
              onClick={onClose}
              className="
                flex h-11 w-11
                items-center justify-center
                rounded-full
                bg-ink/[0.07]
                text-ink
                transition-[background-color,transform]
                duration-200
                hover:bg-ink/[0.11]
                active:scale-95
                dark:bg-ink-dark/[0.10]
                dark:text-ink-dark
                dark:hover:bg-ink-dark/[0.14]
              "
            >
              <svg
                width="20"
                height="20"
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
            </button>
          </div>

          {/* Navigation links with staggered animation */}
          <nav className="flex flex-col">
            {NAV_LINKS.map((link, index) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  style={{
                    transitionDelay: open
                      ? `${50 + index * 35}ms`
                      : "0ms",
                  }}
                  className={cn(
                    "group flex items-center justify-between",
                    "border-t border-line/40",
                    "py-4",
                    "transition-[transform,opacity] duration-300 ease-out",
                    "dark:border-line-dark/40",
                    open
                      ? "translate-y-0 opacity-100"
                      : "-translate-y-2 opacity-0"
                  )}
                >
                  <span
                    className={cn(
                      "text-[19px] font-semibold",
                      "tracking-[-0.02em]",
                      "transition-colors duration-150",
                      active
                        ? "text-ink dark:text-ink-dark"
                        : [
                            "text-ink-secondary",
                            "group-hover:text-ink",
                            "dark:text-ink-dark-secondary",
                            "dark:group-hover:text-ink-dark",
                          ]
                    )}
                  >
                    {link.label}
                  </span>

                  <span
                    className="
                      flex h-8 w-8
                      items-center justify-center
                      rounded-full
                      border border-line/60
                      text-ink-tertiary
                      transition-[border-color,color,transform]
                      duration-200
                      group-hover:translate-x-1
                      group-hover:border-ink/20
                      group-hover:text-ink
                      dark:border-line-dark/60
                      dark:text-ink-dark-secondary
                      dark:group-hover:border-white/20
                      dark:group-hover:text-ink-dark
                    "
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 12h14M13 6l6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
          <div
            className={cn(
              "mt-1 flex items-center justify-between",
              "border-t border-line/40",
              "pt-4",
              "dark:border-line-dark/40",
              "transition-[transform,opacity] duration-300 ease-out",
              open
                ? "translate-y-0 opacity-100"
                : "translate-y-2 opacity-0"
            )}
            style={{
              transitionDelay: open
                ? `${50 + NAV_LINKS.length * 35 + 30}ms`
                : "0ms",
            }}
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-ink-tertiary dark:text-ink-dark-secondary">
              {pathname === "/" ? "Dylan Ramos" : "Portfolio"}
            </span>

            <span className="font-mono text-[10px] tabular-nums text-ink-tertiary dark:text-ink-dark-secondary">
              {new Date().getFullYear()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}