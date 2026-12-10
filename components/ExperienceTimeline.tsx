"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { EXPERIENCE } from "@/data/experience";
import { cn } from "@/lib/utils";

function ExperienceCard({
  exp,
  index,
  open,
  onToggle,
}: {
  exp: (typeof EXPERIENCE)[number];
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <Reveal delay={index * 0.08}>
      <div
        className={cn(
          "glass rounded-3xl transition-all duration-500",
          open ? "border-accent/35 shadow-glow-blue" : "hover:border-white/25"
        )}
      >
        <button
          onClick={onToggle}
          aria-expanded={open}
          className="flex w-full items-center gap-5 p-6 text-left md:p-7"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] font-display text-sm font-bold text-accent">
            0{index + 1}
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-display text-lg font-bold text-white md:text-xl">
              {exp.role}
            </h3>
            <p className="mt-0.5 truncate text-sm text-slate-500">
              {exp.company}  {exp.type}
              {exp.mode ? ` | ${exp.mode}` : ""}
            </p>
          </div>
          <div className="hidden shrink-0 font-mono text-xs tracking-wider text-slate-400 sm:block">
            {exp.duration}
          </div>
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.3 }}
            className={cn(
              "shrink-0 text-xl font-light leading-none",
              open ? "text-accent" : "text-slate-500"
            )}
          >
            +
          </motion.span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.21, 0.6, 0.35, 1] }}
              className="overflow-hidden"
            >
              <div className="border-t border-white/10 p-6 pt-5 md:p-7 md:pt-5">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500 sm:hidden">
                  {exp.duration}
                </p>

                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500">
                  Responsibilities
                </p>
                <ul className="space-y-2">
                  {exp.responsibilities.map((r) => (
                    <li key={r} className="flex gap-2.5 text-sm leading-relaxed text-slate-300">
                      <span className="text-accent"></span>
                      {r}
                    </li>
                  ))}
                </ul>

                {exp.tools && exp.tools.length > 0 && (
                  <>
                    <p className="mb-2 mt-5 font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500">
                      Tools
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exp.tools.map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </>
                )}

                {exp.keyLearning && (
                  <div className="mt-5 rounded-2xl border border-violet-glow/20 bg-violet-glow/[0.06] p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-violet-glow">
                       Key Learning
                    </p>
                    <p className="mt-1.5 text-sm italic leading-relaxed text-slate-300">
                      &ldquo;{exp.keyLearning}&rdquo;
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

export default function ExperienceTimeline() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          eyebrow="Internship Experience"
          title={
            <>
              WHERE I&apos;VE <span className="text-gradient">WORKED</span>
            </>
          }
          subtitle="Three internships across financial analysis and data operations. Expand a role to see responsibilities and tools."
        />

        <div className="space-y-5">
          {EXPERIENCE.map((exp, i) => (
            <ExperienceCard
              key={exp.role + i}
              exp={exp}
              index={i}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
