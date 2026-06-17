import type { Metadata } from "next";
import { MailCheck, ShieldCheck, Sparkles } from "lucide-react";
import { BrandBackground } from "@/components/brand-background";
import { CoverLetterForm } from "@/components/cover-letter-form";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Cover Letter Generator",
  description:
    "Generate a concise recruiter-ready cover letter for a target role and company.",
  alternates: { canonical: "/cover-letter" },
};

export default function CoverLetterPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050510] text-white">
      <BrandBackground />
      <SiteHeader />
      <section className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">
              Cover Letter Generator
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              Write a cleaner cover letter before you apply.
            </h1>
          </div>
          <p className="text-lg leading-8 text-zinc-300">
            Create a concise letter that connects your profile to the role,
            without sounding generic or over-written.
          </p>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            ["Personalized to role", Sparkles],
            ["Professional format", MailCheck],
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
          <CoverLetterForm />
        </div>
      </section>
    </main>
  );
}
