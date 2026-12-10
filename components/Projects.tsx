import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";
import { PROJECTS } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Featured Finance Projects"
          title={
            <>
              FINANCIAL ANALYSIS &amp;{" "}
              <span className="text-gradient">VALUATION</span>
            </>
          }
          subtitle="My core finance work  -  financial statement analysis, modelling and company valuation."
        />
        <div className="space-y-10 lg:space-y-14">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.id} delay={0.05}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
