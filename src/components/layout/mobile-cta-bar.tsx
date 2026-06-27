"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar } from "lucide-react";
import { SITE } from "@/lib/site";

/** Sticky bottom CTA bar shown on mobile after scrolling past the hero. */
export function MobileCtaBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 80 }}
          animate={{ y: 0 }}
          exit={{ y: 80 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/85 p-3 backdrop-blur-xl md:hidden"
          style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
        >
          <a
            href={SITE.bookingAnchor}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(110deg,var(--color-volt),var(--color-plasma))] text-[15px] font-medium text-white shadow-[0_10px_30px_-10px_rgba(124,58,237,0.6)]"
          >
            <Calendar className="h-4 w-4" />
            {SITE.primaryCta}
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
