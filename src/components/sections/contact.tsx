"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Reveal } from "@/components/shared/reveal";
import { Glow } from "@/components/shared/glow";
import { Button } from "@/components/ui/button";
import { SITE, CONTACT_FIELDS } from "@/lib/site";
import { Calendar, Loader2, Check, ShieldCheck, Clock, KeyRound } from "lucide-react";

type Status = "idle" | "submitting" | "success" | "error";

const inputBase =
  "w-full rounded-xl border border-white/10 bg-ink/60 px-4 py-3 text-sm text-frost placeholder:text-mist/60 transition-colors focus:border-volt-soft/60 focus:outline-none focus:ring-2 focus:ring-volt-soft/30";

const TRUST = [
  { icon: Clock, label: "Reply within 1 business day" },
  { icon: ShieldCheck, label: "No spam, ever" },
  { icon: KeyRound, label: "Your data stays yours" },
];

export function Contact() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError(null);

    const formData = new FormData(e.currentTarget);
    const payload = Object.fromEntries(formData.entries());
    const webhook = process.env.NEXT_PUBLIC_LEAD_WEBHOOK_URL;

    try {
      if (webhook) {
        const res = await fetch(webhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...payload, source: "ekam.agency", submittedAt: new Date().toISOString() }),
        });
        if (!res.ok) throw new Error("Request failed");
      } else {
        // No webhook configured yet — simulate success so the form works
        // out of the box in development. Configure NEXT_PUBLIC_LEAD_WEBHOOK_URL
        // (n8n / Make / GoHighLevel / your API) to capture real leads.
        await new Promise((r) => setTimeout(r, 700));
      }
      setStatus("success");
      router.push("/thank-you");
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again or email us directly.");
    }
  }

  return (
    <section id="book" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-28">
      <Glow className="-left-20 top-20" color="var(--color-volt)" size={520} opacity={0.14} />
      <Glow className="-right-20 bottom-10" color="var(--color-plasma)" size={460} opacity={0.12} />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8">
        {/* Left: pitch */}
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-mist">
            <span className="h-1.5 w-1.5 rounded-full bg-[linear-gradient(110deg,var(--color-volt),var(--color-plasma))]" />
            Book your call
          </span>
          <h2 className="mt-4 text-balance text-3xl font-semibold leading-[1.08] tracking-tight text-frost sm:text-4xl">
            Let&apos;s map your AI workforce
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-mist">
            Tell us a little about your business and we&apos;ll prepare for a
            focused strategy call — including where you&apos;re losing leads and
            the fastest systems to recover them.
          </p>

          <ul className="mt-8 space-y-3">
            {TRUST.map((t) => (
              <li key={t.label} className="flex items-center gap-3 text-sm text-frost/80">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-volt-soft">
                  <t.icon className="h-[18px] w-[18px]" />
                </span>
                {t.label}
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
            <p className="text-sm text-mist">
              Prefer to pick a time now?
            </p>
            <a
              href={SITE.calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-volt-soft transition-colors hover:text-frost"
            >
              <Calendar className="h-4 w-4" />
              Open the scheduling calendar →
            </a>
          </div>
        </Reveal>

        {/* Right: form */}
        <Reveal delay={0.1}>
          <form
            onSubmit={handleSubmit}
            className="ring-gradient rounded-3xl bg-ink-raised/60 p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Full name" name="name" required placeholder="Jane Doe" autoComplete="name" />
              <Field label="Company" name="company" placeholder="Doe Realty Group" autoComplete="organization" />
              <Field label="Email" name="email" type="email" required placeholder="jane@agency.com" autoComplete="email" />
              <Field label="Phone" name="phone" type="tel" placeholder="+1 (555) 000-0000" autoComplete="tel" />

              <div>
                <FieldLabel htmlFor="country">Country</FieldLabel>
                <select id="country" name="country" required defaultValue="" className={inputBase}>
                  <option value="" disabled>Select country</option>
                  {SITE.countries.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <FieldLabel htmlFor="monthlyLeads">Monthly leads</FieldLabel>
                <select id="monthlyLeads" name="monthlyLeads" required defaultValue="" className={inputBase}>
                  <option value="" disabled>Select volume</option>
                  {CONTACT_FIELDS.leadVolumeOptions.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <FieldLabel htmlFor="crm">CRM used</FieldLabel>
                <select id="crm" name="crm" defaultValue="" className={inputBase}>
                  <option value="" disabled>Select your CRM</option>
                  {CONTACT_FIELDS.crmOptions.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <FieldLabel htmlFor="challenge">Biggest challenge</FieldLabel>
                <textarea
                  id="challenge"
                  name="challenge"
                  rows={4}
                  required
                  placeholder="e.g. Leads go cold before we can follow up, and our CRM is always out of date."
                  className={`${inputBase} resize-none`}
                />
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-300">
                {error}
              </p>
            )}

            <Button
              type="submit"
              size="lg"
              disabled={status === "submitting" || status === "success"}
              className="mt-6 w-full"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="h-[18px] w-[18px] animate-spin" />
                  Sending…
                </>
              ) : status === "success" ? (
                <>
                  <Check className="h-[18px] w-[18px]" />
                  Sent — redirecting…
                </>
              ) : (
                <>
                  <Calendar className="h-[18px] w-[18px]" />
                  {SITE.primaryCta}
                </>
              )}
            </Button>

            <p className="mt-3 text-center text-xs text-mist/70">
              By submitting, you agree to be contacted about your inquiry. We
              respect your privacy.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function FieldLabel({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-medium text-frost/80">
      {children}
    </label>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={inputBase}
      />
    </div>
  );
}
