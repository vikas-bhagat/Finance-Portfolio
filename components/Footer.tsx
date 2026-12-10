import { NAV_LINKS, SITE, SOCIALS } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 md:flex-row md:justify-between">
        <div className="text-center md:text-left">
          <p className="font-display text-lg font-bold text-white">
            vikas<span className="text-accent">.</span>bhagat
          </p>
          <p className="mt-1 max-w-xs text-xs leading-relaxed text-slate-500">
            {SITE.role} | {SITE.location}
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {NAV_LINKS.slice(1).map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {[
            ["LinkedIn", SOCIALS.linkedin],
            ["Email", SOCIALS.email],
            ["Phone", SOCIALS.phone],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") || href.startsWith("tel") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="glass flex h-9 w-9 items-center justify-center rounded-full text-[10px] font-bold text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:text-accent"
              aria-label={label}
            >
              {label.slice(0, 2).toUpperCase()}
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center gap-2 border-t border-white/5 px-6 pt-6 text-center sm:flex-row sm:justify-between">
        <p className="font-mono text-[10px] tracking-wider text-slate-600">
           {new Date().getFullYear()} VIKAS BHAGAT  -  ALL RIGHTS RESERVED
        </p>
        <p className="font-mono text-[10px] tracking-wider text-slate-600">
          NEXT.JS  TAILWIND  -  DEPLOYED ON VERCEL
        </p>
      </div>
    </footer>
  );
}
