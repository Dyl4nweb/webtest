import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { Testimonial } from "@/types";

const testimonials: Testimonial[] = [
  {
    name: "Priya Nandakumar",
    role: "CEO, Varex AI",
    quote:
      "Alex was our first engineer and set the technical direction the whole product still follows. Calm under pressure, relentless about quality.",
  },
  {
    name: "Marcus Webb",
    role: "VP Engineering, Northline Logistics",
    quote:
      "The inventory rebuild paid for itself in the first quarter. Alex has a rare instinct for cutting scope down to what actually matters.",
  },
  {
    name: "Dana Ferro",
    role: "Founder, Studio Ferro",
    quote:
      "Fourteen client launches, zero fire drills. That's the whole review.",
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden border-t border-line/60 bg-surface-alt py-14 dark:border-line-dark/60 dark:bg-surface-dark-alt sm:py-20 md:py-32">
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-b from-accent/[0.045] via-transparent to-transparent blur-3xl dark:from-accent-dark/[0.045]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-180px] top-[35%] h-[320px] w-[320px] rounded-full bg-ink-secondary/[0.035] blur-3xl dark:bg-ink-dark-secondary/[0.03]"
      />

      <Container className="relative flex flex-col gap-14">
        {/* Heading */}
        <Reveal>
          <SectionHeading
            eyebrow="Word of mouth"
            title="What people say"
            align="center"
          />
        </Reveal>

        {/* Testimonials Grid */}
        <Reveal delay={100}>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, index) => (
              <figure
                key={t.name}
                className="group relative flex flex-col justify-between gap-8 rounded-apple border border-line/70 bg-surface-card p-8 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.2)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:shadow-[0_20px_60px_-25px_rgba(0,0,0,0.35)] dark:border-line-dark/70 dark:bg-surface-dark-card dark:hover:shadow-[0_20px_60px_-25px_rgba(0,0,0,0.6)]"
              >
                {/* Quote icon */}
                <div className="absolute -top-3 -left-3 h-8 w-8 rounded-full bg-accent/10 p-1.5 text-accent dark:bg-accent-dark/10 dark:text-accent-dark">
                  <svg
                    width="100%"
                    height="100%"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M10 11h-4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M10 11l-3 3M18 11h-4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M18 11l-3 3"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <blockquote className="text-[17px] leading-relaxed text-ink transition-colors duration-300 group-hover:text-ink/90 dark:text-ink-dark dark:group-hover:text-ink-dark/90">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                <figcaption className="flex flex-col gap-0.5 border-t border-line/40 pt-5 transition-colors duration-300 dark:border-line-dark/40">
                  <span className="text-[14px] font-semibold text-ink transition-colors duration-300 group-hover:text-accent dark:text-ink-dark dark:group-hover:text-accent-dark">
                    {t.name}
                  </span>
                  <span className="text-[13px] text-ink-secondary dark:text-ink-dark-secondary">
                    {t.role}
                  </span>
                </figcaption>

                {/* Subtle hover glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-apple bg-gradient-to-br from-accent/[0.03] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 dark:from-accent-dark/[0.03]"
                />
              </figure>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}