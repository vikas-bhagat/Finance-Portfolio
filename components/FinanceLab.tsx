"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import Sparkline from "@/lib/Sparkline";
import {
  KPIS,
  COMPANIES,
  SECTOR_PERF,
  INSIGHTS,
  DISCLAIMER,
} from "@/data/market";
import { cn } from "@/lib/utils";

const TABS = ["OVERVIEW", "COMPANY ANALYSIS", "RATIOS", "INSIGHTS"] as const;
type Tab = (typeof TABS)[number];

function ChangePill({ change }: { change: number }) {
  const up = change >= 0;
  return (
    <span
      className={cn(
        "rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold",
        up
          ? "bg-emerald-400/10 text-emerald-400"
          : "bg-red-400/10 text-red-400"
      )}
    >
      {up ? "▲" : "▼"} {Math.abs(change).toFixed(2)}%
    </span>
  );
}

function heatColor(c: number) {
  const alpha = Math.min(Math.abs(c) / 1.3, 1) * 0.28 + 0.06;
  return c >= 0
    ? `rgba(52,211,153,${alpha})`
    : `rgba(248,113,113,${alpha})`;
}

export default function FinanceLab() {
  const [tab, setTab] = useState<Tab>("OVERVIEW");
  const [selected, setSelected] = useState(COMPANIES[0].ticker);
  const company =
    COMPANIES.find((c) => c.ticker === selected) ?? COMPANIES[0];

  return (
    <section id="lab" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Vikas Finance Lab"
          title={
            <>
              A TERMINAL FOR <span className="text-gradient">MARKET THINKING</span>
            </>
          }
          subtitle="My financial-analysis workspace — KPIs, company deep-dives, ratio screens and live commentary. Static demo data, real analytical thinking."
        />

        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-base-900/80 shadow-card backdrop-blur-xl">
            {/* terminal chrome */}
            <div className="scanlines flex items-center gap-3 border-b border-white/10 bg-white/[0.03] px-5 py-3.5">
              <span className="flex gap-1.5">
                {["#f87171", "#facc15", "#34d399"].map((c) => (
                  <i key={c} className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c }} />
                ))}
              </span>
              <p className="font-mono text-[11px] tracking-wider text-slate-400">
                VIKAS FINANCE LAB <span className="text-accent">— TERMINAL v2.6</span>
              </p>
              <span className="ml-auto flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-amber-400 opacity-70" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-amber-400" />
                </span>
                <span className="text-slate-500">{DISCLAIMER}</span>
              </span>
            </div>

            {/* KPI row */}
            <div className="grid grid-cols-2 gap-px bg-white/5 lg:grid-cols-4">
              {KPIS.map((kpi) => {
                const up = kpi.change >= 0;
                return (
                  <div
                    key={kpi.label}
                    className="group relative bg-base-900 p-5 transition-colors duration-300 hover:bg-white/[0.03]"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500 transition-colors group-hover:text-accent">
                      {kpi.label}
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <p className="kpi-value">{kpi.value}</p>
                      <ChangePill change={kpi.change} />
                    </div>
                    <div className="mt-2 opacity-80">
                      <Sparkline
                        data={kpi.spark}
                        width={140}
                        height={34}
                        stroke={up ? "#34d399" : "#f87171"}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* tabs */}
            <div className="flex gap-1 overflow-x-auto border-y border-white/10 bg-white/[0.02] px-4 py-2.5">
              {TABS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={cn(
                    "whitespace-nowrap rounded-full px-4 py-1.5 font-mono text-[11px] font-semibold tracking-[0.15em] transition-all",
                    tab === t
                      ? "bg-accent/15 text-accent shadow-glow-blue"
                      : "text-slate-500 hover:bg-white/5 hover:text-slate-300"
                  )}
                >
                  {t}
                </button>
              ))}
              <span className="ml-auto hidden items-center pl-4 pr-2 font-mono text-[10px] text-slate-600 md:flex">
                LAST SYNC: TODAY · 09:15 IST
              </span>
            </div>

            {/* panels */}
            <div className="p-5 md:p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.3 }}
                >
                  {tab === "OVERVIEW" && (
                    <div>
                      <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-slate-500">
                        SECTOR HEATMAP · % CHANGE
                      </p>
                      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9">
                        {SECTOR_PERF.map((s) => (
                          <div
                            key={s.name}
                            className="rounded-xl border border-white/5 p-3 text-center transition-transform duration-300 hover:-translate-y-1"
                            style={{ backgroundColor: heatColor(s.change) }}
                          >
                            <p className="font-mono text-[9px] uppercase tracking-wider text-slate-300">
                              {s.name}
                            </p>
                            <p
                              className={cn(
                                "mt-1 font-display text-sm font-bold",
                                s.change >= 0 ? "text-emerald-300" : "text-red-300"
                              )}
                            >
                              {s.change >= 0 ? "+" : ""}
                              {s.change}%
                            </p>
                          </div>
                        ))}
                      </div>
                      <p className="mt-5 rounded-xl border border-accent/20 bg-accent/[0.05] p-4 text-sm leading-relaxed text-slate-300">
                        <span className="font-mono text-xs text-accent">MARKET INSIGHT ▸ </span>
                        Index breadth is positive with IT and Energy leading; metals
                        lag on global demand concerns. Trend remains constructive
                        above short-term moving averages.
                      </p>
                    </div>
                  )}

                  {tab === "COMPANY ANALYSIS" && (
                    <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
                      {/* table */}
                      <div className="overflow-x-auto rounded-2xl border border-white/5">
                        <table className="w-full min-w-[430px] text-left text-sm">
                          <thead>
                            <tr className="border-b border-white/10 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                              <th className="px-4 py-3">Company</th>
                              <th className="px-3 py-3">Price</th>
                              <th className="px-3 py-3">Chg</th>
                              <th className="hidden px-3 py-3 sm:table-cell">P/E</th>
                              <th className="hidden px-3 py-3 sm:table-cell">M-Cap</th>
                            </tr>
                          </thead>
                          <tbody>
                            {COMPANIES.map((c) => (
                              <tr
                                key={c.ticker}
                                onClick={() => setSelected(c.ticker)}
                                className={cn(
                                  "cursor-pointer border-b border-white/5 transition-colors last:border-0 hover:bg-white/[0.04]",
                                  selected === c.ticker && "bg-accent/[0.07]"
                                )}
                              >
                                <td className="px-4 py-3">
                                  <p className={cn("font-display font-bold", selected === c.ticker ? "text-accent" : "text-white")}>
                                    {c.ticker}
                                  </p>
                                  <p className="text-xs text-slate-500">{c.name}</p>
                                </td>
                                <td className="px-3 py-3 tabular-nums text-slate-200">
                                  ₹{c.price.toLocaleString("en-IN")}
                                </td>
                                <td className="px-3 py-3">
                                  <ChangePill change={c.change} />
                                </td>
                                <td className="hidden px-3 py-3 tabular-nums text-slate-400 sm:table-cell">
                                  {c.pe}×
                                </td>
                                <td className="hidden px-3 py-3 text-slate-400 sm:table-cell">
                                  {c.mcap}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* selected company card */}
                      <TiltCard intensity={4} className="rounded-2xl">
                        <div className="glass h-full rounded-2xl p-5">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-display text-lg font-bold text-white">
                                {company.name}
                              </p>
                              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                                {company.ticker} · {company.sector}
                              </p>
                            </div>
                            <Sparkline data={company.spark} stroke="#38bdf8" width={90} height={32} fill={false} />
                          </div>
                          <div className="mt-4 space-y-2.5">
                            {[
                              ["ROE", company.roe, "%"],
                              ["ROCE", company.roce, "%"],
                              ["EPS GROWTH", company.epsGrowth, "%"],
                            ].map(([label, val, unit]) => (
                              <div key={label as string}>
                                <div className="flex justify-between font-mono text-[10px] uppercase tracking-wider text-slate-500">
                                  <span>{label}</span>
                                  <span className="text-slate-200">
                                    {val}
                                    {unit}
                                  </span>
                                </div>
                                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/5">
                                  <div
                                    className="h-full rounded-full bg-gradient-to-r from-accent to-violet-glow"
                                    style={{ width: `${Math.min(Number(val), 100)}%` }}
                                  />
                                </div>
                              </div>
                            ))}
                            <div className="flex justify-between pt-1 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                              <span>D/E RATIO</span>
                              <span className="text-slate-200">{company.de}</span>
                            </div>
                          </div>
                        </div>
                      </TiltCard>
                    </div>
                  )}

                  {tab === "RATIOS" && (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      {COMPANIES.map((c) => (
                        <TiltCard key={c.ticker} intensity={5} className="rounded-2xl">
                          <div className="glass h-full rounded-2xl p-5">
                            <p className="font-display text-sm font-bold text-white">
                              {c.ticker}
                            </p>
                            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5">
                              {[
                                ["ROE", `${c.roe}%`, c.roe > 18],
                                ["ROCE", `${c.roce}%`, c.roce > 15],
                                ["D/E", `${c.de}`, c.de < 0.5],
                                ["EPS Δ", `+${c.epsGrowth}%`, c.epsGrowth > 12],
                              ].map(([k, v, good]) => (
                                <div key={k as string}>
                                  <p className="font-mono text-[8px] uppercase tracking-wider text-slate-600">
                                    {k}
                                  </p>
                                  <p
                                    className={cn(
                                      "font-display text-sm font-bold",
                                      good ? "text-emerald-400" : "text-amber-400"
                                    )}
                                  >
                                    {v}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </TiltCard>
                      ))}
                    </div>
                  )}

                  {tab === "INSIGHTS" && (
                    <div className="grid gap-4 md:grid-cols-2">
                      {INSIGHTS.map((ins, i) => (
                        <Reveal key={ins.title} delay={0.05 * i}>
                          <div className="glass group h-full rounded-2xl p-5 transition-all duration-300 hover:border-accent/30">
                            <p className="flex items-center gap-2 font-display font-bold text-white">
                              <span
                                className={cn(
                                  ins.tone === "up" && "text-emerald-400",
                                  ins.tone === "down" && "text-red-400",
                                  ins.tone === "flat" && "text-amber-400"
                                )}
                              >
                                {ins.tone === "up" ? "▲" : ins.tone === "down" ? "▼" : "◆"}
                              </span>
                              {ins.title}
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-slate-400">
                              {ins.body}
                            </p>
                          </div>
                        </Reveal>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="border-t border-white/10 px-5 py-3 text-center font-mono text-[9px] uppercase tracking-[0.25em] text-slate-600">
              {DISCLAIMER}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
