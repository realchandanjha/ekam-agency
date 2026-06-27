import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Glow } from "@/components/shared/glow";
import { SITE } from "@/lib/site";
import { CheckCircle2, Calendar, Home } from "lucide-react";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Your request has been received. We'll be in touch shortly.",
  robots: { index: false, follow: false },
};

const NEXT_STEPS = [
  "We'll review your details and reply within one business day.",
  "You'll get a short prep note so the call is focused and useful.",
  "On the call, we'll map the AI systems with the fastest payback for you.",
];

export default function ThankYouPage() {
  return (
    <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden px-6 py-24">
      <div className="absolute inset-0 -z-10 bg-grid bg-grid-fade opacity-60" aria-hidden="true" />
      <Glow className="left-1/2 top-1/4 -translate-x-1/2" color="var(--color-plasma)" size={520} opacity={0.16} />

      <div className="w-full max-w-lg text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-[linear-gradient(135deg,color-mix(in_oklab,var(--color-volt)_25%,transparent),color-mix(in_oklab,var(--color-plasma)_25%,transparent))]">
          <CheckCircle2 className="h-8 w-8 text-frost" />
        </div>
        <h1 className="mt-6 text-3xl font-semibold tracking-tight text-frost sm:text-4xl">
          You&apos;re all set
        </h1>
        <p className="mx-auto mt-4 max-w-md text-pretty text-base leading-relaxed text-mist">
          Thanks for reaching out. Your request is in — here&apos;s what happens
          next.
        </p>

        <ul className="mx-auto mt-8 max-w-md space-y-3 text-left">
          {NEXT_STEPS.map((step, i) => (
            <li
              key={i}
              className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-frost/85"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(110deg,var(--color-volt),var(--color-plasma))] font-mono text-[11px] font-semibold text-white">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href={SITE.calendarUrl} size="lg">
            <Calendar className="h-[18px] w-[18px]" />
            Book a time now
          </Button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-mist transition-colors hover:text-frost"
          >
            <Home className="h-4 w-4" />
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
