import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { SOCIALS } from "@/data/site";
import { LinkedInIcon, GithubIcon, MailIcon } from "./SocialIcons";

export default function Resume() {
  const socials = [
    { label: "LINKEDIN", href: SOCIALS.linkedin, Icon: LinkedInIcon },
    { label: "GITHUB", href: SOCIALS.github, Icon: GithubIcon },
    { label: "EMAIL", href: SOCIALS.email, Icon: MailIcon },
  ];

  return (
    <section id="resume" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-[2rem] p-10 text-center shadow-card md:p-14">
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(56,189,248,0.14),transparent_70%)] blur-xl"
            />

            <p className="eyebrow justify-center">Resume</p>
            <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
              WANT THE{" "}
              <span className="text-gradient">TRADITIONAL VERSION?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-slate-400">
              A clean, one-page, ATS-friendly PDF — standard headings, no
              graphics, easy for recruiters and resume parsers to read.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="/resume.pdf"
                download="Vikas-Bhagat-Resume.pdf"
                className="btn-primary !px-9 !py-4 text-base"
              >
                ⬇ DOWNLOAD ATS-FRIENDLY RESUME
              </a>
            </div>

            <div className="mt-9 flex items-center justify-center gap-3 border-t border-white/10 pt-8">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={label.toLowerCase()}
                  className="glass group flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs font-semibold tracking-widest text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
                >
                  <Icon />
                  <span className="hidden sm:inline">{label}</span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
