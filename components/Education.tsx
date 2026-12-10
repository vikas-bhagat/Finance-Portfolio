import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { Stagger, StaggerItem } from "./Reveal";
import TiltCard from "./TiltCard";
import { EDUCATION } from "@/data/education";

const ICONS = ["", ""];

export default function Education() {
  return (
    <section id="education" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow="Education"
          title={
            <>
              ACADEMIC <span className="text-gradient">FOUNDATIONS</span>
            </>
          }
        />

        <Stagger className="grid gap-6 md:grid-cols-2">
          {EDUCATION.map((edu, i) => (
            <StaggerItem key={edu.degree} className="h-full">
              <TiltCard intensity={5} className="h-full rounded-3xl">
                <article className="glass group relative h-full overflow-hidden rounded-3xl p-8 transition-all duration-500 hover:border-accent/30 hover:shadow-card">
                  <div
                    aria-hidden
                    className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.12),transparent_70%)] blur-lg"
                  />

                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-2xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      {ICONS[i]}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest ${
                        edu.status.includes("Completed")
                           ? "bg-emerald-400/10 text-emerald-400"
                          : "bg-accent/10 text-accent"
                      }`}
                    >
                      {edu.status}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold text-white">
                    {edu.degree}{" "}
                    <span className="text-gradient"> -  {edu.field}</span>
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-slate-400">
                    {edu.school}
                  </p>
                  <p className="mt-1 font-mono text-xs tracking-wider text-slate-500">
                    {edu.period}
                  </p>
                  {edu.score && (
                    <p className="mt-1 font-mono text-xs tracking-wider text-emerald-400/90">
                      Percentage: {edu.score}
                    </p>
                  )}

                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                    {edu.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex gap-2.5 text-sm leading-relaxed text-slate-300"
                      >
                        <span className="text-accent"></span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </article>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>

        {/* connecting timeline strip */}
        <Reveal delay={0.15}>
          <div className="glass mt-8 flex items-center justify-between gap-4 overflow-x-auto rounded-full px-8 py-4 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
            <span>BCA  2023-2026</span>
            <span aria-hidden className="text-accent"></span>
            <span>INTERNSHIPS  FINANCE &amp; DATA</span>
            <span aria-hidden className="text-violet-glow"></span>
            <span className="whitespace-nowrap text-white">PGDM FINANCE  2026-2028</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
