import type { Metadata } from "next";
import { Check, CreditCard, ShieldCheck, Sparkles, Timer, Zap } from "lucide-react";
import { BrandBackground } from "@/components/brand-background";
import { CheckoutButton } from "@/components/checkout-button";
import { PricingAnalytics } from "@/components/pricing-analytics";
import { SiteHeader } from "@/components/site-header";
import { TrackedLink } from "@/components/tracked-link";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "India-first pricing for resume scores, profile optimization, LinkedIn feedback, and cover letter generation.",
  alternates: { canonical: "/pricing" },
};

const tiers = [
  {
    name: "Free",
    price: "₹0",
    cadence: "",
    description: "Start with one clear resume score.",
    features: ["1 resume scan", "Top 3 fixes", "Basic resume score", "Limited previews"],
    cta: "Check My Resume Free",
    note: "",
    plan: "free",
    highlighted: false,
  },
  {
    name: "Starter",
    price: "₹99",
    cadence: "one-time",
    description: "Fix weak resume sections before your next application.",
    features: [
      "3 resume scans",
      "Full score breakdown",
      "Top 10 improvement suggestions",
      "Full resume improvement",
      "Downloadable PDF/DOCX",
      "1 full cover letter generation",
      "Valid for 30 days",
    ],
    cta: "Upgrade for ₹99",
    note: "One-time payment",
    plan: "starter",
    highlighted: true,
  },
  {
    name: "Pro",
    price: "₹199",
    cadence: "/month",
    description: "Resume, LinkedIn, and cover letter optimization in one place.",
    features: [
      "Unlimited scans",
      "LinkedIn optimization",
      "Unlimited resume improvements",
      "Unlimited cover letters",
      "Saved history",
      "Priority processing",
      "Full downloads",
    ],
    cta: "Start Pro Plan",
    note: "Cancel anytime",
    plan: "pro",
    highlighted: false,
  },
] as const;

const trustItems = [
  { icon: CreditCard, label: "Secure Razorpay checkout" },
  { icon: ShieldCheck, label: "Private profile review" },
  { icon: Timer, label: "Fast mobile experience" },
];

export default async function PricingPage({
  searchParams,
}: {
  searchParams: Promise<{ payment?: string }>;
}) {
  const params = await searchParams;
  const paymentFailed = params.payment === "failed";

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050510] text-white">
      <PricingAnalytics />
      <BrandBackground />
      <SiteHeader />
      <section className="relative mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm text-zinc-100 shadow-2xl shadow-fuchsia-950/30 backdrop-blur-xl">
            <Sparkles className="h-4 w-4 text-fuchsia-200" />
            Simple India-first pricing
          </div>
          <h1 className="mt-7 text-4xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl">
            Choose the plan that gets you shortlisted faster
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl">
            Start free. Upgrade when you want deeper resume fixes, LinkedIn
            optimization, and recruiter-ready cover letters.
          </p>
        </div>

        {paymentFailed ? (
          <div className="mx-auto mt-8 max-w-3xl rounded-xl border border-amber-300/20 bg-amber-300/8 p-4 text-sm leading-6 text-amber-100 shadow-xl shadow-black/20 backdrop-blur-2xl">
            Payment could not be completed. You can try again, or use the free
            resume score before upgrading.
          </div>
        ) : null}

        <div className="mt-14 grid gap-5 lg:grid-cols-3 lg:items-stretch">
          {tiers.map((tier) => (
            <article
              key={tier.name}
              className={`group relative rounded-2xl border p-6 shadow-2xl backdrop-blur-2xl transition duration-300 hover:-translate-y-1 ${
                tier.highlighted
                  ? "border-fuchsia-200/35 bg-white/[0.11] shadow-violet-950/45 ring-1 ring-fuchsia-200/25"
                  : "border-white/12 bg-white/[0.07] shadow-black/20 hover:border-white/24 hover:bg-white/[0.1]"
              }`}
            >
              {tier.highlighted ? (
                <>
                  <div className="absolute -inset-px -z-10 rounded-2xl bg-gradient-to-br from-fuchsia-400/35 via-violet-400/18 to-sky-300/30 blur-xl opacity-80 transition group-hover:opacity-100" />
                  <div className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-md bg-gradient-to-r from-fuchsia-400 to-sky-300 px-2.5 py-1 text-xs font-semibold text-white shadow-lg shadow-violet-950/40">
                    <Zap className="h-3 w-3" />
                    Most Popular
                  </div>
                </>
              ) : null}

              <div className="min-h-36">
                <h2 className="text-xl font-semibold text-white">{tier.name}</h2>
                <p className="mt-3 text-sm leading-6 text-zinc-400">
                  {tier.description}
                </p>
                <div className="mt-6 flex flex-wrap items-end gap-2">
                  <span className="text-5xl font-semibold tracking-tight text-white">
                    {tier.price}
                  </span>
                  {tier.cadence ? (
                    <span className="pb-2 text-sm text-zinc-400">
                      {tier.cadence}
                    </span>
                  ) : null}
                </div>
              </div>

              {tier.plan === "free" ? (
                <TrackedLink
                  href="/upload"
                  eventName="pricing_plan_click"
                  eventProps={{ plan: "free", destination: "upload" }}
                  className="mt-7 inline-flex h-11 w-full items-center justify-center gap-2 rounded-md border border-white/14 bg-white/8 text-sm font-semibold text-white shadow-xl shadow-black/20 transition duration-300 hover:-translate-y-0.5 hover:border-white/24 hover:bg-white/12"
                >
                  {tier.cta}
                </TrackedLink>
              ) : (
                <CheckoutButton plan={tier.plan} highlighted={tier.highlighted}>
                  {tier.cta}
                </CheckoutButton>
              )}
              {tier.note ? (
                <p className="mt-3 text-center text-xs font-medium text-zinc-500">
                  {tier.note}
                </p>
              ) : null}

              <div className="mt-8 space-y-3">
                {tier.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-sky-200/25 bg-sky-300/10 text-sky-200">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm leading-6 text-zinc-300">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-white/12 bg-white/[0.07] p-4 shadow-2xl shadow-black/20 backdrop-blur-2xl sm:p-5">
          <div className="grid gap-3 sm:grid-cols-3">
            {trustItems.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-4"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-violet-400/25 to-sky-300/15 text-sky-200 ring-1 ring-white/12">
                  <item.icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-medium leading-5 text-white">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
