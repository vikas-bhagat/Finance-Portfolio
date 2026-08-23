import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";
import { PROJECTS } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Selected Work"
          title={
            <>
              PROJECTS THAT <span className="text-gradient">SHIP VALUE</span>
            </>
          }
          subtitle="Finance problems, solved with data tooling and shipped as working products."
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
