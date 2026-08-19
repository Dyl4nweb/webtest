import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  deck?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  deck,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-accent dark:text-accent-dark">
          {eyebrow}
        </span>
      )}
      <h2 className="max-w-2xl text-balance text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] text-ink dark:text-ink-dark sm:text-[40px] md:text-[48px]">
        {title}
      </h2>
      {deck && (
        <p className="max-w-xl text-balance text-[17px] leading-relaxed text-ink-secondary dark:text-ink-dark-secondary md:text-[19px]">
          {deck}
        </p>
      )}
    </div>
  );
}