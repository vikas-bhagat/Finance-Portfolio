import Reveal from "./Reveal";
import { SITE, SOCIALS } from "@/data/site";

export default function Contact() {
  const details = [
    { label: "Name", value: SITE.name },
    { label: "Location", value: SITE.location },
    { label: "Email", value: SITE.email, href: SOCIALS.email },
    { label: "Phone", value: SITE.phone, href: SOCIALS.phone },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/vikas-bhagat-",
      href: SOCIALS.linkedin,
    },
  ];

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
            Open to finance internships and analyst opportunities. Let&apos;s
            connect.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a href={SOCIALS.email} className="btn-primary group">
               EMAIL ME
            </a>
            <a
              href={SOCIALS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              in LINKEDIN 
            </a>
            <a href={SOCIALS.phone} className="btn-secondary">
               CALL
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.28}>
          <div className="mx-auto mt-12 grid max-w-2xl gap-3 text-left sm:grid-cols-2">
            {details.map((d) => {
              const content = (
                <>
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500">
                    {d.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-200 transition-colors group-hover:text-accent">
                    {d.value}
                  </p>
                </>
              );
              const className =
                "glass group rounded-2xl px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40";
              if (d.href) {
                const external = d.href.startsWith("http");
                return (
                  <a
                    key={d.label}
                    href={d.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className={className}
                  >
                    {content}
                  </a>
                );
              }
              return (
                <div key={d.label} className={className}>
                  {content}
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="mt-14 font-mono text-[10px] uppercase tracking-[0.3em] text-slate-600">
            FINANCE <span className="text-accent"></span> FINANCIAL ANALYSIS{" "}
            <span className="text-accent"></span> DATA ANALYTICS
          </p>
        </Reveal>
      </div>
    </section>
  );
}
