"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import TiltCard from "./TiltCard";
import ProjectPreview from "./ProjectPreview";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const [caseOpen, setCaseOpen] = useState(false);

  const liveHref =
    project.links.demo ?? project.links.dashboard ?? project.links.github;
  const liveLabel = project.links.label ?? "LIVE DEMO";
  const hasLive = Boolean(liveHref && liveHref !== "#");

  return (
    <TiltCard intensity={3} glare={false} className="rounded-3xl">
      <article className="glass group overflow-hidden rounded-3xl shadow-card transition-colors duration-500 hover:border-white/20">
        <div className="flex flex-col lg:flex-row">
          <ProjectPreview kind={project.preview} num={project.num} />

          <div className="flex-1 p-7 md:p-9">
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-sm font-bold tracking-widest text-accent">
                {project.num}
              </span>
              <div>
                <h3 className="font-display text-2xl font-bold text-white transition-colors duration-300 group-hover:text-accent md:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-slate-500">{project.tagline}</p>
              </div>
            </div>

            {/* tech chips */}
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>

            {/* problem / solution */}
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-red-400/15 bg-red-400/[0.04] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-red-300/80">
                  ⚡ Problem
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {project.problem}
                </p>
              </div>
              <div className="rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.04] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-emerald-300/80">
                  ✓ Solution
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* features */}
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {project.features.map((f) => (
                <span
                  key={f}
                  className="flex items-center gap-1.5 text-xs text-slate-400"
                >
                  <span className="text-accent">▹</span>
                  {f}
                </span>
              ))}
            </div>

            {/* case study */}
            <AnimatePresence initial={false}>
              {caseOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.21, 0.6, 0.35, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-6 rounded-2xl border border-violet-glow/20 bg-violet-glow/[0.05] p-5">
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.25em] text-violet-glow">
                      CASE STUDY — HOW IT WAS BUILT
                    </p>
                    <ul className="space-y-2.5">
                      {project.caseStudy.map((c, i) => (
                        <li key={i} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                          <span className="font-mono text-xs font-bold text-violet-glow">
                            0{i + 1}
                          </span>
                          {c}
                        </li>
                      ))}
                    </ul>
                    {project.metrics && (
                      <div className="mt-5 grid grid-cols-3 gap-3">
                        {project.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="glass rounded-xl px-3 py-2.5 text-center"
                          >
                            <p className="font-display text-base font-bold text-white">
                              {m.value}
                            </p>
                            <p className="mt-0.5 font-mono text-[8px] uppercase tracking-wider text-slate-500">
                              {m.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                    <ul className="mt-5 space-y-1.5 border-t border-white/10 pt-4">
                      {project.results.map((r) => (
                        <li
                          key={r}
                          className="flex items-start gap-2 text-sm text-emerald-300/90"
                        >
                          <span>✓</span>
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {hasLive && (
                <a
                  href={liveHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary !px-6 !py-3 text-xs"
                >
                  {liveLabel} ↗
                </a>
              )}
              {project.links.github && project.links.github !== "#" && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary !px-6 !py-3 text-xs"
                >
                  GITHUB ⌥
                </a>
              )}
              <button
                onClick={() => setCaseOpen((v) => !v)}
                aria-expanded={caseOpen}
                className={hasLive ? "btn-secondary !px-6 !py-3 text-xs" : "btn-primary !px-6 !py-3 text-xs"}
              >
                CASE STUDY{" "}
                <motion.span animate={{ rotate: caseOpen ? 180 : 0 }}>
                  ↓
                </motion.span>
              </button>
              {!hasLive && (
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  live links coming soon
                </span>
              )}
            </div>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
