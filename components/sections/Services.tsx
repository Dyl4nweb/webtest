import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { services } from "@/data/services";

const icons: Record<string, React.ReactNode> = {
  layers: (
    <path
      d="M12 3.5 3 8.5l9 5 9-5-9-5ZM3 15.5l9 5 9-5M3 12l9 5 9-5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  ),
  grid: (
    <path
      d="M4 4h6.5v6.5H4V4Zm9.5 0H20v6.5h-6.5V4ZM4 13.5h6.5V20H4v-6.5Zm9.5 0H20V20h-6.5v-6.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  ),
  sparkles: (
    <path
      d="M12 3v4M12 17v4M4 12h4M16 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M17.7 6.3l-2.8 2.8M9.1 14.9l-2.8 2.8"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  ),
  gauge: (
    <path
      d="M4 15a8 8 0 1 1 16 0M12 15l4-5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  mobile: (
    <>
      <rect x="5" y="2" width="14" height="20" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 18v.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  paint: (
    <>
      <path
        d="M4 16.5a4.5 4.5 0 0 0 9 0M4 16.5V12a8 8 0 0 1 16 0v4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 20v-2M8 8l4-4M16 8l-4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
};

// Fallback icon
const fallbackIcon = (
  <path
    d="M12 3.5 3 8.5l9 5 9-5-9-5ZM3 15.5l9 5 9-5M3 12l9 5 9-5"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinejoin="round"
  />
);

function getIcon(key: string): React.ReactNode {
  return icons[key] || fallbackIcon;
}

export default function Services() {
  return (
    <section className="relative overflow-hidden py-14 sm:py-20 md:py-32">
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-b from-accent/[0.04] via-transparent to-transparent blur-3xl dark:from-accent-dark/[0.04]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-[45%] h-[320px] w-[320px] rounded-full bg-ink-secondary/[0.03] blur-3xl dark:bg-ink-dark-secondary/[0.025]"
      />

      <Container className="relative flex flex-col gap-14">
        {/* Heading */}
        <Reveal>
          <SectionHeading
            eyebrow="How I can help"
            title="Ways we could work together"
            align="center"
          />
        </Reveal>

        {/* Services Grid */}
        <Reveal delay={100}>
          <div className="grid gap-px overflow-hidden rounded-apple border border-line/70 bg-line/70 dark:border-line-dark/70 dark:bg-line-dark/70 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="group flex flex-col gap-4 bg-surface-card p-8 transition-colors duration-300 hover:bg-ink/[0.02] dark:bg-surface-dark-card dark:hover:bg-ink-dark/[0.03]"
              >
                {/* Icon with hover effect */}
                <div className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="text-accent transition-colors duration-300 group-hover:text-accent/80 dark:text-accent-dark dark:group-hover:text-accent-dark/80"
                  >
                    {getIcon(service.icon)}
                  </svg>
                </div>

                <h3 className="text-[18px] font-semibold tracking-tight text-ink transition-colors duration-300 group-hover:text-accent dark:text-ink-dark dark:group-hover:text-accent-dark">
                  {service.title}
                </h3>

                <p className="text-[15px] leading-relaxed text-ink-secondary transition-colors duration-300 group-hover:text-ink dark:text-ink-dark-secondary dark:group-hover:text-ink-dark">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}