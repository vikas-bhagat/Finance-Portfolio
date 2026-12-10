import TiltCard from "./TiltCard";
import ProjectPreview from "./ProjectPreview";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export default function ProjectCard({ project }: { project: Project }) {
  const ongoing = project.status === "Ongoing";

  return (
    <TiltCard intensity={3} glare={false} className="rounded-3xl">
      <article className="glass group overflow-hidden rounded-3xl shadow-card transition-colors duration-500 hover:border-white/20">
        <div className="flex flex-col lg:flex-row">
          <ProjectPreview kind={project.preview} num={project.num} />

          <div className="flex-1 p-7 md:p-9">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-sm font-bold tracking-widest text-accent">
                  {project.num}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold text-white transition-colors duration-300 group-hover:text-accent md:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-slate-400">
                    {project.company}
                  </p>
                </div>
              </div>

              <span
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest",
                  ongoing
                    ? "bg-amber-400/10 text-amber-300"
                    : "bg-emerald-400/10 text-emerald-400"
                )}
              >
                <span className="relative flex h-1.5 w-1.5">
                  {ongoing && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-300 opacity-70" />
                  )}
                  <span
                    className={cn(
                      "relative inline-flex h-1.5 w-1.5 rounded-full",
                      ongoing ? "bg-amber-300" : "bg-emerald-400"
                    )}
                  />
                </span>
                {project.status}
              </span>
            </div>

            <p className="mt-4 text-sm text-slate-500">{project.tagline}</p>

            <div className="mt-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
              <span className="text-accent"></span>
              {project.duration}
            </div>

            {/* tools */}
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tools.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>

            {/* description */}
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
                Scope &amp; Workstreams
              </p>
              <ul className="space-y-2.5">
                {project.description.map((d, i) => (
                  <li
                    key={i}
                    className="flex gap-3 text-sm leading-relaxed text-slate-300"
                  >
                    <span className="font-mono text-xs font-bold text-violet-glow">
                      0{i + 1}
                    </span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            {ongoing && (
              <div className="mt-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-amber-300/90">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                Ongoing  -  actively in progress
              </div>
            )}
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
