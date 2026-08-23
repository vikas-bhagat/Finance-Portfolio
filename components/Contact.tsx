import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { SOCIALS } from "@/data/site";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,rgba(139,92,246,0.12),transparent_70%),radial-gradient(ellipse_50%_40%_at_50%_60%,rgba(56,189,248,0.08),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <p className="eyebrow justify-center">Contact</p>
          <h2 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
            LET&apos;S BUILD SOMETHING{" "}
            <span className="text-gradient">MEANINGFUL.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mx-auto mt-6 max-w-xl text-lg text-slate-400">
            Interested in Finance, Analytics, Business or Technology? Let&apos;s
            connect.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a href={SOCIALS.email} className="btn-primary group">
              ✉ EMAIL ME
            </a>
            <a
              href={SOCIALS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              in LINKEDIN ↗
            </a>
            <a
              href={SOCIALS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              ⌥ GITHUB ↗
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="mt-14 font-mono text-[10px] uppercase tracking-[0.3em] text-slate-600">
            FINANCE <span className="text-accent">×</span> DATA{" "}
            <span className="text-accent">×</span> TECHNOLOGY
          </p>
        </Reveal>
      </div>
    </section>
  );
}
