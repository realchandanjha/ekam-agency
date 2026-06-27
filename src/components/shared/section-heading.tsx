import { cn } from "@/lib/utils";
import { Reveal } from "@/components/shared/reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  headingId?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
  headingId,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-mist">
        <span className="h-1.5 w-1.5 rounded-full bg-[linear-gradient(110deg,var(--color-volt),var(--color-plasma))]" />
        {eyebrow}
      </span>
      <h2
        id={headingId}
        className={cn(
          "text-balance text-3xl font-semibold leading-[1.08] tracking-tight text-frost sm:text-4xl md:text-[2.85rem]",
          align === "center" && "max-w-3xl"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-pretty text-base leading-relaxed text-mist sm:text-lg",
            align === "center" ? "max-w-2xl" : "max-w-xl"
          )}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
