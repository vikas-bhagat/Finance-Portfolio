"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { SKILLS, type Skill } from "@/data/skills";
import { SITE } from "@/data/site";

const RING_CONFIG = [
  { ring: 1 as const, radius: 150, duration: "44s", offset: 0 },
  { ring: 2 as const, radius: 232, duration: "66s", offset: 36 },
];

function OrbitChip({
  skill,
  angle,
  isActive,
  onActivate,
}: {
  skill: Skill;
  angle: number;
  isActive: boolean;
  onActivate: () => void;
}) {
  return (
    <div
      className="orbit-item"
      style={
        {
          "--item-angle": `${angle}deg`,
          "--radius": `var(--ring-radius)`,
        } as React.CSSProperties
      }
    >
      <div className="orbit-center">
        <div className="orbit-chip">
        <button
          onClick={onActivate}
          onMouseEnter={onActivate}
          aria-label={`Skill: ${skill.name}`}
          className="group relative block"
        >
          <span
            className="glass flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 font-display text-[11px] font-bold tracking-wide transition-all duration-300 group-hover:scale-110 group-hover:border-white/30 md:text-xs"
            style={{
              color: skill.color,
              boxShadow: isActive ? `0 0 24px -6px ${skill.color}` : undefined,
              borderColor: isActive ? `${skill.color}66` : undefined,
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: skill.color }}
            />
            {skill.name}
          </span>

          {/* hover tooltip (desktop) */}
          <span className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-3 hidden w-52 -translate-x-1/2 rounded-2xl glass-strong p-3.5 text-left opacity-0 shadow-card transition-all duration-300 group-hover:-translate-y-1 group-hover:opacity-100 lg:block">
            <p className="font-display text-sm font-bold" style={{ color: skill.color }}>
              {skill.name}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              {skill.blurb}
            </p>
            <p className="mt-2 font-mono text-[9px] uppercase tracking-wider text-accent">
              ▸ {skill.project}
            </p>
          </span>
        </button>
        </div>
      </div>
    </div>
  );
}

export default function SkillUniverse() {
  const [active, setActive] = useState<Skill>(SKILLS[0]);
  const activeSkill = SKILLS.find((s) => s.name === active.name) ?? SKILLS[0];

  return (
    <section id="skills" className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Skill Universe"
          title={
            <>
              MY TOOLKIT IN <span className="text-gradient">ORBIT</span>
            </>
          }
          subtitle="Hover or tap any node — every skill connects back to real project work."
          align="center"
        />

        <Reveal>
          {/* orbital diagram */}
          <div className="relative mx-auto flex h-[420px] w-full origin-center scale-[0.62] items-center justify-center sm:h-[500px] sm:scale-75 lg:h-[600px] lg:scale-100">
            {RING_CONFIG.map(({ ring, radius, duration, offset }) => (
              <div
                key={ring}
                aria-hidden={false}
                className="orbit-ring"
                style={
                  {
                    width: radius * 2,
                    height: radius * 2,
                    "--orbit-duration": duration,
                    "--ring-radius": `${radius}px`,
                  } as React.CSSProperties
                }
              >
                {SKILLS.filter((s) => s.ring === ring).map((skill, i) => (
                  <OrbitChip
                    key={skill.name}
                    skill={skill}
                    angle={offset + i * (360 / SKILLS.filter((s) => s.ring === ring).length)}
                    isActive={activeSkill.name === skill.name}
                    onActivate={() => setActive(skill)}
                  />
                ))}
              </div>
            ))}

            {/* center core */}
            <button
              onClick={() => setActive(SKILLS[0])}
              className="group relative z-10 flex h-28 w-28 items-center justify-center rounded-full border border-accent/40 bg-base-900 shadow-glow-blue md:h-32 md:w-32"
            >
              <span className="absolute inset-0 animate-ping rounded-full border border-accent/25 [animation-duration:2.6s]" />
              <span className="absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.18),transparent_70%)] blur-md" />
              <span className="text-center font-display text-xl font-bold leading-tight text-white md:text-2xl">
                VIKAS
                <span className="block font-mono text-[9px] font-normal uppercase tracking-[0.3em] text-accent">
                  CORE
                </span>
              </span>
            </button>
          </div>

          {/* active detail panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSkill.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="glass mx-auto mt-6 flex max-w-xl flex-col items-center gap-2 rounded-3xl px-8 py-6 text-center shadow-card sm:flex-row sm:text-left"
            >
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-display text-lg font-bold"
                style={{
                  color: activeSkill.color,
                  background: `${activeSkill.color}14`,
                  border: `1px solid ${activeSkill.color}40`,
                }}
              >
                {activeSkill.name.slice(0, 2).toUpperCase()}
              </span>
              <div>
                <p className="font-display text-lg font-bold text-white">
                  {activeSkill.name}
                </p>
                <p className="mt-0.5 text-sm text-slate-400">
                  {activeSkill.blurb}
                </p>
                <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  Related ▸ {activeSkill.project}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
