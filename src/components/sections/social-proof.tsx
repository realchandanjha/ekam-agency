import { INTEGRATIONS } from "@/lib/site";
import { Reveal } from "@/components/shared/reveal";

export function SocialProof() {
  // Honest framing: these are the platforms we build on and integrate with —
  // not a claim of client endorsement.
  const row = [...INTEGRATIONS, ...INTEGRATIONS];

  return (
    <section className="relative border-y border-white/10 bg-ink-raised/40 py-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <p className="text-center font-mono text-[11px] uppercase tracking-[0.2em] text-mist">
            Built on the tools your business already runs on
          </p>
        </Reveal>

        <div className="marquee-mask mt-7 overflow-hidden">
          <div className="marquee-track gap-3">
            {row.map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-frost/80"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[linear-gradient(110deg,var(--color-volt),var(--color-plasma))]" />
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
