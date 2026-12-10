import Sparkline from "@/lib/Sparkline";

const BARS = [42, 68, 55, 80, 62, 90, 74];

export default function ProjectPreview({
  kind,
  num,
}: {
  kind: "valuation" | "financials";
  num: string;
}) {
  return (
    <div className="relative flex h-64 items-center justify-center overflow-hidden border-b border-white/10 bg-gradient-to-br from-base-850 via-base-900 to-base-950 p-8 lg:h-auto lg:w-[46%] lg:shrink-0 lg:border-b-0 lg:border-r">
      {/* watermark */}
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-7 -left-3 select-none font-display text-[9rem] font-bold leading-none text-white/[0.035]"
      >
        {num}
      </span>
      <div
        aria-hidden
        className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_70%_20%,rgba(56,189,248,0.14),transparent_55%)]"
      />

      {/* abstract model mock  -  conceptual only, no fabricated figures */}
      <div className="glass-strong relative w-full max-w-xs rounded-2xl p-4 shadow-card">
        <div className="mb-3 flex gap-1.5">
          {["#f87171", "#facc15", "#34d399"].map((c) => (
            <span
              key={c}
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: c }}
            />
          ))}
          <span className="ml-auto font-mono text-[9px] uppercase tracking-widest text-slate-500">
            {kind === "valuation" ? "FINANCIAL MODEL" : "POWER BI"}
          </span>
        </div>

        {kind === "valuation" && (
          <>
            <p className="font-mono text-[9px] uppercase tracking-widest text-slate-500">
              VALUATION WORKFLOW
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {["3-STATEMENT", "DCF", "WACC", "SOTP"].map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-accent/20 bg-accent/[0.06] px-1.5 py-0.5 font-mono text-[8px] tracking-wider text-accent"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-3">
              <Sparkline
                data={[30, 36, 34, 42, 40, 48, 47, 55, 58, 64]}
                width={264}
                height={34}
                stroke="#38bdf8"
              />
            </div>
            <div className="mt-3 space-y-2">
              {["Revenue", "Profitability", "Free cash flow"].map((r, i) => (
                <div key={r} className="flex items-center gap-2">
                  <span className="w-20 font-mono text-[8px] uppercase tracking-wider text-slate-500">
                    {r}
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-accent-deep to-accent"
                      style={{ width: `${[82, 68, 74][i]}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 font-mono text-[8px] uppercase tracking-wider text-slate-500">
              EXCEL  INTEGRATED MODEL
            </p>
          </>
        )}

        {kind === "financials" && (
          <>
            <p className="font-mono text-[9px] uppercase tracking-widest text-slate-500">
              FY22  -  FY26
            </p>
            <div className="mt-4 flex h-16 items-end gap-1.5">
              {BARS.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-accent/25 to-accent/90 transition-all duration-300 hover:from-accent hover:to-violet-glow"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {["Profitability", "Liquidity", "Leverage"].map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[8px] tracking-wider text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>
            <p className="mt-3 font-mono text-[8px] uppercase tracking-wider text-slate-500">
              REVENUE  EBITDA  PAT  CASH FLOW
            </p>
          </>
        )}
      </div>
    </div>
  );
}
