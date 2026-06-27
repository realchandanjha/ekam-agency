import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { STEPS } from "@/lib/site";
import { Check } from "lucide-react";

export function HowItWorks() {
  return (
    <section id="how" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-28">
      <div className="absolute inset-0 -z-10 bg-grid bg-grid-fade opacity-60" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="Done-for-you, live in weeks"
          subtitle="No DIY tools to learn. We handle strategy, build, and optimization end-to-end — you approve and watch it run."
          headingId="how-heading"
        />

        <div className="relative mt-16">
          {/* Connector line (desktop) */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent lg:block"
          />
          <ol className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-8">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.1}>
                <li className="relative">
                  <div className="flex items-center gap-4">
                    <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-ink-raised">
                      <step.icon className="h-6 w-6 text-volt-soft" />
                      <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[linear-gradient(110deg,var(--color-volt),var(--color-plasma))] font-mono text-xs font-semibold text-white">
                        {i + 1}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold tracking-tight text-frost">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-mist">
                    {step.description}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {step.detail.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-sm text-frost/80">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-volt-soft" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
