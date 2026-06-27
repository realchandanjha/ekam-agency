import { Reveal } from "@/components/shared/reveal";
import { Glow } from "@/components/shared/glow";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";
import { Calendar, Check } from "lucide-react";

const POINTS = [
  "Free, no-obligation strategy call",
  "A clear automation roadmap for your business",
  "Pricing and timeline — whether or not we work together",
];

export function FinalCta() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <Reveal>
          <div className="ring-gradient relative overflow-hidden rounded-3xl bg-ink-raised/60 px-8 py-14 text-center sm:px-14 sm:py-20">
            <div className="absolute inset-0 -z-10 bg-grid bg-grid-fade opacity-50" aria-hidden="true" />
            <Glow className="left-1/2 top-0 -translate-x-1/2" color="var(--color-volt)" size={520} opacity={0.2} />
            <Glow className="bottom-0 right-10" color="var(--color-plasma)" size={420} opacity={0.16} />

            <h2 className="text-balance text-3xl font-semibold leading-[1.05] tracking-tight text-frost sm:text-5xl">
              Put your lead follow-up{" "}
              <span className="text-gradient-accent">on autopilot</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-mist sm:text-lg">
              Book a free strategy call and we&apos;ll show you exactly which AI
              systems will recover the most revenue and time in your business.
            </p>

            <div className="mt-8 flex justify-center">
              <Button href={SITE.bookingAnchor} size="lg">
                <Calendar className="h-[18px] w-[18px]" />
                {SITE.primaryCta}
              </Button>
            </div>

            <ul className="mx-auto mt-8 flex max-w-2xl flex-col items-center justify-center gap-x-6 gap-y-2 text-sm text-frost/80 sm:flex-row sm:flex-wrap">
              {POINTS.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-volt-soft" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
