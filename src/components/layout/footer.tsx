import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { SITE, FOOTER_LINKS } from "@/lib/site";
import { Mail } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-ink">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-5">
            <Logo idSuffix="footer" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist">
              {SITE.tagline} Custom AI systems that qualify leads, follow up in
              seconds, and book appointments — 24/7.
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-5 inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-frost"
            >
              <Mail className="h-4 w-4" />
              {SITE.email}
            </a>
            <div className="mt-5 flex flex-wrap gap-2">
              {SITE.countries.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] tracking-tight text-mist"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* Link groups */}
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group} className="md:col-span-2">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-frost/70">
                {group}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-mist transition-colors hover:text-frost"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* CTA */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-frost/70">
              Start
            </h3>
            <Link
              href={SITE.bookingAnchor}
              className="mt-4 inline-flex text-sm font-medium text-volt-soft transition-colors hover:text-frost"
            >
              Book a call →
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-mist">
            © {year} {SITE.name}. All rights reserved.
          </p>
          <p className="text-xs text-mist/70">
            AI automation systems for real estate. Not a marketing agency.
          </p>
        </div>
      </div>
    </footer>
  );
}
