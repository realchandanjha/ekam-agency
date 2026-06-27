import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { WHY_EKAM } from "@/lib/site";

export function WhyEkam() {
  return (
    <section id="why" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why EKAM"
          title="A systems partner, not another agency"
          subtitle="We engineer the operational backbone behind your business — owned by you, tuned for ROI, and built specifically for how real estate works."
          headingId="why-heading"
        />

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_EKAM.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.05}>
              <article className="ring-gradient h-full rounded-2xl bg-white/[0.02] p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-ink text-volt-soft">
                  <w.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-frost">
                  {w.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">
                  {w.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
