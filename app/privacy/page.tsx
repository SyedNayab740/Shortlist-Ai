import type { Metadata } from "next";
import { LockKeyhole, ShieldCheck, Trash2 } from "lucide-react";
import { BrandBackground } from "@/components/brand-background";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Shortlist AI handles resume uploads, profile reviews, payments, and privacy-friendly analytics.",
  alternates: { canonical: "/privacy" },
};

const sections = [
  {
    icon: LockKeyhole,
    title: "Resume data",
    copy: "Resume files and pasted text are used to generate your score, recommendations, and review history when you choose to save it.",
  },
  {
    icon: ShieldCheck,
    title: "Service data",
    copy: "We may process account, payment status, plan, device, and product analytics data to operate the service, prevent abuse, and improve the product experience.",
  },
  {
    icon: Trash2,
    title: "Deletion",
    copy: "You can request removal of resume reviews and related profile data when you no longer want it stored.",
  },
];

export default function PrivacyPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050510] text-white">
      <BrandBackground />
      <SiteHeader />
      <section className="relative mx-auto max-w-5xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">
          Privacy policy
        </p>
        <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
          Resume data deserves careful handling.
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-zinc-300">
          Shortlist AI is designed around transparent data handling, minimal
          collection, and clear user control.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {sections.map((section) => (
            <article
              key={section.title}
              className="rounded-xl border border-white/12 bg-white/[0.07] p-5 shadow-2xl shadow-black/20 backdrop-blur-2xl"
            >
              <section.icon className="h-6 w-6 text-sky-300" />
              <h2 className="mt-5 text-lg font-semibold text-white">
                {section.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                {section.copy}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-xl border border-white/12 bg-white/[0.07] p-6 text-sm leading-7 text-zinc-300 shadow-2xl shadow-violet-950/20 backdrop-blur-2xl">
          <h2 className="text-xl font-semibold text-white">Policy snapshot</h2>
          <p className="mt-4">
            Shortlist AI does not need to sell resume content. Payments are
            handled securely, and analytics are designed to measure product usage
            without sending resume text, file names, or personal application
            details.
          </p>
          <p className="mt-4">
            Users should have clear ways to understand how their resume is used,
            request deletion, and understand what happens to their profile data.
          </p>
        </div>
      </section>
    </main>
  );
}
