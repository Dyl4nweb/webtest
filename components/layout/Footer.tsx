import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { socialLinks } from "@/data/social";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line/60 bg-surface-alt dark:border-line-dark/60 dark:bg-surface-dark-alt">
      {/* Premium ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 h-[480px] w-[480px] rounded-full bg-accent/[0.04] blur-3xl dark:bg-accent-dark/[0.04]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[320px] w-[320px] rounded-full bg-ink-secondary/[0.02] blur-3xl dark:bg-ink-dark-secondary/[0.02]"
      />

      <Container className="relative flex flex-col gap-12 py-16 md:flex-row md:items-start md:justify-between md:py-20 lg:gap-16">
        {/* Brand — with decorative mark */}
        <Reveal>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="text-[20px] font-bold tracking-tight text-ink dark:text-ink-dark">
                {SITE.name}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-accent dark:bg-accent-dark" />
            </div>
            <p className="max-w-xs text-[14px] leading-relaxed text-ink-secondary/80 dark:text-ink-dark-secondary/80">
              {SITE.tagline || "Building digital experiences that matter."}
            </p>
          </div>
        </Reveal>

        {/* Navigate */}
        <Reveal delay={80}>
          <div className="flex flex-col gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-tertiary dark:text-ink-dark-secondary">
              Navigate
            </span>
            <div className="flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="group relative w-fit text-[14px] text-ink-secondary transition-colors duration-200 hover:text-ink dark:text-ink-dark-secondary dark:hover:text-ink-dark"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full dark:bg-accent-dark" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Connect */}
        <Reveal delay={160}>
          <div className="flex flex-col gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-tertiary dark:text-ink-dark-secondary">
              Connect
            </span>
            <div className="flex flex-col gap-2.5">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target={link.url.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group relative w-fit text-[14px] text-ink-secondary transition-colors duration-200 hover:text-ink dark:text-ink-dark-secondary dark:hover:text-ink-dark"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full dark:bg-accent-dark" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>

      {/* Premium bottom bar */}
      <div className="border-t border-line/60 dark:border-line-dark/60">
        <Container className="flex flex-col gap-3 py-6 text-[12px] text-ink-tertiary dark:text-ink-dark-secondary md:flex-row md:items-center md:justify-between">
          <span className="flex items-center gap-2">
            <span>© {year} {SITE.name}</span>
            <span className="text-ink-tertiary/30 dark:text-ink-dark-secondary/30">·</span>
            <span>All rights reserved.</span>
          </span>

          <span className="flex items-center gap-2">
            <span>Crafted with</span>
            <span className="text-accent dark:text-accent-dark">✦</span>
            <span>and precision</span>
          </span>
        </Container>
      </div>
    </footer>
  );
}