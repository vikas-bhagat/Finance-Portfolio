"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS, SITE } from "@/data/site";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-38% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.21, 0.6, 0.35, 1] }}
        className={cn(
          "relative w-full max-w-5xl rounded-full border transition-all duration-500",
          scrolled
            ? "glass-strong shadow-card"
            : "border-transparent bg-transparent"
        )}
      >
        <div className="flex items-center justify-between gap-2 px-4 py-2.5 md:px-5">
          <a
            href="#home"
            className="group flex items-center gap-2 font-display text-lg font-bold tracking-tight text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-violet-glow font-mono text-xs font-bold text-base-950 transition-transform duration-300 group-hover:rotate-6">
              VB
            </span>
            <span className="hidden sm:inline">
              vikas<span className="text-accent">.</span>bhagat
            </span>
          </a>

          {/* desktop links */}
          <ul className="hidden items-center gap-0.5 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={cn(
                    "relative rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-wider transition-colors duration-300 xl:text-xs",
                    active === link.id
                      ? "bg-accent/10 text-accent"
                      : "text-slate-400 hover:bg-white/5 hover:text-white"
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a href="#contact" className="btn-primary hidden !px-5 !py-2 lg:inline-flex">
            HIRE ME
          </a>

          {/* hamburger */}
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="glass flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
          >
            <div className="relative h-4 w-5">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className={cn(
                    "absolute left-0 h-0.5 w-full rounded bg-white transition-all duration-300",
                    i === 0 && (open ? "top-1.5 rotate-45" : "top-0"),
                    i === 1 && (open ? "top-1.5 opacity-0" : "top-1.5"),
                    i === 2 && (open ? "top-1.5 -rotate-45" : "top-3")
                  )}
                />
              ))}
            </div>
          </button>
        </div>

        {/* mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-x-0 top-full mt-2 overflow-hidden rounded-3xl glass-strong p-3 shadow-card lg:hidden"
            >
              <ul className="grid gap-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "block rounded-2xl px-4 py-3 font-display text-sm font-semibold tracking-wide transition-colors",
                        active === link.id
                          ? "bg-accent/10 text-accent"
                          : "text-slate-300 hover:bg-white/5"
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="px-4 pt-3 pb-1 font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500">
                {SITE.role}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
