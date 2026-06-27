import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { TESTIMONIALS, TESTIMONIALS_ARE_SAMPLES } from "@/lib/site";
import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="What working with EKAM feels like"
          headingId="testimonials-heading"
        />

        {/*
          NOTE: TESTIMONIALS_ARE_SAMPLES is true by default. The cards below use
          clearly-labeled placeholder content. Replace with real, verifiable
          client quotes (and set the flag to false) before publishing. Do not
          publish fabricated social proof.
        */}
        {TESTIMONIALS_ARE_SAMPLES && (
          <Reveal className="mt-8">
            <p className="mx-auto max-w-2xl rounded-xl border border-volt/20 bg-volt/[0.06] px-4 py-3 text-center text-xs leading-relaxed text-frost/80">
              <span className="font-mono uppercase tracking-wider text-volt-soft">
                Sample content
              </span>{" "}
              — these are placeholder testimonials. Replace with real client
              quotes before launch.
            </p>
          </Reveal>
        )}

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <figure className="ring-gradient flex h-full flex-col rounded-2xl bg-white/[0.02] p-7">
                <Quote className="h-7 w-7 text-volt-soft/60" />
                <blockquote className="mt-4 flex-1 text-pretty text-[15px] leading-relaxed text-frost/90">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--color-volt),var(--color-plasma))] font-mono text-sm font-semibold text-white">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-frost">{t.name}</p>
                    <p className="text-xs text-mist">
                      {t.role} · {t.location}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
