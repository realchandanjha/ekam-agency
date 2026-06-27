"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Calendar } from "lucide-react";
import { SITE } from "@/lib/site";

/**
 * Desktop floating "Book a call" pill. Appears after the user scrolls past the
 * hero and hides near the contact section to avoid overlapping the form CTA.
 */
export function FloatingBookButton() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const nearBottom =
        window.innerHeight + y >= document.body.scrollHeight - 900;
      setShow(y > 700 && !nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={SITE.bookingAnchor}
          initial={{ opacity: 0, y: reduce ? 0 : 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: reduce ? 0 : 16, scale: 0.96 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="group fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full bg-[linear-gradient(110deg,var(--color-volt),var(--color-plasma))] px-5 py-3 text-sm font-medium text-white shadow-[0_14px_45px_-10px_rgba(124,58,237,0.6)] transition-transform hover:-translate-y-0.5 md:inline-flex"
          aria-label={SITE.primaryCta}
        >
          <Calendar className="h-4 w-4" />
          Book a strategy call
        </motion.a>
      )}
    </AnimatePresence>
  );
}
