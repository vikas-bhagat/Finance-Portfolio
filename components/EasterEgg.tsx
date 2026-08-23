"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function EasterEgg() {
  const [found, setFound] = useState(false);

  return (
    <>
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        onClick={() => setFound(true)}
        aria-label="Secret button"
        title="? "
        className="fixed bottom-5 right-5 z-50 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] font-display text-sm font-bold text-slate-600 backdrop-blur-md transition-all duration-300 hover:rotate-12 hover:border-accent/50 hover:text-accent"
      >
        ?
      </motion.button>

      <AnimatePresence>
        {found && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-6 backdrop-blur-md"
            onClick={() => setFound(false)}
          >
            <motion.div
              initial={{ scale: 0.85, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 16 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong relative max-w-md overflow-hidden rounded-3xl p-8 text-center shadow-card md:p-10"
            >
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-glow to-transparent"
              />
              <p className="text-3xl">👀</p>
              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                You found the secret
              </h3>
              <p className="mt-4 leading-relaxed text-slate-400">
                I started my journey with Computer Applications and I&apos;m now
                combining it with Finance + Analytics.
              </p>
              <button
                onClick={() => setFound(false)}
                className="btn-secondary mt-8 !px-8 !py-3 text-xs"
              >
                NICE ✦
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
