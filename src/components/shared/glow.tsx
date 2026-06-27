import { cn } from "@/lib/utils";

type GlowProps = {
  className?: string;
  /** tailwind color stop, e.g. "var(--color-volt)" */
  color?: string;
  size?: number;
  opacity?: number;
  drift?: boolean;
};

/** Soft radial color glow used to light the dark surfaces. */
export function Glow({
  className,
  color = "var(--color-volt)",
  size = 520,
  opacity = 0.22,
  drift = false,
}: GlowProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute -z-10 rounded-full blur-[100px]",
        drift && "animate-drift",
        className
      )}
      style={{
        width: size,
        height: size,
        opacity,
        background: `radial-gradient(circle at center, ${color}, transparent 70%)`,
      }}
    />
  );
}
