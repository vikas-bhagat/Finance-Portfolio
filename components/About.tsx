import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { Stagger, StaggerItem } from "./Reveal";
import TiltCard from "./TiltCard";

const PILLARS = [
  {
    icon: "💰",
    title: "FINANCE",
    color: "#34d399",
    items: [
      "Financial Analysis",
      "Accounting",
      "Financial Statements",
      "Business Analysis",
    ],
  },
  {
    icon: "📊",
    title: "DATA",
    color: "#38bdf8",
    items: ["Advanced Excel", "Power BI", "Tableau", "SQL"],
  },
  {
    icon: "💻",
    title: "TECHNOLOGY",
    color: "#a78bfa",
    items: ["Python", "Streamlit", "Flask", "Automation"],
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
              WHO IS <span className="text-gradient">VIKAS?</span>
            </>
          }
        />

        <Reveal className="max-w-3xl">
          <blockquote className="glass relative rounded-3xl p-8 text-lg leading-relaxed text-slate-300 shadow-card md:p-10">
            <span
              aria-hidden
              className="absolute -top-5 left-8 font-display text-7xl leading-none text-accent/30"
            >
              &ldquo;
            </span>
            {`I am a PGDM Finance student with a background in Computer Applications. I am interested in combining financial knowledge, data analytics and technology to solve real-world business problems.`}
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
                    className="font-display text-xl font-bold tracking-wide"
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
      </div>
    </section>
  );
}
