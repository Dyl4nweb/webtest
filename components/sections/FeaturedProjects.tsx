import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import ProjectGrid from "@/components/projects/ProjectGrid";
import { getFeaturedProjects } from "@/data/projects";

export default function FeaturedProjects() {
  const projects = getFeaturedProjects();

  return (
    <section className="relative overflow-hidden border-t border-line/60 bg-surface-alt py-14 dark:border-line-dark/60 dark:bg-surface-dark-alt sm:py-20 md:py-32">
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-b from-accent/[0.045] via-transparent to-transparent blur-3xl dark:from-accent-dark/[0.045]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-180px] top-[35%] h-[320px] w-[320px] rounded-full bg-ink-secondary/[0.035] blur-3xl dark:bg-ink-dark-secondary/[0.03]"
      />

      <Container className="relative flex flex-col gap-14">
        {/* Heading */}
        <Reveal>
          <div className="max-w-3xl">
            <SectionHeading
              eyebrow="Selected Work"
              title="Projects, in depth"
              deck="A few pieces of work I'd stand behind in a room full of critics."
            />
          </div>
        </Reveal>

        {/* Projects */}
        <Reveal delay={100}>
          <div className="relative">
            {/* subtle grid glow behind projects */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-10 rounded-[32px] bg-gradient-to-b from-ink/[0.025] via-transparent to-transparent blur-2xl dark:from-white/[0.02]"
            />

            <ProjectGrid projects={projects} />
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal delay={180}>
          <div className="flex justify-center pt-2">
            <Button
              href="/projects"
              variant="secondary"
              className="group transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
            >
              <span>View all projects</span>

              <svg
                className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}