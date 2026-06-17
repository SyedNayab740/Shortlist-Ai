import type { Metadata } from "next";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  FileText,
  Link as LinkIcon,
  MailCheck,
  ShieldCheck,
  Sparkles,
  UploadCloud,
} from "lucide-react";
import { LeadCapture } from "@/components/lead-capture";
import { ProductPreview } from "@/components/product-preview";
import { SiteHeader } from "@/components/site-header";
import { TrackedLink } from "@/components/tracked-link";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Shortlist AI",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
  },
  description:
    "AI career profile optimization for resumes, LinkedIn profiles, and cover letters.",
};

const steps = [
  {
    title: "Upload Resume",
    copy: "Start with your resume and target role.",
  },
  {
    title: "Improve Your Profile",
    copy: "See what recruiters notice and what to fix first.",
  },
  {
    title: "Apply Smarter",
    copy: "Use sharper resume bullets, LinkedIn copy, and cover letters.",
  },
];

const benefits = [
  {
    icon: BriefcaseBusiness,
    title: "Get more interview calls",
    copy: "Make your profile easier for recruiters to understand, trust, and shortlist.",
  },
  {
    icon: FileText,
    title: "Improve weak resume sections",
    copy: "Find gaps in structure, proof, clarity, keywords, and ownership.",
  },
  {
    icon: LinkIcon,
    title: "Fix LinkedIn profile issues",
    copy: "Turn a plain headline and About section into a sharper career profile.",
  },
  {
    icon: MailCheck,
    title: "Create recruiter-ready cover letters",
    copy: "Write concise cover letters that connect your background to the role.",
  },
  {
    icon: Sparkles,
    title: "Understand what recruiters notice",
    copy: "Get practical feedback without confusing technical language.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050510] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <SiteHeader />
      <section className="relative border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_14%,rgba(168,85,247,0.34),transparent_31%),radial-gradient(circle_at_82%_18%,rgba(14,165,233,0.28),transparent_30%),radial-gradient(circle_at_58%_72%,rgba(99,102,241,0.26),transparent_35%),linear-gradient(135deg,#050510_0%,#080817_42%,#050814_100%)]" />
        <div className="absolute left-1/2 top-20 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-fuchsia-500/20 blur-3xl animate-shortlist-pulse" />
        <div className="absolute -right-32 top-28 h-[30rem] w-[30rem] rounded-full bg-sky-400/20 blur-3xl" />
        <div className="absolute -left-28 bottom-10 h-[26rem] w-[26rem] rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:64px_64px] opacity-[0.16]" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#050510] to-transparent" />

        <div className="relative mx-auto grid min-h-[calc(100vh-76px)] max-w-7xl items-center gap-14 px-4 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-10 lg:py-24">
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm text-zinc-100 shadow-2xl shadow-fuchsia-950/30 backdrop-blur-xl">
              <BadgeCheck className="h-4 w-4 text-sky-300" />
              AI career profile optimization for Indian job seekers
            </div>
            <h1 className="max-w-5xl text-5xl font-semibold leading-[0.96] text-white sm:text-7xl lg:text-8xl">
              Fix your resume. Get more interviews.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl">
              Shortlist AI helps you improve your resume, LinkedIn profile, and
              cover letter before applying — so recruiters take you seriously.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <TrackedLink
                href="/upload"
                eventName="homepage_cta_click"
                eventProps={{ cta: "check_my_resume_free", destination: "upload" }}
                className="group inline-flex h-13 items-center justify-center gap-2 rounded-md bg-gradient-to-r from-fuchsia-400 via-violet-400 to-sky-300 px-6 text-sm font-semibold text-white shadow-2xl shadow-violet-950/40 transition duration-300 hover:-translate-y-0.5 hover:shadow-fuchsia-500/25"
              >
                <UploadCloud className="h-4 w-4" />
                Check My Resume Free
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </TrackedLink>
              <TrackedLink
                href="/sample-result"
                eventName="homepage_cta_click"
                eventProps={{
                  cta: "see_sample_resume_score",
                  destination: "sample_result",
                }}
                className="inline-flex h-13 items-center justify-center gap-2 rounded-md border border-white/18 bg-white/10 px-6 text-sm font-semibold text-white shadow-xl shadow-black/20 backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-white/28 hover:bg-white/15"
              >
                See Sample Resume Score
                <ArrowRight className="h-4 w-4" />
              </TrackedLink>
            </div>
            <p className="mt-6 text-sm leading-6 text-zinc-400">
              Built for Indian students and job seekers • Private • Fast •
              Mobile friendly
            </p>
            <LeadCapture source="homepage_hero" />
          </div>
          <ProductPreview />
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-8 lg:px-10">
        <div className="mb-10 max-w-3xl">
          <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Improve what recruiters see first.
          </h2>
          <p className="mt-4 text-base leading-7 text-zinc-400 sm:text-lg">
            A clean V1 workflow for improving your career profile before you
            send another application.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="rounded-xl border border-white/12 bg-white/[0.07] p-6 shadow-2xl shadow-black/20 backdrop-blur-2xl"
            >
              <span className="grid h-10 w-10 place-items-center rounded-md bg-gradient-to-br from-fuchsia-400/25 to-sky-300/15 text-sm font-semibold text-white ring-1 ring-white/10">
                {index + 1}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                {step.copy}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 pb-20 sm:px-8 lg:px-10">
        <div className="rounded-2xl border border-white/12 bg-white/[0.07] p-6 shadow-2xl shadow-violet-950/25 backdrop-blur-2xl sm:p-8">
          <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <div className="grid h-12 w-12 place-items-center rounded-lg bg-gradient-to-br from-violet-400/25 to-sky-300/15 text-sky-200 ring-1 ring-white/12">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Practical help for a stronger career profile.
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <article
                  key={benefit.title}
                  className="rounded-xl border border-white/10 bg-white/[0.05] p-4"
                >
                  <benefit.icon className="h-5 w-5 text-sky-300" />
                  <h3 className="mt-4 text-base font-semibold text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">
                    {benefit.copy}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 pb-20 sm:px-8 lg:px-10">
        <div className="overflow-hidden rounded-2xl border border-white/12 bg-white/[0.07] p-6 shadow-2xl shadow-black/20 backdrop-blur-2xl sm:p-8 lg:p-10">
          <div className="absolute right-10 h-48 w-48 rounded-full bg-sky-400/14 blur-3xl" />
          <div className="relative max-w-3xl">
            <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Before recruiters interview you, they review your profile.
            </h2>
            <p className="mt-5 text-lg leading-8 text-zinc-300">
              Strong resumes and LinkedIn profiles create stronger
              opportunities.
            </p>
            <TrackedLink
              href="/upload"
              eventName="homepage_cta_click"
              eventProps={{ cta: "bottom_check_resume", destination: "upload" }}
              className="mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-md bg-gradient-to-r from-fuchsia-400 via-violet-400 to-sky-300 px-6 text-sm font-semibold text-white shadow-2xl shadow-violet-950/40 transition hover:-translate-y-0.5 hover:shadow-fuchsia-500/25"
            >
              Check My Resume Free
              <ArrowRight className="h-4 w-4" />
            </TrackedLink>
          </div>
        </div>
      </section>
    </main>
  );
}
