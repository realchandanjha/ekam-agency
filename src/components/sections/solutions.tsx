import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { SOLUTIONS } from "@/lib/site";

export function Solutions() {
  return (
    <section id="solutions" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our AI solutions"
          title={<>A complete AI workforce, <span className="text-gradient-accent">built around your stack</span></>}
          subtitle="Each system is custom-built, integrated with the tools you already use, and runs around the clock — no new hires, no babysitting."
          headingId="solutions-heading"
        />

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent p-6 transition-all duration-300 hover:border-white/20">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[radial-gradient(circle,var(--color-volt),transparent_70%)] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30"
                />
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[linear-gradient(135deg,color-mix(in_oklab,var(--color-volt)_22%,transparent),color-mix(in_oklab,var(--color-plasma)_22%,transparent))] text-frost ring-1 ring-white/10">
                  <s.icon className="h-[22px] w-[22px]" />
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-frost">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">
                  {s.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {s.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-frost/70"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
