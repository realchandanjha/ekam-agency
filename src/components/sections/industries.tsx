import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { INDUSTRIES } from "@/lib/site";

export function Industries() {
  return (
    <section id="industries" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Who we help"
          title="Specialists in real estate"
          subtitle="We focus on one industry and know it deeply — from speed-to-lead and showings to reactivation and no-show rescue."
          headingId="industries-heading"
        />

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind, i) => (
            <Reveal key={ind.title} delay={i * 0.06}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent p-6 transition-all duration-300 hover:border-white/20 hover:-translate-y-1">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[linear-gradient(135deg,color-mix(in_oklab,var(--color-volt)_22%,transparent),color-mix(in_oklab,var(--color-plasma)_22%,transparent))] text-frost ring-1 ring-white/10">
                  <ind.icon className="h-[22px] w-[22px]" />
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-frost">
                  {ind.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">
                  {ind.description}
                </p>
              </article>
            </Reveal>
          ))}

          {/* Accent tile */}
          <Reveal delay={INDUSTRIES.length * 0.06}>
            <div className="ring-gradient flex h-full flex-col justify-center rounded-2xl bg-[linear-gradient(135deg,color-mix(in_oklab,var(--color-volt)_14%,transparent),color-mix(in_oklab,var(--color-plasma)_14%,transparent))] p-6">
              <p className="text-lg font-semibold tracking-tight text-frost">
                Don&apos;t see your exact model?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                If your business runs on leads, follow-up, and appointments, we
                can automate it. Let&apos;s map it on a call.
              </p>
              <a
                href="#book"
                className="mt-4 inline-flex text-sm font-medium text-volt-soft transition-colors hover:text-frost"
              >
                Book a strategy call →
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
