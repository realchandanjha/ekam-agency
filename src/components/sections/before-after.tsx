import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { BEFORE_AFTER } from "@/lib/site";
import { X, Check } from "lucide-react";

export function BeforeAfter() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Before vs after"
          title="The same business, running on autopilot"
          headingId="before-after-heading"
        />

        <Reveal className="mt-14">
          <div className="overflow-hidden rounded-2xl border border-white/10">
            {/* Header row */}
            <div className="grid grid-cols-1 sm:grid-cols-[1.1fr_1fr_1fr]">
              <div className="hidden bg-ink-raised/60 px-6 py-4 sm:block" />
              <div className="flex items-center gap-2 border-l border-white/10 bg-ink-raised/60 px-6 py-4">
                <X className="h-4 w-4 text-mist" />
                <span className="font-mono text-xs uppercase tracking-wider text-mist">
                  Without EKAM
                </span>
              </div>
              <div className="flex items-center gap-2 border-l border-white/10 bg-[linear-gradient(110deg,color-mix(in_oklab,var(--color-volt)_14%,transparent),color-mix(in_oklab,var(--color-plasma)_14%,transparent))] px-6 py-4">
                <Check className="h-4 w-4 text-volt-soft" />
                <span className="font-mono text-xs uppercase tracking-wider text-frost">
                  With EKAM
                </span>
              </div>
            </div>

            {/* Rows */}
            {BEFORE_AFTER.map((row, i) => (
              <div
                key={row.label}
                className={`grid grid-cols-1 border-t border-white/10 sm:grid-cols-[1.1fr_1fr_1fr] ${
                  i % 2 ? "bg-white/[0.015]" : ""
                }`}
              >
                <div className="px-6 py-4 text-sm font-medium text-frost">
                  {row.label}
                </div>
                <div className="border-t border-white/10 px-6 py-4 text-sm text-mist sm:border-l sm:border-t-0">
                  {row.before}
                </div>
                <div className="border-t border-white/10 bg-white/[0.015] px-6 py-4 text-sm text-frost/90 sm:border-l sm:border-t-0">
                  {row.after}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
