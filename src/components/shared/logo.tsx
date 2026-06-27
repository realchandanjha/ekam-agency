import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  showWordmark?: boolean;
  /** Unique suffix so multiple logos on one page don't share gradient ids */
  idSuffix?: string;
};

/**
 * EKAM — Sanskrit for "one". The mark is a single core unified by an orbit:
 * many scattered tasks resolved into one system.
 */
export function Logo({ className, showWordmark = true, idSuffix = "nav" }: LogoProps) {
  const gid = `ekam-grad-${idSuffix}`;
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="grid h-8 w-8 place-items-center rounded-[10px] border border-white/10 bg-white/[0.04]">
        <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
          <defs>
            <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--color-volt)" />
              <stop offset="100%" stopColor="var(--color-plasma)" />
            </linearGradient>
          </defs>
          <circle
            cx="16"
            cy="16"
            r="9.5"
            fill="none"
            stroke={`url(#${gid})`}
            strokeWidth="2"
            opacity="0.55"
          />
          <circle cx="16" cy="16" r="3.6" fill={`url(#${gid})`} />
          <circle cx="25.5" cy="16" r="2" fill={`url(#${gid})`} />
        </svg>
      </span>
      {showWordmark && (
        <span className="text-[17px] font-semibold tracking-[0.14em] text-frost">
          EKAM
        </span>
      )}
    </span>
  );
}
