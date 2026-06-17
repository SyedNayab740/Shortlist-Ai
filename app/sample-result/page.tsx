import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Sample Resume Score",
  description:
    "See a sample Shortlist AI resume score, before and after improvements, keyword gaps, and top fixes.",
  alternates: { canonical: "/sample-result" },
};

const beforeBullets = [
  "Responsible for product onboarding and user research.",
  "Worked with engineering team on feature improvements.",
  "Helped improve activation and support workflows.",
];

const afterBullets = [
  "Led onboarding redesign that improved activation by 22% across 18,000 users.",
  "Prioritized roadmap fixes with engineering, reducing support tickets by 31% in 8 weeks.",
  "Converted user research into 6 product experiments that increased trial-to-paid conversion.",
];

const scoreCards = [
  { label: "Before score", value: "61", tone: "text-zinc-300" },
  { label: "After score", value: "86", tone: "text-sky-200" },
  { label: "Score lift", value: "+25", tone: "text-fuchsia-200" },
];

const fixes = [
  "Add measurable proof to the strongest bullets.",
  "Use role keywords naturally: roadmap, activation, prioritization.",
  "Make outcomes visible in the first half of the resume.",
];

export default function SampleResultPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050510] text-white">
      <SiteHeader />
      <section className="relative border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(168,85,247,0.34),transparent_31%),radial-gradient(circle_at_82%_18%,rgba(14,165,233,0.28),transparent_30%),radial-gradient(circle_at_50%_70%,rgba(99,102,241,0.24),transparent_36%),linear-gradient(135deg,#050510_0%,#080817_44%,#050814_100%)]" />
        <div className="absolute left-1/2 top-20 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-fuchsia-500/20 blur-3xl animate-shortlist-pulse" />
        <div className="absolute -right-32 top-28 h-[30rem] w-[30rem] rounded-full bg-sky-400/20 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:64px_64px] opacity-[0.16]" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm text-zinc-100 shadow-2xl shadow-fuchsia-950/30 backdrop-blur-xl">
              <Sparkles className="h-4 w-4 text-fuchsia-200" />
              Sample resume score
            </div>
            <h1 className="mt-7 text-4xl font-semibold leading-tight text-white sm:text-6xl">
              See how Shortlist AI turns a weak profile into a stronger one.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
              This sample shows the score, the gaps, and the exact kind of
              improvements a job seeker can make before applying.
            </p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {scoreCards.map((card) => (
              <div
                key={card.label}
                className="rounded-2xl border border-white/12 bg-white/[0.08] p-6 shadow-2xl shadow-black/20 backdrop-blur-2xl"
              >
                <p className="text-sm text-zinc-400">{card.label}</p>
                <p className={`mt-3 text-5xl font-semibold ${card.tone}`}>
                  {card.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            <article className="rounded-2xl border border-white/12 bg-white/[0.07] p-6 shadow-2xl shadow-black/20 backdrop-blur-2xl">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-zinc-300" />
                <h2 className="text-xl font-semibold text-white">Before</h2>
              </div>
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                The original bullets describe responsibilities, but they do not
                show scale, outcome, or business impact.
              </p>
              <div className="mt-5 space-y-3">
                {beforeBullets.map((bullet) => (
                  <p
                    key={bullet}
                    className="rounded-lg border border-white/10 bg-white/[0.04] p-3 text-sm leading-6 text-zinc-300"
                  >
                    {bullet}
                  </p>
                ))}
              </div>
            </article>

            <article className="rounded-2xl border border-fuchsia-200/20 bg-white/[0.09] p-6 shadow-2xl shadow-violet-950/25 backdrop-blur-2xl">
              <div className="flex items-center gap-3">
                <TrendingUp className="h-5 w-5 text-fuchsia-200" />
                <h2 className="text-xl font-semibold text-white">After</h2>
              </div>
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                The improved version adds proof, scope, and recruiter-friendly
                keywords without sounding stuffed or fake.
              </p>
              <div className="mt-5 space-y-3">
                {afterBullets.map((bullet) => (
                  <p
                    key={bullet}
                    className="rounded-lg border border-sky-200/15 bg-sky-300/8 p-3 text-sm leading-6 text-sky-100"
                  >
                    {bullet}
                  </p>
                ))}
              </div>
            </article>
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
            <section className="rounded-2xl border border-white/12 bg-white/[0.07] p-6 shadow-2xl shadow-black/20 backdrop-blur-2xl">
              <h2 className="flex items-center gap-2 text-xl font-semibold text-white">
                <Target className="h-5 w-5 text-sky-200" />
                Keyword gaps
              </h2>
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                Missing terms for a Product Manager resume:
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["roadmap", "activation", "prioritization", "experiments"].map(
                  (keyword) => (
                    <span
                      key={keyword}
                      className="rounded-md border border-fuchsia-200/20 bg-fuchsia-300/10 px-3 py-2 text-sm text-fuchsia-100"
                    >
                      {keyword}
                    </span>
                  ),
                )}
              </div>
            </section>

            <section className="rounded-2xl border border-white/12 bg-white/[0.07] p-6 shadow-2xl shadow-black/20 backdrop-blur-2xl">
              <h2 className="flex items-center gap-2 text-xl font-semibold text-white">
                <CheckCircle2 className="h-5 w-5 text-sky-200" />
                Top fixes
              </h2>
              <div className="mt-5 space-y-3">
                {fixes.map((fix) => (
                  <p key={fix} className="text-sm leading-6 text-zinc-300">
                    {fix}
                  </p>
                ))}
              </div>
            </section>
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/upload"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-gradient-to-r from-fuchsia-400 via-violet-400 to-sky-300 px-6 text-sm font-semibold text-white shadow-2xl shadow-violet-950/40 transition hover:-translate-y-0.5 hover:shadow-fuchsia-500/25"
            >
              Check My Resume
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex h-12 items-center justify-center rounded-md border border-white/14 bg-white/8 px-6 text-sm font-semibold text-white transition hover:border-white/24 hover:bg-white/12"
            >
              View plans
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
