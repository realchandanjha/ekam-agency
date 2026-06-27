import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { PAIN_POINTS } from "@/lib/site";

export function PainPoints() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="The real cost of manual work"
          title="Every hour on admin is an hour not closing deals"
          subtitle="Speed and follow-up win listings. Here's where real estate businesses quietly lose deals every single day."
          headingId="pain-heading"
        />

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PAIN_POINTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <article className="group ring-gradient h-full rounded-2xl bg-white/[0.02] p-6 transition-colors hover:bg-white/[0.04]">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-ink text-volt-soft">
                  <p.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-frost">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">
                  {p.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
