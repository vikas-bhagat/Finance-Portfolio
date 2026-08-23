"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { JOURNEY } from "@/data/journey";
import { cn } from "@/lib/utils";

export default function JourneyTimeline() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="journey" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="My Journey"
          title={
            <>
              FROM CODE TO <span className="text-gradient">CAPITAL MARKETS</span>
            </>
          }
          subtitle="Click any stage to expand the story."
        />

        <div className="relative">
          {/* vertical line */}
          <div
            aria-hidden
            className="absolute left-[22px] top-2 h-[calc(100%-16px)] w-px bg-gradient-to-b from-accent via-violet-glow to-transparent md:left-1/2"
          />

          <div className="space-y-8 md:space-y-12">
            {JOURNEY.map((stage, i) => {
              const open = openIndex === i;
              const isLeft = i % 2 === 0;

              return (
                <Reveal key={stage.title} delay={0.05 * i}>
                  <div
                    className={cn(
                      "relative flex items-start gap-5 pl-14 md:w-1/2 md:gap-0 md:pl-0",
                      isLeft
                        ? "md:pr-12"
                        : "md:ml-auto md:pl-12"
                    )}
                  >
                    {/* node */}
                    <button
                      onClick={() => setOpenIndex(open ? null : i)}
                      aria-expanded={open}
                      aria-label={`${stage.title} — toggle details`}
                      className={cn(
                        "group absolute left-0 top-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border font-mono text-sm transition-all duration-300 md:left-auto",
                        isLeft ? "md:-right-[22px]" : "md:-left-[22px]",
                        open
                          ? "border-accent bg-accent/15 text-accent shadow-glow-blue"
                          : "border-white/15 bg-base-900 text-slate-400 hover:border-accent/60 hover:text-accent"
                      )}
                    >
                      <span className="transition-transform duration-500 group-hover:rotate-12">
                        {stage.icon}
                      </span>
                      {open && (
                        <span
                          aria-hidden
                          className="absolute inset-0 -z-10 animate-ping rounded-full border border-accent/50 [animation-duration:2s]"
                        />
                      )}
                    </button>

                    {/* card */}
                    <button
                      onClick={() => setOpenIndex(open ? null : i)}
                      aria-expanded={open}
                      className={cn(
                        "glass block w-full cursor-pointer rounded-3xl p-6 text-left transition-all duration-500 hover:border-white/25 hover:bg-white/[0.07] hover:shadow-card",
                        open && "border-accent/35 shadow-glow-blue"
                      )}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-slate-500">
                            {stage.period}
                          </p>
                          <h3 className="mt-1 font-display text-xl font-bold text-white md:text-2xl">
                            {stage.title}
                          </h3>
                        </div>
                        <motion.span
                          animate={{ rotate: open ? 180 : 0 }}
                          transition={{ duration: 0.35 }}
                          className={cn(
                            "shrink-0 text-lg",
                            open ? "text-accent" : "text-slate-500"
                          )}
                        >
                          ↓
                        </motion.span>
                      </div>

                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: [0.21, 0.6, 0.35, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="pt-4 text-sm font-medium text-accent-soft">
                              {stage.summary}
                            </p>
                            <ul className="mt-3 space-y-2 border-t border-white/10 pt-4">
                              {stage.details.map((d) => (
                                <li
                                  key={d}
                                  className="flex gap-2.5 text-sm leading-relaxed text-slate-400"
                                >
                                  <span className="text-accent">▸</span>
                                  {d}
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
