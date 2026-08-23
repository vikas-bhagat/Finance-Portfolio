"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import TiltCard from "./TiltCard";
import { LinkedInIcon, GithubIcon, MailIcon } from "./SocialIcons";
import { SOCIALS, SITE } from "@/data/site";

const Hero3D = dynamic(() => import("./Hero3D"), {
  ssr: false,
  loading: () => <CssOrb />,
});

function CssOrb() {
  return (
    <div className="relative h-full w-full" aria-hidden>
      <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle_at_32%_28%,#38bdf8_0%,#0c4a6e_45%,#04050a_78%)] opacity-80 shadow-glow-blue" />
      <div className="absolute inset-[10%] rounded-full border border-dashed border-accent/25" />
      <div className="absolute -inset-2 rounded-full border border-violet-glow/15" />
    </div>
  );
}

const FLOAT_CHIPS = [
  { icon: "₹", label: "FINANCE", className: "-top-1 right-2 md:right-6", delay: "0s", color: "#34d399" },
  { icon: "📊", label: "DATA", className: "bottom-10 -left-1 md:left-2", delay: "1.4s", color: "#38bdf8" },
  { icon: "💻", label: "TECHNOLOGY", className: "bottom-24 right-0 md:-right-3", delay: "2.6s", color: "#a78bfa" },
];

function PhotoStage() {
  const [photoSrc, setPhotoSrc] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [lowPower, setLowPower] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const probe = async () => {
      for (const src of ["/profile.png", "/profile.jpg"]) {
        try {
          const res = await fetch(src, { method: "HEAD" });
          if (res.ok && !cancelled) {
            setPhotoSrc(src);
            break;
          }
        } catch {
          /* ignore */
        }
      }
      if (!cancelled) setChecked(true);
    };
    probe();
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setLowPower(
      window.innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4
    );
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[460px]">
      {/* 3D scene behind photo */}
      {!reduced && (
        <div className="absolute -inset-10 z-0 sm:-inset-14">
          <Hero3D low={lowPower} />
        </div>
      )}
      {reduced && (
        <div className="absolute -inset-4 z-0">
          <CssOrb />
        </div>
      )}

      {/* halo + rings */}
      <div className="photo-halo z-[1]" aria-hidden />
      <div
        className="absolute -inset-5 rounded-full border border-white/10 z-[1]"
        aria-hidden
      />
      <div className="photo-ring z-[1]" aria-hidden />

      {/* photo */}
      <TiltCard
        intensity={7}
        glare={false}
        className="absolute inset-[12%] z-[2] rounded-full"
      >
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.21, 0.6, 0.35, 1] }}
          className="relative h-full w-full overflow-hidden rounded-full border-2 border-white/20 bg-gradient-to-br from-base-800 to-base-950 shadow-card animate-float"
        >
          {photoSrc ? (
            <Image
              src={photoSrc}
              alt="Vikas Bhagat — profile photo"
              fill
              priority
              sizes="(max-width: 1024px) 300px, 460px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_25%,rgba(56,189,248,0.35),rgba(139,92,246,0.2)_55%,transparent)]">
              <span className="font-display text-7xl font-bold text-white/90 md:text-8xl">
                {checked ? "VB" : "…"}
              </span>
            </div>
          )}
          {/* glass reflection sweep */}
          <div
            className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-transparent to-white/10"
            aria-hidden
          />
        </motion.div>
      </TiltCard>

      {/* floating identity chips */}
      {FLOAT_CHIPS.map((chip) => (
        <motion.div
          key={chip.label}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.7 }}
          className={`absolute z-[3] ${chip.className}`}
        >
          <div
            className="glass flex items-center gap-2 rounded-full px-3.5 py-2 font-display text-[11px] font-bold tracking-widest text-white shadow-card animate-float"
            style={{ animationDelay: chip.delay }}
          >
            <span className="text-sm leading-none">{chip.icon}</span>
            <span style={{ color: chip.color }}>{chip.label}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.21, 0.6, 0.35, 1] as const },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative grid-bg flex min-h-screen items-center overflow-hidden bg-hero-radial"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 pb-28 pt-36 lg:grid-cols-[1.05fr_0.95fr] lg:pb-20 lg:pt-32">
        {/* left — intro */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item} className="mb-6 inline-flex">
            <span className="glass flex items-center gap-2.5 rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.22em] text-slate-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to opportunities · PGDM Finance &apos;28
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-5xl font-bold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            VIKAS
            <br />
            <span className="text-gradient">BHAGAT</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 font-display text-lg font-semibold text-slate-300 sm:text-xl"
          >
            Finance <span className="text-accent">×</span> Data{" "}
            <span className="text-accent">×</span> Technology
          </motion.p>

          <motion.p
            variants={item}
            className="mt-4 max-w-xl text-base leading-relaxed text-slate-400 md:text-lg"
          >
            Turning Data into Insights and Insights into Better Business
            Decisions.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap gap-4">
            <a href="#projects" className="btn-primary group">
              EXPLORE MY WORK
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
            <a href="#resume" className="btn-secondary group">
              VIEW RESUME
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-7 flex items-center gap-3">
            {[
              { label: "LinkedIn", href: SOCIALS.linkedin, Icon: LinkedInIcon },
              { label: "GitHub", href: SOCIALS.github, Icon: GithubIcon },
              { label: `Email: ${SITE.email}`, href: SOCIALS.email, Icon: MailIcon },
            ].map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="glass flex h-10 w-10 items-center justify-center rounded-full text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            ))}
            <a
              href={SOCIALS.email}
              className="ml-1 font-mono text-xs tracking-wide text-slate-500 transition-colors hover:text-accent"
            >
              vikasbhagat3011@gmail.com
            </a>
          </motion.div>
        </motion.div>

        {/* right — photo + 3D */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <PhotoStage />
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-slate-500">
          Scroll
        </span>
        <span className="flex h-9 w-6 justify-center rounded-full border border-slate-600 p-1.5">
          <motion.span
            animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="h-2 w-1 rounded-full bg-accent"
          />
        </span>
      </motion.a>
    </section>
  );
}
