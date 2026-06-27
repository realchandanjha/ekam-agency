"use client";

import { useId, useMemo, useState } from "react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Glow } from "@/components/shared/glow";
import { ROI_DEFAULTS, SITE } from "@/lib/site";
import { Calendar, TrendingUp, Clock } from "lucide-react";

type SliderProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format: (v: number) => string;
};

function Slider({ label, value, min, max, step, onChange, format }: SliderProps) {
  const id = useId();
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-sm text-mist">
          {label}
        </label>
        <span className="font-mono text-sm font-semibold text-frost">
          {format(value)}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="ekam-range mt-3 w-full"
        style={{
          background: `linear-gradient(to right, var(--color-volt) 0%, var(--color-plasma) ${pct}%, color-mix(in oklab, var(--color-frost) 12%, transparent) ${pct}%)`,
        }}
      />
    </div>
  );
}

const fmtUSD = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function RoiCalculator() {
  const [leads, setLeads] = useState<number>(ROI_DEFAULTS.leadsPerMonth);
  const [commission, setCommission] = useState<number>(ROI_DEFAULTS.avgCommission);
  const [hoursSaved, setHoursSaved] = useState<number>(ROI_DEFAULTS.hoursPerWeekSaved);

  const result = useMemo(() => {
    const current = leads * (ROI_DEFAULTS.currentConversionPct / 100);
    const improved = leads * (ROI_DEFAULTS.improvedConversionPct / 100);
    const extraDeals = Math.max(0, improved - current);
    const extraRevenueMonthly = extraDeals * commission;
    const hoursValueMonthly = hoursSaved * ROI_DEFAULTS.hourlyValue * 4.33;
    return {
      extraDeals,
      extraRevenueMonthly,
      hoursValueMonthly,
      annual: (extraRevenueMonthly + hoursValueMonthly) * 12,
    };
  }, [leads, commission, hoursSaved]);

  return (
    <section id="roi" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-28">
      <Glow className="left-1/2 top-20 -translate-x-1/2" color="var(--color-plasma)" size={560} opacity={0.12} />
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="ROI calculator"
          title="See what slow follow-up is costing you"
          subtitle="A directional estimate based on faster response and relentless follow-up. Adjust the inputs to match your business."
          headingId="roi-heading"
        />

        <Reveal className="mt-14">
          <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-white/10 lg:grid-cols-2">
            {/* Inputs */}
            <div className="bg-ink-raised/50 p-8 sm:p-10">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-mist">
                Your numbers
              </h3>
              <div className="mt-7 space-y-7">
                <Slider
                  label="Leads per month"
                  value={leads}
                  min={20}
                  max={1000}
                  step={10}
                  onChange={setLeads}
                  format={(v) => v.toLocaleString("en-US")}
                />
                <Slider
                  label="Average commission per deal"
                  value={commission}
                  min={2000}
                  max={30000}
                  step={500}
                  onChange={setCommission}
                  format={fmtUSD}
                />
                <Slider
                  label="Admin hours saved / week"
                  value={hoursSaved}
                  min={2}
                  max={40}
                  step={1}
                  onChange={setHoursSaved}
                  format={(v) => `${v} hrs`}
                />
              </div>
              <p className="mt-7 text-xs leading-relaxed text-mist/70">
                Estimate only. Assumes conversion improves from{" "}
                {ROI_DEFAULTS.currentConversionPct}% to{" "}
                {ROI_DEFAULTS.improvedConversionPct}% with instant response and
                consistent follow-up, and admin time valued at{" "}
                {fmtUSD(ROI_DEFAULTS.hourlyValue)}/hr. Actual results vary.
              </p>
            </div>

            {/* Output */}
            <div className="relative flex flex-col justify-center bg-[linear-gradient(150deg,color-mix(in_oklab,var(--color-volt)_16%,transparent),color-mix(in_oklab,var(--color-plasma)_16%,transparent))] p-8 sm:p-10">
              <p className="text-sm text-frost/80">Estimated additional value</p>
              <p className="mt-1 font-mono text-5xl font-semibold tracking-tight text-frost sm:text-6xl">
                {fmtUSD(result.annual)}
              </p>
              <p className="mt-1 text-sm text-mist">per year</p>

              <div className="mt-8 space-y-3">
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-ink/30 px-4 py-3">
                  <TrendingUp className="h-5 w-5 text-volt-soft" />
                  <div>
                    <p className="text-sm font-medium text-frost">
                      +{result.extraDeals.toFixed(1)} deals / month
                    </p>
                    <p className="text-xs text-mist">
                      {fmtUSD(result.extraRevenueMonthly)} in added commission
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-ink/30 px-4 py-3">
                  <Clock className="h-5 w-5 text-volt-soft" />
                  <div>
                    <p className="text-sm font-medium text-frost">
                      {fmtUSD(result.hoursValueMonthly)} / month
                    </p>
                    <p className="text-xs text-mist">in reclaimed admin time</p>
                  </div>
                </div>
              </div>

              <Button href={SITE.bookingAnchor} size="lg" className="mt-8 w-full">
                <Calendar className="h-[18px] w-[18px]" />
                {SITE.primaryCta}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
