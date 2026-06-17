import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { BrandBackground } from "@/components/brand-background";
import { SiteHeader } from "@/components/site-header";

export default function CheckoutSuccessPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050510] text-white">
      <BrandBackground />
      <SiteHeader />
      <section className="relative mx-auto grid min-h-[calc(100vh-76px)] max-w-3xl place-items-center px-5 py-12 text-center sm:px-8">
        <div>
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-lg bg-gradient-to-br from-fuchsia-300 via-violet-300 to-sky-300 text-[#050510] shadow-2xl shadow-violet-950/40">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h1 className="mt-6 text-4xl font-semibold">You are upgraded.</h1>
          <p className="mt-4 text-lg leading-8 text-zinc-300">
            Your Shortlist AI plan is active. Run a fresh check to improve your
            resume, LinkedIn profile, and cover letters.
          </p>
          <Link
            href="/upload"
            className="mt-8 inline-flex h-11 items-center justify-center rounded-md bg-gradient-to-r from-fuchsia-400 via-violet-400 to-sky-300 px-5 text-sm font-semibold text-white shadow-2xl shadow-violet-950/40 transition hover:-translate-y-0.5 hover:shadow-fuchsia-500/25"
          >
            Check My Resume
          </Link>
        </div>
      </section>
    </main>
  );
}
