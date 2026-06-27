"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";

const STORAGE_KEY = "ekam-cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
    } catch {
      // localStorage unavailable (private mode) — fail silently.
    }
  }, []);

  const dismiss = (value: "accepted" | "declined") => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-label="Cookie consent"
          className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-2xl rounded-2xl border border-white/10 bg-ink-raised/90 p-4 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:bottom-6 md:left-6 md:right-auto md:mx-0 md:max-w-md"
        >
          <p className="text-sm leading-relaxed text-mist">
            We use cookies to improve your experience and analyze site traffic.
            See our{" "}
            <Link href="/privacy" className="text-volt-soft underline-offset-2 hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
          <div className="mt-3 flex items-center gap-2">
            <button
              onClick={() => dismiss("accepted")}
              className="inline-flex h-9 items-center rounded-full bg-[linear-gradient(110deg,var(--color-volt),var(--color-plasma))] px-4 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
            >
              Accept
            </button>
            <button
              onClick={() => dismiss("declined")}
              className="inline-flex h-9 items-center rounded-full border border-white/10 px-4 text-sm text-frost/80 transition-colors hover:bg-white/5"
            >
              Decline
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
