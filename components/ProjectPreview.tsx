import Sparkline from "@/lib/Sparkline";

const BARS = [42, 68, 55, 80, 62, 90, 74];

export default function ProjectPreview({
  kind,
  num,
}: {
  kind: "stock" | "sales" | "banking";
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

      {/* abstract dashboard mock */}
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
            {kind === "stock" ? "ML SIGNAL" : kind === "sales" ? "PBI · DAX" : "TABLEAU"}
          </span>
        </div>

        {kind === "stock" && (
          <>
            <div className="flex items-end justify-between">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-widest text-slate-500">
                  NIFTY · RELIANCE
                </p>
                <p className="font-display text-xl font-bold text-white">
                  ₹2,931.40{" "}
                  <span className="text-xs font-semibold text-emerald-400">
                    +1.24%
                  </span>
                </p>
              </div>
              <Sparkline data={[30, 36, 33, 41, 39, 47, 44, 52, 50, 58]} width={92} height={34} stroke="#34d399" />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                ["RSI", "61.2"],
                ["VOL σ", "18.4%"],
                ["ML ↑", "72%"],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="rounded-lg border border-white/5 bg-white/[0.03] px-2 py-1.5"
                >
                  <p className="font-mono text-[8px] uppercase tracking-wider text-slate-500">
                    {k}
                  </p>
                  <p className="font-display text-xs font-bold text-accent">{v}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {kind === "sales" && (
          <>
            <div className="flex items-end justify-between">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-widest text-slate-500">
                  REVENUE YTD
                </p>
                <p className="font-display text-xl font-bold text-white">
                  ₹12.4M{" "}
                  <span className="text-xs font-semibold text-emerald-400">
                    +18%
                  </span>
                </p>
              </div>
              <Sparkline data={[20, 28, 26, 38, 44, 41, 56, 62]} width={92} height={34} stroke="#38bdf8" />
            </div>
            <div className="mt-4 space-y-2">
              {["NORTH", "WEST", "SOUTH", "EAST"].map((r, i) => (
                <div key={r} className="flex items-center gap-2">
                  <span className="w-10 font-mono text-[8px] tracking-wider text-slate-500">
                    {r}
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-accent-deep to-accent"
                      style={{ width: `${[86, 72, 58, 41][i]}%` }}
                    />
                  </div>
                  <span className="font-mono text-[8px] text-slate-400">
                    {[32, 27, 22, 15][i]}%
                  </span>
                </div>
              ))}
            </div>
          </>
        )}

        {kind === "banking" && (
          <>
            <div className="flex items-end justify-between">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-widest text-slate-500">
                  LOAN BOOK
                </p>
                <p className="font-display text-xl font-bold text-white">
                  ₹48.2B{" "}
                  <span className="text-xs font-semibold text-violet-glow">
                    PORTFOLIO
                  </span>
                </p>
              </div>
              <Sparkline data={[45, 42, 48, 52, 50, 57, 60, 63]} width={92} height={34} stroke="#a78bfa" />
            </div>
            <div className="mt-4 flex h-16 items-end gap-1.5">
              {BARS.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-violet-glow/30 to-violet-glow/90 transition-all duration-300 hover:from-violet-glow hover:to-accent"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <p className="mt-2 font-mono text-[8px] uppercase tracking-wider text-slate-500">
              SEGMENTS · DEPOSITS VS ADVANCES
            </p>
          </>
        )}
      </div>
    </div>
  );
}
