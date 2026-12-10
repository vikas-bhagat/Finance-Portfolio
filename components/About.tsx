import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { Stagger, StaggerItem } from "./Reveal";
import TiltCard from "./TiltCard";
import { SITE } from "@/data/site";

const PILLARS = [
  {
    icon: "",
    title: "FINANCE",
    color: "#34d399",
    items: [
      "Financial Statement Analysis",
      "Financial Modelling",
      "Company Valuation",
      "Equity Research",
    ],
  },
  {
    icon: "",
    title: "FINANCIAL ANALYSIS",
    color: "#38bdf8",
    items: [
      "Ratio Analysis",
      "Cash Flow Analysis",
      "Financial Reporting",
      "Forecasting",
    ],
  },
  {
    icon: "",
    title: "DATA & TOOLS",
    color: "#a78bfa",
    items: ["MS Excel", "Power BI", "Basic SQL", "Data Analytics"],
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="About Me"
          title={
            <>
              BEYOND THE <span className="text-gradient">NUMBERS</span>
            </>
          }
          subtitle="Understanding businesses through financial analysis, valuation and data-driven insights."
        />

        <Reveal className="max-w-3xl">
          <blockquote className="glass group relative overflow-hidden rounded-3xl border-white/10 p-8 text-lg leading-relaxed text-slate-300 shadow-card md:p-10">
            <span
              aria-hidden
              className="absolute -top-5 left-8 font-display text-7xl leading-none text-accent/30"
            >
              &ldquo;
            </span>
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
            />
            <div className="relative space-y-4">
              <p>
                I am currently pursuing{" "}
                <span className="font-semibold text-white">PGDM in Finance</span>{" "}
                at Kohinoor Management School, Mumbai, and have completed my
                Bachelor of Computer Applications (BCA).
              </p>
              <p>
                I have experience in financial analysis and data operations
                through three internships. My interests include financial
                statement analysis, financial modelling, company valuation,
                equity research and data analytics.
              </p>
              <p>
                I enjoy understanding business performance through financial data
                and analytical tools. I am continuously developing my finance and
                analytical skills.
              </p>
            </div>
            <div
              aria-hidden
              className="mt-6 h-px w-24 bg-gradient-to-r from-accent/70 to-transparent"
            />
          </blockquote>
        </Reveal>

        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <StaggerItem key={pillar.title}>
              <TiltCard intensity={6} className="h-full rounded-3xl">
                <div className="glass group flex h-full flex-col rounded-3xl p-8 transition-all duration-500 hover:-translate-y-2 hover:border-white/20 hover:shadow-card">
                  <div
                    className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl text-2xl transition-transform duration-500 group-hover:scale-110"
                    style={{
                      background: `linear-gradient(135deg, ${pillar.color}26, transparent)`,
                      border: `1px solid ${pillar.color}40`,
                    }}
                  >
                    {pillar.icon}
                  </div>
                  <h3
                    className="font-display text-lg font-bold tracking-wide"
                    style={{ color: pillar.color }}
                  >
                    {pillar.title}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {pillar.items.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center gap-3 text-sm text-slate-300"
                      >
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-125"
                          style={{ backgroundColor: pillar.color }}
                        />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.15}>
          <p className="mt-8 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500">
            Based in {SITE.location}  Open to finance internships &amp; analyst
            roles
          </p>
        </Reveal>
      </div>
    </section>
  );
}
