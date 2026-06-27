"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Calendar, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Glow } from "@/components/shared/glow";
import { OpsConsole } from "@/components/shared/ops-console";
import { SITE, STAT_BADGES } from "@/lib/site";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
  };
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 22, filter: reduce ? "blur(0px)" : "blur(8px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.75, ease } },
  };

  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-36 lg:pt-44 lg:pb-28">
      {/* Ambient background */}
      <div className="absolute inset-0 -z-10 bg-grid bg-grid-fade" aria-hidden="true" />
      <Glow className="-top-40 left-1/2 -translate-x-1/2" color="var(--color-volt)" size={640} opacity={0.18} drift />
      <Glow className="top-10 -right-32" color="var(--color-plasma)" size={520} opacity={0.16} drift />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8">
        {/* Copy */}
        <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col items-start">
          <motion.div
            variants={item}
            className="ring-gradient inline-flex items-center gap-2 rounded-full bg-white/[0.04] px-3 py-1.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-volt-soft opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-volt-soft" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist">
              AI workforce for real estate
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 text-balance text-[2.6rem] font-semibold leading-[1.02] tracking-tight text-frost sm:text-6xl lg:text-[4.2rem]"
          >
            Close more deals.{" "}
            <span className="text-gradient-accent">Hire fewer people.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-mist"
          >
            EKAM builds custom AI systems that qualify your leads, follow up in
            seconds across SMS, email and WhatsApp, book appointments, and keep
            your CRM updated — working 24/7 so your team can focus on closing.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={SITE.bookingAnchor} size="lg">
              <Calendar className="h-[18px] w-[18px]" />
              {SITE.primaryCta}
            </Button>
            <Button href="#how" variant="secondary" size="lg">
              See how it works
              <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5" />
            </Button>
          </motion.div>

          <motion.div variants={item} className="mt-6 flex items-center gap-3 text-sm text-mist">
            <div className="flex text-volt-soft">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <span>Free strategy call · No obligation · Built for US, CA, UK & AU</span>
          </motion.div>

          {/* Stat badges */}
          <motion.dl
            variants={item}
            className="mt-10 grid w-full max-w-lg grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] sm:grid-cols-4"
          >
            {STAT_BADGES.map((s) => (
              <div key={s.label} className="bg-ink/40 px-4 py-3.5">
                <dt className="font-mono text-lg font-semibold text-frost">{s.value}</dt>
                <dd className="mt-0.5 text-[11px] leading-tight text-mist">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Signature: live AI operations console */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 40, filter: reduce ? "blur(0px)" : "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease, delay: 0.25 }}
          className="relative"
        >
          <OpsConsole />
        </motion.div>
      </div>
    </section>
  );
}
