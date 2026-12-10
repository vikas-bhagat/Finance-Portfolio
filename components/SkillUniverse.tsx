import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { Stagger, StaggerItem } from "./Reveal";
import TiltCard from "./TiltCard";
import { SKILL_GROUPS } from "@/data/skills";

export default function SkillUniverse() {
  return (
    <section id="skills" className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Skills"
          title={
            <>
              A FINANCE-FIRST <span className="text-gradient">TOOLKIT</span>
            </>
          }
          subtitle="Finance and financial analysis at the core, with data analytics as a supporting strength."
          align="center"
        />

        <Reveal>
          <div className="mx-auto mb-10 flex max-w-2xl flex-wrap items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
            <span className="chip !text-accent">Financial Analysis</span>
            <span className="text-slate-700"></span>
            <span className="chip !text-slate-300">Valuation &amp; Modelling</span>
            <span className="text-slate-700"></span>
            <span className="chip !text-slate-300">Data Analytics</span>
          </div>
        </Reveal>

        <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <StaggerItem key={group.title} className="h-full">
              <TiltCard intensity={5} className="h-full rounded-3xl">
                <div className="glass group flex h-full flex-col rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-white/20 hover:shadow-card md:p-7">
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-xl transition-transform duration-500 group-hover:scale-110"
                      style={{
                        background: `linear-gradient(135deg, ${group.color}26, transparent)`,
                        border: `1px solid ${group.color}40`,
                      }}
                    >
                      {group.icon}
                    </span>
                    <h3
                      className="font-display text-base font-bold tracking-wide md:text-lg"
                      style={{ color: group.color }}
                    >
                      {group.title}
                    </h3>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-medium text-slate-300 transition-colors duration-300 hover:border-accent/40 hover:text-accent"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
