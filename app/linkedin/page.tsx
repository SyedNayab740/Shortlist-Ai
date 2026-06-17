import type { Metadata } from "next";
import { Link as LinkIcon, ShieldCheck, Sparkles } from "lucide-react";
import { BrandBackground } from "@/components/brand-background";
import { LinkedInOptimizerForm } from "@/components/linkedin-optimizer-form";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "LinkedIn Optimizer",
  description:
    "Improve your LinkedIn headline, About section, experience wording, and profile keywords for recruiters.",
  alternates: { canonical: "/linkedin" },
};

export default function LinkedInPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050510] text-white">
      <BrandBackground />
      <SiteHeader />
      <section className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">
              LinkedIn Optimization
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              Make your LinkedIn profile easier to shortlist.
            </h1>
          </div>
          <p className="text-lg leading-8 text-zinc-300">
            Improve your headline, About section, experience wording, and
            recruiter keywords without scraping or connecting your account.
          </p>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            ["Profile score", Sparkles],
            ["Recruiter-friendly copy", LinkIcon],
            ["Private manual input", ShieldCheck],
          ].map(([label, Icon]) => (
            <div
              key={label as string}
              className="flex items-center gap-3 rounded-xl border border-white/12 bg-white/[0.07] p-4 shadow-xl shadow-black/20 backdrop-blur-2xl"
            >
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-violet-400/25 to-sky-300/15 text-sky-200 ring-1 ring-white/12">
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-sm font-medium text-white">
                {label as string}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <LinkedInOptimizerForm />
        </div>
      </section>
    </main>
  );
}
