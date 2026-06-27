import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { AUTOMATION_EXAMPLES } from "@/lib/site";
import { ArrowRight } from "lucide-react";

export function AutomationExamples() {
  return (
    <section id="examples" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Automation examples"
          title="Real workflows we put on autopilot"
          subtitle="A few of the highest-ROI systems we build. Each one runs automatically, the moment it's triggered."
          headingId="examples-heading"
        />

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {AUTOMATION_EXAMPLES.map((ex, i) => (
            <Reveal key={ex.title} delay={i * 0.05}>
              <article className="ring-gradient flex h-full flex-col rounded-2xl bg-white/[0.02] p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-ink text-volt-soft">
                    <ex.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold tracking-tight text-frost">
                    {ex.title}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-mist">
                  {ex.description}
                </p>
                <div className="mt-5 space-y-2 border-t border-white/10 pt-4">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-mono uppercase tracking-wider text-mist/70">Trigger</span>
                    <span className="text-frost/80">{ex.trigger}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <ArrowRight className="h-3.5 w-3.5 text-volt-soft" />
                    <span className="font-mono uppercase tracking-wider text-mist/70">Action</span>
                    <span className="text-frost/80">{ex.action}</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
