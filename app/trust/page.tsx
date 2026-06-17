import type { Metadata } from "next";
import { Eye, FileCheck2, LockKeyhole, Timer } from "lucide-react";
import { BrandBackground } from "@/components/brand-background";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Trust Center",
  description:
    "How Shortlist AI protects resume privacy, keeps feedback clear, and helps job seekers apply with confidence.",
  alternates: { canonical: "/trust" },
};

const controls = [
  {
    icon: LockKeyhole,
    title: "Private by design",
    copy: "Your resume is career-sensitive. Shortlist AI is built to review it carefully and avoid unnecessary tracking.",
  },
  {
    icon: FileCheck2,
    title: "Clear, explainable feedback",
    copy: "Every score comes with practical reasons and next steps, so you know exactly how to improve your profile.",
  },
  {
    icon: Timer,
    title: "Fast enough to use before applying",
    copy: "Get focused feedback in moments, not days, so you can improve while the opportunity is still fresh.",
  },
  {
    icon: Eye,
    title: "No guesswork",
    copy: "See what is working, what may be holding you back, and what to fix before sending another application.",
  },
];

const promises = [
  "We focus on resume quality, LinkedIn clarity, cover letters, and interview readiness.",
  "We do not send resume text, file names, or personal details to analytics.",
  "We keep recommendations practical, specific, and easy to act on.",
  "We help you apply with more confidence, not more confusion.",
  "We treat career data as private and high stakes.",
  "We keep the experience direct, fast, and free from spam.",
];

export default function TrustPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050510] text-white">
      <BrandBackground />
      <SiteHeader />
      <section className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">
              Trust center
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              Built for private, high-stakes career decisions.
            </h1>
          </div>
          <p className="text-lg leading-8 text-zinc-300">
            Your profile represents your experience, goals, and next move.
            Shortlist AI helps you improve it quickly while keeping the review
            clear, focused, and privacy-conscious.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {controls.map((control) => (
            <article
              key={control.title}
              className="rounded-xl border border-white/12 bg-white/[0.07] p-6 shadow-2xl shadow-black/20 backdrop-blur-2xl"
            >
              <control.icon className="h-6 w-6 text-sky-300" />
              <h2 className="mt-5 text-lg font-semibold text-white">
                {control.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                {control.copy}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-5 rounded-xl border border-white/12 bg-white/[0.07] p-6 shadow-2xl shadow-violet-950/20 backdrop-blur-2xl">
          <h2 className="text-xl font-semibold text-white">
            What you can expect
          </h2>
          <div className="mt-5 grid gap-3 text-sm leading-6 text-zinc-300 md:grid-cols-2">
            {promises.map((item) => (
              <p key={item} className="rounded-lg border border-white/10 bg-white/[0.05] p-3">
                {item}
              </p>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
