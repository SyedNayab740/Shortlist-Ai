import type { CSSProperties } from "react";
import {
  CheckCircle2,
  FileText,
  LineChart,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

const checks = [
  "Rewrite 5 bullets with stronger proof",
  "Add role keywords where they fit naturally",
  "Lead with the strongest achievement",
];

const scoreCards = [
  {
    label: "Profile score",
    value: "Clear",
    icon: Sparkles,
    className:
      "right-3 top-4 lg:-right-3 bg-fuchsia-400/20 border-fuchsia-100/35",
    style: {
      "--float-y": "-18px",
      "--float-rotate": "2deg",
      animationDelay: "-1.4s",
    } as CSSProperties,
  },
  {
    label: "Fixes ready",
    value: "Focused",
    icon: Zap,
    className:
      "right-16 -bottom-24 bg-sky-300/18 border-sky-100/35",
    style: {
      "--float-y": "-16px",
      "--float-rotate": "1deg",
      animationDelay: "-2.1s",
    } as CSSProperties,
  },
];

export function ProductPreview() {
  return (
    <div className="relative mx-auto w-full max-w-2xl pt-8 lg:pt-0">
      <div className="absolute inset-6 rounded-full bg-gradient-to-r from-fuchsia-500/30 via-violet-500/20 to-sky-400/30 blur-3xl animate-shortlist-pulse" />
      <div className="absolute inset-x-8 top-16 h-28 rounded-full bg-white/10 blur-2xl" />

      {scoreCards.map((card) => (
        <div
          key={card.label}
          style={card.style}
          className={`animate-shortlist-float absolute z-30 hidden w-44 rounded-2xl border p-4 shadow-[0_24px_80px_rgba(0,0,0,0.45)] ring-1 ring-white/10 backdrop-blur-2xl lg:block ${card.className}`}
        >
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-white/85">
              {card.label}
            </span>
            <span className="grid h-8 w-8 place-items-center rounded-md bg-white/12 text-white">
              <card.icon className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-semibold text-white">
            {card.value}
          </p>
        </div>
      ))}

      <div className="relative rounded-[1.35rem] border border-white/18 bg-white/[0.08] p-2 shadow-[0_34px_120px_rgba(20,10,80,0.55)] backdrop-blur-2xl">
        <div className="rounded-[1.05rem] border border-white/14 bg-[#080b18]/82 shadow-2xl shadow-black/40 backdrop-blur-2xl ring-1 ring-white/10">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-400 shadow-lg shadow-rose-400/30" />
              <span className="h-3 w-3 rounded-full bg-amber-300 shadow-lg shadow-amber-300/30" />
              <span className="h-3 w-3 rounded-full bg-sky-300 shadow-lg shadow-sky-300/30" />
            </div>
            <div className="hidden rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-medium text-zinc-300 sm:block">
              private resume review
            </div>
          </div>

          <div className="relative overflow-hidden p-4 sm:p-5">
            <div className="animate-shortlist-scan pointer-events-none absolute left-5 right-5 top-10 z-10 h-16 rounded-full bg-gradient-to-b from-sky-300/0 via-sky-300/18 to-sky-300/0 blur-sm" />
            <div className="grid gap-4 lg:grid-cols-[0.88fr_1.12fr]">
              <div className="rounded-xl border border-white/12 bg-white/[0.06] p-4 shadow-xl shadow-black/20 backdrop-blur-xl">
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-lg bg-gradient-to-br from-sky-300/25 to-violet-400/15 text-sky-100 ring-1 ring-white/10">
                    <FileText className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Product Manager Resume
                    </p>
                    <p className="text-xs text-zinc-500">
                      private resume review
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  {[
                    ["Proof of impact", 82, "from-fuchsia-300 to-violet-300", "Needs proof"],
                    ["Job match", 88, "from-sky-300 to-cyan-200", "Strong"],
                    ["Clarity", 78, "from-violet-300 to-sky-300", "Clear"],
                  ].map(([label, width, gradient, status]) => (
                    <div key={label as string}>
                      <div className="mb-2 flex items-center justify-between text-xs">
                        <span className="text-zinc-400">{label}</span>
                        <span className="font-semibold text-white">
                          {status}
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-white/8">
                        <div
                          className={`h-2.5 rounded-full bg-gradient-to-r ${gradient}`}
                          style={{ width: `${width}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-xl border border-fuchsia-200/16 bg-gradient-to-br from-fuchsia-300/12 to-sky-300/8 p-4">
                  <p className="text-xs font-medium text-fuchsia-100">
                    Recruiter clarity
                  </p>
                  <div className="mt-3 flex items-end justify-between">
                    <p className="text-4xl font-semibold text-white">Ready</p>
                    <LineChart className="mb-2 h-6 w-6 text-sky-200" />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-xl border border-white/12 bg-white/[0.06] p-4 shadow-xl shadow-black/20 backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-white">
                      Score breakdown
                    </p>
                    <Sparkles className="h-5 w-5 text-fuchsia-200" />
                  </div>
                  <div className="mt-5 grid grid-cols-3 gap-2">
                    {["Recruiter", "Impact", "Match"].map((label, index) => (
                      <div
                        key={label}
                        className="rounded-lg border border-white/8 bg-white/[0.06] p-3"
                      >
                        <p className="text-xs text-zinc-500">{label}</p>
                        <p className="mt-2 text-2xl font-semibold text-white">
                          {["Clear", "Proof", "Fit"][index]}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-white/12 bg-white/[0.06] p-4 shadow-xl shadow-black/20 backdrop-blur-xl">
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <ShieldCheck className="h-4 w-4 text-sky-300" />
                    Priority fixes
                  </div>
                  <div className="mt-4 space-y-3">
                    {checks.map((check) => (
                      <div key={check} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
                        <span className="text-sm leading-5 text-zinc-300">
                          {check}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-sky-200/16 bg-sky-300/10 p-4 shadow-xl shadow-sky-950/20 backdrop-blur-xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-200">
                    Next best action
                  </p>
                  <p className="mt-3 text-sm leading-6 text-white">
                    Strengthen your top bullet with scope, metric, and a clear
                    outcome.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
