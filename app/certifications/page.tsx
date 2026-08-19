import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import CertificateCard from "@/components/sections/CertificateCard";

import { certificates } from "@/data/certificates";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Certifications",
  description: `Certifications, training, and continuous learning by ${SITE.name}.`,
};

export default function CertificationsPage() {
  const groupedCertificates = certificates.reduce<
    Record<string, typeof certificates>
  >((groups, certificate) => {
    if (!groups[certificate.category]) {
      groups[certificate.category] = [];
    }

    groups[certificate.category].push(certificate);

    return groups;
  }, {});

  return (
    <>
      <header className="relative overflow-hidden pb-12 pt-28 md:pb-16 md:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-b from-accent/[0.035] via-transparent to-transparent blur-3xl dark:from-accent-dark/[0.035]"
        />

        <Container>
          <Reveal>
            <div className="mb-10">
              <Link
                href="/"
                className="group inline-flex items-center gap-2 text-[13px] font-medium text-ink-secondary transition-colors duration-300 hover:text-ink dark:text-ink-dark-secondary dark:hover:text-ink-dark"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                >
                  <path
                    d="M19 12H5M11 6l-6 6 6 6"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <span>Back to home</span>
              </Link>
            </div>
          </Reveal>

          <div className="flex flex-col items-center text-center">
            <Reveal delay={80}>
              <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-accent dark:text-accent-dark">
                Certifications
              </span>
            </Reveal>

            <Reveal delay={140}>
              <h1 className="mt-4 max-w-3xl text-balance text-[38px] font-semibold leading-[1.04] tracking-[-0.04em] text-ink dark:text-ink-dark sm:text-[48px] md:text-[58px]">
                Learning that goes beyond the code.
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-5 max-w-lg text-balance text-[15px] leading-[1.75] text-ink-secondary dark:text-ink-dark-secondary md:text-[17px]">
                Certifications, courses, and training that continue to
                strengthen my technical foundation.
              </p>
            </Reveal>
          </div>
        </Container>
      </header>

      <section className="pb-24 md:pb-28">
        <Container>
          <div className="flex flex-col gap-12">
            {Object.entries(groupedCertificates).map(
              ([category, categoryCertificates], categoryIndex) => (
                <section key={category}>
                  {/* Category divider */}
                  <Reveal>
                    <div className="mb-5 flex items-center gap-4">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent dark:text-accent-dark">
                        {String(categoryIndex + 1).padStart(2, "0")}
                      </span>

                      <span className="h-px flex-1 bg-line dark:bg-line-dark" />

                      <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink dark:text-ink-dark">
                        {category}
                      </h2>
                    </div>
                  </Reveal>

                  {/* Cards Grid: Ginawang 3 columns para sakto ang laki at hindi siksik */}
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {categoryCertificates.map((certificate, index) => (
                      <Reveal
                        key={`${certificate.title}-${certificate.issuer}`}
                        delay={index * 45}
                      >
                        <CertificateCard
                          certificate={certificate}
                          index={index}
                        />
                      </Reveal>
                    ))}
                  </div>
                </section>
              )
            )}

            <Reveal
              delay={Object.keys(groupedCertificates).length * 60 + 60}
            >
              <div className="border-t border-line/60 pt-7 dark:border-line-dark/60">
                <Button
                  href="/resume/resume.pdf"
                  variant="secondary"
                  external
                >
                  View resume
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}