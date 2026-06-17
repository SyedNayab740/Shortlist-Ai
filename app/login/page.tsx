import type { Metadata } from "next";
import { Suspense } from "react";
import { ShieldCheck } from "lucide-react";
import { BrandBackground } from "@/components/brand-background";
import { GoogleLoginButton } from "@/components/google-login-button";
import { LoginErrorNotice } from "@/components/login-error-notice";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in to Shortlist AI with Google.",
  alternates: { canonical: "/login" },
};

export default function LoginPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050510] text-white">
      <BrandBackground />
      <SiteHeader />
      <section className="relative mx-auto grid min-h-[calc(100vh-76px)] max-w-5xl place-items-center px-5 py-12 sm:px-8">
        <div className="w-full max-w-md rounded-2xl border border-white/12 bg-white/[0.075] p-6 text-center shadow-2xl shadow-violet-950/25 backdrop-blur-2xl sm:p-8">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-gradient-to-br from-fuchsia-300 via-violet-300 to-sky-300 text-[#050510]">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h1 className="mt-6 text-3xl font-semibold">
            Continue to Shortlist AI
          </h1>
          <p className="mt-3 text-sm leading-6 text-zinc-400">
            Save your resume history, restore paid access, and download your
            improved resumes anytime.
          </p>
          <Suspense fallback={null}>
            <LoginErrorNotice />
          </Suspense>
          <GoogleLoginButton />
          <p className="mt-5 text-xs leading-5 text-zinc-500">
            Private by design. We do not send resume text to analytics.
          </p>
        </div>
      </section>
    </main>
  );
}
