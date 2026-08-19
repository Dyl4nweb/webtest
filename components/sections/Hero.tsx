"use client";

import { useEffect, useState } from "react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { SITE } from "@/lib/constants";

const roles = ["Tech Enthusiast", "Full Stack Engineer", "Software Engineer"];

const TYPE_SPEED = 95;
const DELETE_SPEED = 60;
const HOLD_TIME = 3000;
const SWITCH_DELAY = 220;

type Phase = "typing" | "holding" | "deleting" | "switching";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [phase, setPhase] = useState<Phase>("typing");

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let delay = TYPE_SPEED;

    switch (phase) {
      case "typing":
        delay = TYPE_SPEED;
        break;
      case "holding":
        delay = HOLD_TIME;
        break;
      case "deleting":
        delay = DELETE_SPEED;
        break;
      case "switching":
        delay = SWITCH_DELAY;
        break;
    }

    const timer = window.setTimeout(() => {
      switch (phase) {
        case "typing": {
          const nextText = currentRole.slice(0, displayText.length + 1);
          setDisplayText(nextText);
          if (nextText === currentRole) setPhase("holding");
          break;
        }
        case "holding":
          setPhase("deleting");
          break;
        case "deleting": {
          const nextText = currentRole.slice(0, Math.max(0, displayText.length - 1));
          setDisplayText(nextText);
          if (nextText === "") setPhase("switching");
          break;
        }
        case "switching":
          setRoleIndex((current) => (current + 1) % roles.length);
          setPhase("typing");
          break;
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [displayText, phase, roleIndex]);

  const handleScrollDown = () => {
    document
      .getElementById("about")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden pt-28 pb-10 md:min-h-0 md:pb-32 md:pt-48">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-b from-ink-secondary/10 via-transparent to-transparent blur-3xl dark:from-ink-dark-secondary/10"
      />

      <Container className="flex flex-1 flex-col items-center justify-center text-center md:flex-none">
        {/* Typewriter — roles */}
        <div className="flex h-7 items-center justify-center animate-fadeUp [animation-delay:0ms]">
          <span className="inline-flex min-w-[250px] items-center justify-center text-[15px] font-medium tracking-tight text-ink-secondary dark:text-ink-dark-secondary sm:min-w-[280px] sm:text-[17px]">
            {displayText}
            <span
              aria-hidden="true"
              className="ml-1 h-[16px] w-px animate-pulse bg-ink-secondary dark:bg-ink-dark-secondary sm:h-[18px]"
            />
          </span>
        </div>

        {/* Name */}
        <h1 className="mt-4 animate-fadeUp text-balance text-[38px] font-semibold leading-[1.05] tracking-tight text-ink dark:text-ink-dark [animation-delay:80ms] sm:text-[64px] md:text-[80px]">
          I'm {SITE.name}.
        </h1>

        {/* Main statement */}
        <p className="mt-5 max-w-4xl animate-fadeUp text-balance text-[20px] font-medium leading-[1.15] tracking-[-0.035em] text-ink dark:text-ink-dark [animation-delay:120ms] sm:text-[34px] md:text-[44px] lg:text-[52px]">
          I design and build{" "}
          <span
            className="bg-[length:220%_auto] bg-gradient-to-r from-ink via-ink-secondary to-ink bg-clip-text text-transparent dark:from-ink-dark dark:via-ink-dark-secondary dark:to-ink-dark"
            style={{ animation: "shimmerOnce 1.8s ease-out 0.9s 1 both" }}
          >
            software that feels inevitable.
          </span>
        </p>

        {/* Description */}
        <p className="mt-5 max-w-lg animate-fadeUp text-balance text-[16px] leading-relaxed text-ink-secondary [animation-delay:160ms] dark:text-ink-dark-secondary md:mt-6 md:text-[21px]">
          I turn ambiguous problems into products people reach for without thinking twice.
        </p>

        {/* CTA */}
        <div className="mt-8 flex w-full max-w-sm animate-fadeUp flex-col gap-3 [animation-delay:240ms] sm:max-w-none sm:flex-row sm:gap-4">
          <Button href="/projects" variant="primary" className="w-full sm:w-auto">
            View my work
          </Button>
          <Button href="/contact" variant="secondary" className="w-full sm:w-auto">
            Get in touch
          </Button>
          <Button
            href="/resume/resume.pdf"
            variant="ghost"
            external
            className="w-full border border-line/60 dark:border-line-dark/60 sm:w-auto"
          >
            View resume
          </Button>
        </div>
      </Container>

      {/* Scroll cue — mobile only, keeps the first screen feeling complete rather than open-ended */}
      <button
        type="button"
        onClick={handleScrollDown}
        aria-label="Scroll to next section"
        className="mx-auto mt-8 flex animate-fadeUp flex-col items-center gap-1.5 text-ink-secondary opacity-70 transition-opacity duration-300 [animation-delay:320ms] hover:opacity-100 dark:text-ink-dark-secondary md:hidden"
      >
        <span className="text-[12px] font-medium uppercase tracking-[0.16em]">
          Scroll
        </span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          className="animate-bounce"
        >
          <path
            d="M6 9l6 6 6-6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </section>
  );
}