"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Phone, MessageSquare, CalendarCheck, Database, Check } from "lucide-react";

type Tone = "volt" | "plasma" | "success" | "mist";

type Event = {
  icon: typeof Phone;
  title: string;
  meta: string;
  chip: string;
  tone: Tone;
};

const EVENTS: Event[] = [
  { icon: Phone, title: "New lead · Zillow", meta: "Buyer inquiry", chip: "Replied 11s", tone: "volt" },
  { icon: MessageSquare, title: "Qualified by AI", meta: "Budget $1.2M · pre-approved", chip: "Hot", tone: "plasma" },
  { icon: CalendarCheck, title: "Showing booked", meta: "Tomorrow · 3:00 PM", chip: "Confirmed", tone: "success" },
  { icon: Database, title: "CRM updated", meta: "Stage → Appointment set", chip: "Synced", tone: "mist" },
];

const toneClasses: Record<Tone, { dot: string; chip: string; ring: string }> = {
  volt: {
    dot: "bg-volt",
    chip: "text-volt-soft bg-volt/10 border-volt/20",
    ring: "border-volt/30",
  },
  plasma: {
    dot: "bg-plasma",
    chip: "text-plasma-soft bg-plasma/10 border-plasma/20",
    ring: "border-plasma/30",
  },
  success: {
    dot: "bg-emerald-400",
    chip: "text-emerald-300 bg-emerald-400/10 border-emerald-400/20",
    ring: "border-emerald-400/30",
  },
  mist: {
    dot: "bg-mist",
    chip: "text-mist bg-white/5 border-white/10",
    ring: "border-white/15",
  },
};

export function OpsConsole() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
  };
  const row: Variants = {
    hidden: { opacity: 0, x: reduce ? 0 : 16 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <div className="relative w-full">
      {/* Glow behind the panel */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-8 -z-10 rounded-[2rem] opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(60% 60% at 70% 20%, rgba(79,123,255,0.35), transparent), radial-gradient(50% 50% at 20% 90%, rgba(168,85,247,0.3), transparent)",
        }}
      />

      <div className="ring-gradient rounded-[1.4rem]">
        <div className="glass overflow-hidden rounded-[1.4rem] border border-white/10 p-4 sm:p-5">
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-white/8 pb-4">
            <div className="flex items-center gap-3">
              <div className="relative grid h-9 w-9 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--color-volt),var(--color-plasma))]">
                <span className="pulse-ring rounded-xl" />
                <span className="text-[13px] font-bold text-white">E</span>
              </div>
              <div className="leading-tight">
                <p className="text-sm font-medium text-frost">EKAM AI Workforce</p>
                <p className="font-mono text-[11px] text-mist">live operations</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Active 24/7
            </span>
          </div>

          {/* Active row with shimmer */}
          <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.02] p-3">
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-mist">Now handling</span>
              <span className="font-mono text-[11px] text-mist">3 conversations</span>
            </div>
            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
              <div className="shimmer-line h-full w-2/3 rounded-full" />
            </div>
          </div>

          {/* Event feed */}
          <motion.ul
            className="mt-4 space-y-2.5"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            {EVENTS.map((e) => {
              const t = toneClasses[e.tone];
              return (
                <motion.li
                  key={e.title}
                  variants={row}
                  className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.02] p-3"
                >
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border bg-white/[0.03] ${t.ring}`}
                  >
                    <e.icon className="h-4 w-4 text-frost/80" strokeWidth={1.8} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-medium text-frost">
                      {e.title}
                    </span>
                    <span className="block truncate text-[12px] text-mist">{e.meta}</span>
                  </span>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${t.chip}`}
                  >
                    {e.tone === "success" && <Check className="h-3 w-3" strokeWidth={2.5} />}
                    {e.chip}
                  </span>
                </motion.li>
              );
            })}
          </motion.ul>

          {/* Metrics */}
          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/8 pt-4">
            {[
              { v: "11s", l: "Avg response" },
              { v: "0", l: "Missed leads" },
              { v: "100%", l: "Followed up" },
            ].map((m) => (
              <div key={m.l} className="rounded-lg bg-white/[0.02] px-2 py-2.5 text-center">
                <p className="text-lg font-semibold tracking-tight text-frost">{m.v}</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-mist">{m.l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
