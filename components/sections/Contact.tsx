import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { SITE } from "@/lib/constants";

export default function Contact() {
  return (
    <section className="relative overflow-hidden py-14 sm:py-20 md:py-32">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.08] blur-3xl dark:bg-accent-dark/[0.08]"
      />

      <Container className="flex flex-col items-center gap-6 text-center">
        <Reveal>
          <h2 className="max-w-xl text-balance text-[32px] font-semibold leading-[1.1] tracking-tight text-ink dark:text-ink-dark md:text-[44px]">
            Have a project in mind? Let&apos;s talk about it.
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <p className="max-w-md text-[17px] leading-relaxed text-ink-secondary dark:text-ink-dark-secondary">
            {SITE.location}. Usually replies within a day.
          </p>
        </Reveal>

        <Reveal delay={200} className="mt-2 flex flex-col gap-4 sm:flex-row">
          <Button href={SITE.calUrl} variant="primary" external>
            Book a call
          </Button>
          <Button href={`mailto:${SITE.email}`} variant="secondary" external>
            {SITE.email}
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}