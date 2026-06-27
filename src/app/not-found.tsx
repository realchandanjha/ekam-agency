import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Glow } from "@/components/shared/glow";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-6 py-24">
      <div className="absolute inset-0 -z-10 bg-grid bg-grid-fade opacity-60" aria-hidden="true" />
      <Glow className="left-1/2 top-1/4 -translate-x-1/2" color="var(--color-volt)" size={520} opacity={0.16} />

      <div className="text-center">
        <p className="font-mono text-7xl font-semibold tracking-tight text-gradient-accent sm:text-8xl">
          404
        </p>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-frost sm:text-3xl">
          This page took the day off
        </h1>
        <p className="mx-auto mt-3 max-w-md text-pretty text-base leading-relaxed text-mist">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s
          get you back on track.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/" size="lg">
            <Home className="h-[18px] w-[18px]" />
            Back to home
          </Button>
          <Link
            href="/#book"
            className="inline-flex items-center gap-2 text-sm font-medium text-mist transition-colors hover:text-frost"
          >
            <ArrowLeft className="h-4 w-4" />
            Book a strategy call
          </Link>
        </div>
      </div>
    </section>
  );
}
