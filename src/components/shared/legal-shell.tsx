import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function LegalShell({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <article className="relative px-6 py-28 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-frost"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>

        <h1 className="mt-8 text-3xl font-semibold tracking-tight text-frost sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 font-mono text-xs uppercase tracking-wider text-mist">
          Last updated: {updated}
        </p>

        <div className="mt-6 rounded-xl border border-volt/20 bg-volt/[0.05] px-4 py-3 text-sm leading-relaxed text-frost/80">
          This is a general template provided for convenience and is not legal
          advice. Review and adapt it with a qualified attorney before relying on
          it for your business.
        </div>

        <div className="legal-prose mt-10 space-y-8 text-sm leading-relaxed text-mist">
          {children}
        </div>
      </div>
    </article>
  );
}

export function LegalSection({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold tracking-tight text-frost">
        {heading}
      </h2>
      {children}
    </section>
  );
}
